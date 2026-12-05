"""Verifica a documentação a partir do Git. Dependências: javalang==0.13.0 e PyMuPDF."""
import csv
import re
import subprocess
from collections import Counter
from pathlib import Path
from xml.etree import ElementTree as ET
from zipfile import ZipFile

import fitz
import javalang

BASE = Path(__file__).resolve().parent
SHA = "ffe12a29f5dc71a60f73432f44268480765ef52a"
PACOTE = "src/main/java/br/com/courttime/entity"
REPO = Path(subprocess.check_output(["git", "rev-parse", "--show-toplevel"], text=True).strip())


def git(*args):
    return subprocess.check_output(["git", *args], cwd=REPO).decode()


def java_type(t):
    if t is None:
        return "void"
    # As entidades desta revisão só usam tipos simples e tipos primitivos.
    if getattr(t, "arguments", None) or getattr(t, "sub_type", None):
        raise ValueError(f"Revisar representação do tipo {t}")
    return t.name + "[]" * len(t.dimensions or [])


def visibility(node):
    return next((symbol for mod, symbol in [
        ("public", "+"), ("private", "-"), ("protected", "#")
    ] if mod in node.modifiers), "~")


def compact(text):
    return "".join(text.split())


def values(tab):
    return [" ".join(c.get("value", "").split()) for c in tab.iter("mxCell")]


model = ET.parse(BASE / "courttime-diagramas.drawio")
tabs = {t.get("id"): t for t in model.getroot()}
actual, expected, matrix = Counter(), Counter(), Counter()
expected_fields, actual_fields = Counter(), Counter()
all_enums, all_entities = [], []
with (BASE / "matriz-metodos.csv").open(encoding="utf-8", newline="") as stream:
    rows = list(csv.DictReader(stream))
locations = {}
for row in rows:
    matrix[row["classe"], row["assinatura"], row["arquivo"], int(row["linha"])] += 1
    locations[row["classe"], row["assinatura"]] = (row["painel"], int(row["rodape"]))

for path in git("ls-tree", "-r", "--name-only", SHA, PACOTE).splitlines():
    source = git("show", f"{SHA}:{path}")
    tree = javalang.parse.parse(source)
    for node in tree.types:
        if isinstance(node, javalang.tree.EnumDeclaration):
            all_enums.append(node.name)
            continue
        assert any(a.name == "Entity" for a in node.annotations)
        assert "lombok" not in source and not node.extends and not node.implements
        assert not node.constructors, f"Revisar construtores de {node.name}"
        all_entities.append(node.name)
        for f in node.fields:
            for member in f.declarators:
                expected_fields[node.name, f"{visibility(f)} {member.name} : {java_type(f.type)}"] += 1
        for m in node.methods:
            assert not any(p.varargs for p in m.parameters)
            params = ", ".join(f"{p.name} : {java_type(p.type)}" for p in m.parameters)
            sig = f"{visibility(m)} {m.name}({params}) : {java_type(m.return_type)}"
            expected[node.name, sig, path, m.position.line] += 1

assert matrix == expected, (expected - matrix, matrix - expected)
pages = fitz.open(BASE / "monografia-final-revisada.pdf")
page_texts = [page.get_text() for page in pages]
with ZipFile(BASE / "arquivos-fonte-dos-diagramas.zip") as bundle, ZipFile(BASE / "monografia-final-revisada.docx") as word:
    assert bundle.read("courttime-diagramas.drawio") == (BASE / "courttime-diagramas.drawio").read_bytes()
    for name, tab in tabs.items():
        svg = bundle.read(f"svg/{name}.svg")
        candidates = [f"word/media/{prefix}-{name}.svg" for prefix in ("uml", "ct")]
        embedded, = (path for path in candidates if path in word.namelist())
        assert svg == word.read(embedded), name
        if not name.startswith("F-"):
            continue
        _, cls, part = name.split("-")
        title = tab.get("name").replace("F · ", "Apêndice F – ")
        matches = [number for number, text in enumerate(page_texts) if title in text]
        assert len(matches) == 1, title
        pdf_text = compact(page_texts[matches[0]])
        svg_text = compact("".join(ET.fromstring(svg).itertext()))
        for value in values(tab):
            if not re.match(r"^[+#~-] ", value):
                continue
            assert compact(value) in svg_text and compact(value) in pdf_text, (name, value)
            if "(" in value:
                actual[cls, value] += 1
                assert locations[cls, value] == (name, matches[0]), (name, value)
            else:
                actual_fields[cls, value] += 1

methods = Counter()
for (cls, sig, path, line), count in expected.items():
    methods[cls, sig] += count
assert methods == actual, (methods - actual, actual - methods)
assert expected_fields == actual_fields, (expected_fields - actual_fields, actual_fields - expected_fields)
print(f"{len(all_entities)} entidades, {len(all_enums)} enums, {len(tabs)} painéis.")
print(f"{actual.total()}/{methods.total()} métodos e {actual_fields.total()}/{expected_fields.total()} campos.")
print("Visibilidades:", dict(Counter(sig[0] for _, sig in actual.elements())))
