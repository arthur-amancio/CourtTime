/*
 * CourtTime — seletor de PDF em portugues (melhoria progressiva).
 *
 * Sem este arquivo, o formulario usa o <input type="file"> nativo e funciona
 * normalmente. Com ele, o input nativo continua no HTML (focavel e enviado no
 * multipart), mas a interface mostra "Selecionar PDF", o nome e o tamanho do
 * arquivo escolhido e avisos em portugues.
 *
 * Os avisos abaixo sao so uma ajuda: a validacao do arquivo continua no
 * servidor. O script apenas evita submits repetidos enquanto um envio esta
 * em andamento; isso nao substitui a validacao nem garante idempotencia.
 */
(function () {
    "use strict";
    var LIMITE = 10 * 1024 * 1024; // mesmo limite de DocumentoReservaService

    function tamanho(bytes) {
        if (bytes < 1024 * 1024) { return Math.max(1, Math.round(bytes / 1024)) + " KB"; }
        return (bytes / (1024 * 1024)).toFixed(1).replace(".", ",") + " MB";
    }

    function iniciar(caixa) {
        var input = caixa.querySelector('input[type="file"]');
        var estado = caixa.querySelector("[data-upload-estado]");
        var erro = caixa.querySelector("[data-upload-erro]");
        var rotulo = caixa.querySelector("[data-upload-rotulo]");
        var area = caixa.querySelector("[data-upload-caixa]");
        var formulario = caixa.closest("form");
        if (!input || !estado || !erro || !rotulo || !area) { return; }
        caixa.classList.add("upload--js");

        function mostrarErro(texto) {
            erro.textContent = texto;
            erro.hidden = !texto;
            if (texto) { input.setAttribute("aria-invalid", "true"); } else { input.removeAttribute("aria-invalid"); }
            area.classList.toggle("upload__caixa--erro", Boolean(texto));
        }

        function atualizar() {
            var arquivo = input.files && input.files[0];
            mostrarErro("");
            area.classList.remove("upload__caixa--selecionado");
            if (!arquivo) {
                estado.textContent = "Nenhum arquivo selecionado.";
                rotulo.textContent = "Selecionar PDF";
                return;
            }
            rotulo.textContent = "Trocar arquivo";
            estado.textContent = arquivo.name + " · " + tamanho(arquivo.size);
            if (!/\.pdf$/i.test(arquivo.name)) {
                mostrarErro("Selecione um arquivo no formato PDF (.pdf).");
            } else if (arquivo.size > LIMITE) {
                mostrarErro("O arquivo PDF deve possuir no máximo 10 MB.");
            } else {
                area.classList.add("upload__caixa--selecionado");
                estado.textContent = arquivo.name + " · " + tamanho(arquivo.size) + " · selecionado, ainda não enviado";
            }
        }

        // A validacao fica no servidor; o handler abaixo bloqueia somente repeticao durante o envio.
        input.addEventListener("change", atualizar);
        atualizar();

        if (formulario) {
            var botaoEnviar = formulario.querySelector('button[type="submit"]');
            var textoOriginal = botaoEnviar ? botaoEnviar.textContent : "";
            var enviando = false;

            function restaurarEnvio() {
                enviando = false;
                formulario.removeAttribute("aria-busy");
                if (botaoEnviar) {
                    botaoEnviar.disabled = false;
                    botaoEnviar.textContent = textoOriginal;
                }
                atualizar();
            }

            formulario.addEventListener("submit", function (evento) {
                if (enviando) {
                    evento.preventDefault();
                    return;
                }
                enviando = true;
                formulario.setAttribute("aria-busy", "true");
                if (botaoEnviar) {
                    botaoEnviar.disabled = true;
                    botaoEnviar.textContent = "Enviando PDF…";
                }
                estado.textContent = "Enviando PDF…";
            });

            // Navegadores podem restaurar a página do cache de navegação com os controles desabilitados.
            window.addEventListener("pageshow", restaurarEnvio);
        }
    }

    document.addEventListener("DOMContentLoaded", function () {
        Array.prototype.forEach.call(document.querySelectorAll("[data-upload]"), iniciar);
    });
})();
