# Ensaio de continuidade entre banca e candidata

No Codex Cloud, gere os dois JARs em checkouts limpos e separados, fixados nas
revisões abaixo. Em cada checkout, execute `bash mvnw -Dmaven.test.skip=true package`.

- Banca: `c7e6c51b68d4f04781bf9daacb213ce1a9392f0e`
- Candidata #123: `af8de3c17addca8b39aa1cf212c22fcfe1b2825b`

Com a imagem `postgres:16-alpine` disponível no Docker do Cloud, execute:

```bash
bash scripts/qa/verify-banca-candidata.sh /workspace/ct-old /workspace/ct-new
```

O script cria um contêiner e dois bancos novos. O JAR da banca gera o schema
de origem. O verificador do #124 usa a fixture sintética já existente, restaura
o dump e compara uma reserva e dez nomes de participantes. A candidata inicia
com `ddl-auto=validate` sobre o destino configurado para transações somente
leitura e precisa responder em `/login`. O script remove o contêiner, seu volume
e os arquivos temporários ao terminar. O escopo é a inicialização e uma amostra
do banco. PDFs e armazenamento externo ficam fora.

## Resultado da preparação no Cloud

O Docker confirmou que a imagem local inicia com PostgreSQL 16.16. A
compilação da banca parou em `release version 17 not supported`. A imagem do
Cloud tem o runtime OpenJDK 21, mas não tem `javac`. O ensaio precisa dos dois
JARs gerados com um JDK que compile para Java 17. A criação do schema da banca,
o dump, a restauração e a inicialização da candidata continuam pendentes.
