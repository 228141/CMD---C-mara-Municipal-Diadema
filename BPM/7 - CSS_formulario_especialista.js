// CSS_JS

(function () {

    "use strict";


    /* =========================================================
       DIADEMA - STATUS DOS CAMPOS OBRIGATÓRIOS
       VERSÃO BASE V1.2
       SUPORTE A ANEXOS E CAMPOS DESABILITADOS PREENCHIDOS
       ========================================================= */


    /* =========================================================
       PROTEÇÃO CONTRA EXECUÇÃO DUPLICADA
       ========================================================= */

    if (window.diademaStatusCamposIniciado) {
        return;
    }

    window.diademaStatusCamposIniciado = true;


    /* =========================================================
       INSERIR CSS AUTOMATICAMENTE
       ========================================================= */

    function inserirCSS() {

        var cssId =
            "diadema-status-campos-css";


        if (
            document.getElementById(cssId)
        ) {
            return;
        }


        var style =
            document.createElement("style");


        style.id = cssId;


        style.textContent =

            ".diadema-status-campo {" +
                "display:inline-block !important;" +
                "margin-left:8px !important;" +
                "padding:3px 9px !important;" +
                "font-size:10px !important;" +
                "font-weight:600 !important;" +
                "line-height:1.2 !important;" +
                "border-radius:12px !important;" +
                "vertical-align:middle !important;" +
                "white-space:nowrap !important;" +
                "font-family:inherit !important;" +
            "}" +

            ".diadema-status-obrigatorio {" +
                "color:#a84232 !important;" +
                "background-color:#fff3f1 !important;" +
                "border:1px solid #efc3bb !important;" +
            "}" +

            ".diadema-status-preenchido {" +
                "color:#356b57 !important;" +
                "background-color:#edf7f2 !important;" +
                "border:1px solid #b7d8c8 !important;" +
            "}" +

            ".diadema-titulo-obrigatorio {" +
                "color:#a84232 !important;" +
            "}" +

            ".diadema-titulo-preenchido {" +
                "color:#356b57 !important;" +
            "}" +

            ".diadema-grupo-obrigatorio," +
            ".diadema-grupo-preenchido {" +
                "border-left:none !important;" +
                "padding-left:0 !important;" +
            "}";


        document.head.appendChild(style);
    }


    /* =========================================================
       LOCALIZAR LABEL
       ========================================================= */

    function localizarLabel(grupo) {

        if (!grupo) {
            return null;
        }


        var label =
            grupo.querySelector(
                "label.control-label"
            );


        if (label) {
            return label;
        }


        return grupo.querySelector(
            "label"
        );
    }


    /* =========================================================
       VERIFICAR SE É OBRIGATÓRIO
       ========================================================= */

    function grupoObrigatorio(grupo) {

        if (!grupo) {
            return false;
        }


        if (
            grupo.classList.contains("required")
        ) {
            return true;
        }


        var controles =
            grupo.querySelectorAll(
                "input, textarea, select"
            );


        var i;
        var controle;


        for (
            i = 0;
            i < controles.length;
            i++
        ) {

            controle =
                controles[i];


            if (
                controle.required === true
            ) {
                return true;
            }


            if (
                controle.getAttribute(
                    "required"
                ) !== null
            ) {
                return true;
            }


            if (
                controle.getAttribute(
                    "ng-required"
                ) !== null
            ) {
                return true;
            }
        }


        return false;
    }


    /* =========================================================
       IDENTIFICAR NOME DE ARQUIVO
       ========================================================= */

    function possuiNomeArquivo(texto) {

        if (!texto) {
            return false;
        }


        var regexArquivo =
            /\.(pdf|doc|docx|xls|xlsx|csv|txt|rtf|odt|ods|odp|ppt|pptx|jpg|jpeg|png|gif|bmp|webp|dwf|dwfx|mp4|webm|avi|mov|flv|p7s|p7b|xml|sig|cms)\b/i;


        return regexArquivo.test(
            String(texto)
        );
    }


    /* =========================================================
       VERIFICAR SE EXISTE ANEXO
       ========================================================= */

    function possuiAnexo(grupo) {

        if (!grupo) {
            return false;
        }


        var inputsFile =
            grupo.querySelectorAll(
                'input[type="file"]'
            );


        var i;


        for (
            i = 0;
            i < inputsFile.length;
            i++
        ) {

            if (
                inputsFile[i].files &&
                inputsFile[i].files.length > 0
            ) {
                return true;
            }


            if (
                String(
                    inputsFile[i].value || ""
                ).replace(
                    /^\s+|\s+$/g,
                    ""
                ) !== ""
            ) {
                return true;
            }
        }


        var links =
            grupo.getElementsByTagName("a");


        var textoLink;


        for (
            i = 0;
            i < links.length;
            i++
        ) {

            if (
                links[i].getAttribute(
                    "download"
                ) !== null
            ) {
                return true;
            }


            textoLink =
                String(
                    links[i].innerText ||
                    links[i].textContent ||
                    ""
                ).replace(
                    /^\s+|\s+$/g,
                    ""
                );


            if (
                possuiNomeArquivo(
                    textoLink
                )
            ) {
                return true;
            }
        }


        return false;
    }


    /* =========================================================
       VERIFICAR VALOR DE SELECT
       ========================================================= */

    function selectPreenchido(select) {

        if (!select) {
            return false;
        }


        /*
         * IMPORTANTE:
         *
         * NÃO verificamos mais "select.disabled".
         *
         * Um campo desabilitado pelo Solar pode possuir
         * uma informação válida preenchida automaticamente.
         */


        var opcao =
            select.options[
                select.selectedIndex
            ];


        if (!opcao) {
            return false;
        }


        var valor =
            String(
                opcao.value || ""
            ).replace(
                /^\s+|\s+$/g,
                ""
            ).toLowerCase();


        var texto =
            String(
                opcao.textContent ||
                opcao.innerText ||
                ""
            ).replace(
                /^\s+|\s+$/g,
                ""
            ).toLowerCase();


        if (
            valor === "" ||
            valor === "0" ||
            valor === "-1" ||
            valor === "null" ||
            valor === "undefined" ||
            valor === "false"
        ) {
            return false;
        }


        if (
            texto === "" ||
            texto === "ação a executar" ||
            texto === "-" ||
            texto === "selecione" ||
            texto === "selecione..." ||
            texto === "selecione uma opção" ||
            texto === "selecione uma opcao" ||
            texto === "escolha" ||
            texto === "escolha..." ||
            texto === "nenhum" ||
            texto === "nenhuma opção" ||
            texto === "nenhuma opcao"
        ) {
            return false;
        }


        if (
            select.selectedIndex === 0 &&
            (
                texto.indexOf("selecione") === 0 ||
                texto.indexOf("escolha") === 0 ||
                texto === "-"
            )
        ) {
            return false;
        }


        return true;
    }


    /* =========================================================
       VERIFICAR PREENCHIMENTO
       ========================================================= */

    function grupoPreenchido(grupo) {

        if (!grupo) {
            return false;
        }


        /* =====================================================
           ANEXO
           ===================================================== */

        if (
            possuiAnexo(grupo)
        ) {
            return true;
        }


        /* =====================================================
           RADIO
           ===================================================== */

        var radios =
            grupo.querySelectorAll(
                'input[type="radio"]'
            );


        var i;


        if (
            radios.length > 0
        ) {

            for (
                i = 0;
                i < radios.length;
                i++
            ) {

                /*
                 * NÃO ignoramos radio disabled.
                 *
                 * Se estiver selecionado, está preenchido.
                 */

                if (
                    radios[i].checked
                ) {
                    return true;
                }
            }


            return false;
        }


        /* =====================================================
           CHECKBOX
           ===================================================== */

        var checkboxes =
            grupo.querySelectorAll(
                'input[type="checkbox"]'
            );


        if (
            checkboxes.length > 0
        ) {

            for (
                i = 0;
                i < checkboxes.length;
                i++
            ) {

                /*
                 * Checkbox desabilitado e marcado
                 * também é considerado preenchido.
                 */

                if (
                    checkboxes[i].checked
                ) {
                    return true;
                }
            }


            return false;
        }


        /* =====================================================
           SELECT
           ===================================================== */

        var selects =
            grupo.querySelectorAll(
                "select"
            );


        if (
            selects.length > 0
        ) {

            for (
                i = 0;
                i < selects.length;
                i++
            ) {

                if (
                    selectPreenchido(
                        selects[i]
                    )
                ) {
                    return true;
                }
            }


            return false;
        }


        /* =====================================================
           INPUT E TEXTAREA
           ===================================================== */

        var controles =
            grupo.querySelectorAll(
                "input, textarea"
            );


        var controle;
        var valor;


        for (
            i = 0;
            i < controles.length;
            i++
        ) {

            controle =
                controles[i];


            if (
                controle.type === "hidden" ||
                controle.type === "file"
            ) {
                continue;
            }


            /*
             * IMPORTANTE:
             *
             * REMOVIDO:
             *
             * if (controle.disabled) continue;
             *
             * Agora campos disabled que possuem valor
             * são considerados preenchidos.
             */


            valor =
                String(
                    controle.value || ""
                ).replace(
                    /^\s+|\s+$/g,
                    ""
                );


            if (
                valor !== "" &&
                valor !== "0" &&
                valor !== "-1" &&
                valor !== "?" &&
                valor !== "null" &&
                valor !== "undefined"
            ) {

                return true;
            }
        }


        return false;
    }


    /* =========================================================
       LOCALIZAR STATUS
       ========================================================= */

    function localizarStatus(label) {

        if (!label) {
            return null;
        }


        return label.querySelector(
            ".diadema-status-campo"
        );
    }


    /* =========================================================
       ATUALIZAR STATUS
       ========================================================= */

    function atualizarStatus(
        label,
        preenchido
    ) {

        var status =
            localizarStatus(label);


        if (!status) {

            status =
                document.createElement(
                    "span"
                );


            status.className =
                "diadema-status-campo";


            label.appendChild(
                status
            );
        }


        if (
            preenchido
        ) {

            status.classList.remove(
                "diadema-status-obrigatorio"
            );


            status.classList.add(
                "diadema-status-preenchido"
            );


            status.textContent =
                "✓ Preenchido";


            label.classList.remove(
                "diadema-titulo-obrigatorio"
            );


            label.classList.add(
                "diadema-titulo-preenchido"
            );

        } else {

            status.classList.remove(
                "diadema-status-preenchido"
            );


            status.classList.add(
                "diadema-status-obrigatorio"
            );


            status.textContent =
                "Obrigatório";


            label.classList.remove(
                "diadema-titulo-preenchido"
            );


            label.classList.add(
                "diadema-titulo-obrigatorio"
            );
        }
    }


    /* =========================================================
       ATUALIZAR CAMPO
       ========================================================= */

    function atualizarCampo(grupo) {

        if (
            !grupoObrigatorio(grupo)
        ) {
            return;
        }


        var label =
            localizarLabel(
                grupo
            );


        if (!label) {
            return;
        }


        var preenchido =
            grupoPreenchido(
                grupo
            );


        atualizarStatus(
            label,
            preenchido
        );


        grupo.classList.toggle(
            "diadema-grupo-obrigatorio",
            !preenchido
        );


        grupo.classList.toggle(
            "diadema-grupo-preenchido",
            preenchido
        );
    }


    /* =========================================================
       PROCESSAR FORMULÁRIO
       ========================================================= */

    var processando = false;


    function processarFormulario() {

        if (
            processando
        ) {
            return;
        }


        processando = true;


        try {

            inserirCSS();


            var grupos =
                document.querySelectorAll(
                    ".form-group.required, " +
                    ".form-element.required"
                );


            var processados = [];
            var i;
            var grupo;


            for (
                i = 0;
                i < grupos.length;
                i++
            ) {

                grupo =
                    grupos[i];


                if (
                    processados.indexOf(
                        grupo
                    ) !== -1
                ) {
                    continue;
                }


                processados.push(
                    grupo
                );


                atualizarCampo(
                    grupo
                );
            }

        } finally {

            processando = false;
        }
    }


    /* =========================================================
       REAGENDAMENTO
       ========================================================= */

    var timer = null;


    function reagendarProcessamento() {

        if (
            timer
        ) {

            clearTimeout(
                timer
            );
        }


        timer =
            setTimeout(
                processarFormulario,
                200
            );
    }


    /* =========================================================
       EVENTO CHANGE
       ========================================================= */

    function reagendarAposAlteracao(
        evento
    ) {

        reagendarProcessamento();


        if (
            evento &&
            evento.target &&
            evento.target.type === "file"
        ) {

            setTimeout(
                processarFormulario,
                800
            );
        }
    }


    /* =========================================================
       EVENTOS
       ========================================================= */

    document.addEventListener(
        "input",
        reagendarProcessamento,
        true
    );


    document.addEventListener(
        "change",
        reagendarAposAlteracao,
        true
    );


    /* =========================================================
       INICIALIZAÇÃO
       ========================================================= */

    function iniciar() {

        inserirCSS();


        processarFormulario();


        setTimeout(
            processarFormulario,
            500
        );


        setTimeout(
            processarFormulario,
            1200
        );


        setTimeout(
            processarFormulario,
            2500
        );
    }


    if (
        document.readyState ===
        "loading"
    ) {

        document.addEventListener(
            "DOMContentLoaded",
            iniciar
        );

    } else {

        iniciar();
    }


})();