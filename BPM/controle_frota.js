model.descricao = 

"OFÍCIO DE ORIGEM: " + model.oficioOrigem + "\n" +
"ATI nº: " + model.ait + "\n" +
"DATA DA EMISSÃO: "  + model.dataEmissao + "\n" +
"INFRAÇÃO: "  + model.infracao + "\n" +
"ENQUADRAMENTO: "  + model.enquadramento + "\n" +
"LOCAL: "  + model.local + "\n" +
"DATA DA INFRAÇÃO: "  + model.dataInfracao + "\n" +
"HORA DA INFRAÇÃO: "  + model.horaInfracao + "\n" +
"NATUREZA: "  + model.natureza + "\n" +
"PONTUAÇÃO: "  + model.pontuacao + "\n" +
"ARTIGO DO CTB: "  + model.artigo + "\n" +
"DATA LIMITE INDINCAÇÃO CONDUTOR / DEFESA AUTUAÇÃO: "  + model.dataLimite + "\n" +
"AGENTE DE TRÂNSITO: "  + model.agente + "\n" +
"NUM. RENAINF: "  + model.renainf + "\n" + 
    "(Insira demais informações).";

----------------

// Preenche todos os "Dados do Veículo" a partir da Placa selecionada.
// Dados enviados pela CMD (planilha "Dados da Frota", nov/2026).
// Para incluir um veículo: acrescente uma linha na tabela VEICULOS
// e a placa correspondente na lista do campo "Placa veículo" (mesmo value).
var VEICULOS = {
    "1": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2024", renavam: "01382188509", crlv: "243971620906" }, // QML-9H13
    "2": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2024", renavam: "01382190333", crlv: "243973219257" }, // QMP-6C66
    "3": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2024", renavam: "01382190260", crlv: "243973218536" }, // QMP-6I66
    "4": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2024", renavam: "01382190228", crlv: "243973218242" }, // QMP-6I09
    "5": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2024", renavam: "01382190104", crlv: "243973217882" }, // QMP-6H59
    "6": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2024", renavam: "01382188649", crlv: "243973217416" }, // QMP-6H19
    "7": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2024", renavam: "01382189629", crlv: "243973219494" }, // QMP-6F59
    "8": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2024", renavam: "01382189564", crlv: "243973238286" }, // QMP-6F09
    "9": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2024", renavam: "01382191496", crlv: "243973237980" }, // QMP-6E79
    "10": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2024", renavam: "01382190686", crlv: "243973237271" }, // QMP-6E19
    "11": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2024", renavam: "01382190775", crlv: "243973237530" }, // QMP-6E59
    "12": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2024", renavam: "01382190872", crlv: "243973237840" }, // QMP-6E69
    "13": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2024", renavam: "01382189661", crlv: "243973219737" }, // QMP-6G09
    "14": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2024", renavam: "01382189793", crlv: "243973219931" }, // QMP-6G29
    "15": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2024", renavam: "01382189084", crlv: "243973220182" }, // QMP-6G79
    "16": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2024", renavam: "01382188673", crlv: "243973218960" }, // QMP-6H09
    "17": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2024", renavam: "01382190198", crlv: "243973238561" }, // QMP-6H79
    "18": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2024", renavam: "01382190619", crlv: "243973235961" }, // QMP-6D79
    "19": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2024", renavam: "01382190546", crlv: "243973236852" }, // QMP-6D29
    "20": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2024", renavam: "01382190465", crlv: "243973236275" }, // QMP-6D09
    "21": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2024", renavam: "01382190406", crlv: "243973236496" }, // QMP-6C69
    "22": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2024", renavam: "01382190929", crlv: "243971620493" }, // QMP-4G09
    "23": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2024", renavam: "01382189122", crlv: "243971621252" }, // QMP-4F59
    "24": { modelo: "Spin", marca: "CHEV/SPIN 1.8L AT LTZ", cor: "PRATA", ano: "2024", renavam: "01392110359", crlv: "244027374819" }, // QMJ-3G25
    "25": { modelo: "Saveiro", marca: "VW/SAVEIRO 1.6 CS", cor: "PRATA", ano: "2012", renavam: "00501596844", crlv: "223420493312" }, // FGX-0I21
    "26": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2026", renavam: "01523934287", crlv: "264888764344" }, // TOD-9F05
    "27": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2026", renavam: "01523281925", crlv: "264886043534" }, // TOD-8G56
    "28": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2026", renavam: "01523926667", crlv: "264888754268" }, // TOD-9E86
    "29": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2026", renavam: "01523394126", crlv: "264886484026" }, // TOD-8H47
    "30": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2026", renavam: "01523924028", crlv: "264888759731" }, // TOD-9E82
    "31": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2026", renavam: "01523167537", crlv: "264886045863" }, // TOD-8F13
    "32": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2026", renavam: "01523298950", crlv: "264886045618" }, // TOD-8G81
    "33": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2026", renavam: "01523925628", crlv: "264888761701" }, // TOD-9E84
    "34": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2026", renavam: "01523171011", crlv: "264886000967" }, // TOD-8F21
    "35": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2026", renavam: "01523923080", crlv: "264888753202" }  // TOD-9E76
};

var campoPlaca = document.getElementById("placa");
var placa = campoPlaca ? String(campoPlaca.value) : String(model.placa || "");
var dados = VEICULOS[placa] || {};

// campo do formulário -> informação da tabela
var CAMPOS = [
    ["veiculo","modelo"],
    ["renavam","renavam"],
    ["crlv","crlv"],
    ["marca","marca"],
    ["cor","cor"],
    ["ano","ano"]
];

for (var i = 0; i < CAMPOS.length; i++) {
    var valor = dados[CAMPOS[i][1]] || "";
    var campo = document.getElementById(CAMPOS[i][0]);
    if (campo) { campo.value = valor; }
    model[CAMPOS[i][0]] = valor;
}
----------------------


ANTES DA REVISÃO

// Preenche todos os "Dados do Veículo" a partir da Placa selecionada.
// Dados enviados pela CMD (planilha "Dados da Frota", nov/2026).
// Para incluir um veículo: acrescente uma linha na tabela VEICULOS
// e a placa correspondente na lista do campo "Placa veículo" (mesmo value).
var VEICULOS = {
    "1": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2024", renavam: "01382188509", crlv: "243971620906" }, // QML-9H13
    "2": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2024", renavam: "01382190333", crlv: "243973219257" }, // QMP-6C66
    "3": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2024", renavam: "01382190260", crlv: "243973218536" }, // QMP-6I66
    "4": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2024", renavam: "01382190228", crlv: "243973218242" }, // QMP-6I09
    "5": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2024", renavam: "01382190104", crlv: "243973217882" }, // QMP-6H59
    "6": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2024", renavam: "01382188649", crlv: "243973217416" }, // QMP-6H19
    "7": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2024", renavam: "01382189629", crlv: "243973219494" }, // QMP-6F59
    "8": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2024", renavam: "01382189564", crlv: "243973238286" }, // QMP-6F09
    "9": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2024", renavam: "01382191496", crlv: "243973237980" }, // QMP-6E79
    "10": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2024", renavam: "01382190686", crlv: "243973237271" }, // QMP-6E19
    "11": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2024", renavam: "01382190775", crlv: "243973237530" }, // QMP-6E59
    "12": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2024", renavam: "01382190872", crlv: "243973237840" }, // QMP-6E69
    "13": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2024", renavam: "01382189661", crlv: "243973219737" }, // QMP-6G09
    "14": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2024", renavam: "01382189793", crlv: "243973219931" }, // QMP-6G29
    "15": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2024", renavam: "01382189084", crlv: "243973220182" }, // QMP-6G79
    "16": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2024", renavam: "01382188673", crlv: "243973218960" }, // QMP-6H09
    "17": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2024", renavam: "01382190198", crlv: "243973238561" }, // QMP-6H79
    "18": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2024", renavam: "01382190619", crlv: "243973235961" }, // QMP-6D79
    "19": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2024", renavam: "01382190546", crlv: "243973236852" }, // QMP-6D29
    "20": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2024", renavam: "01382190465", crlv: "243973236275" }, // QMP-6D09
    "21": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2024", renavam: "01382190406", crlv: "243973236496" }, // QMP-6C69
    "22": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2024", renavam: "01382190929", crlv: "243971620493" }, // QMP-4G09
    "23": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2024", renavam: "01382189122", crlv: "243971621252" }, // QMP-4F59
    "24": { modelo: "Spin", marca: "CHEV/SPIN 1.8L AT LTZ", cor: "PRATA", ano: "2024", renavam: "01392110359", crlv: "244027374819" }, // QMJ-3G25
    "25": { modelo: "Saveiro", marca: "VW/SAVEIRO 1.6 CS", cor: "PRATA", ano: "2012", renavam: "00501596844", crlv: "223420493312" }, // FGX-0I21
    "26": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2026", renavam: "01523934287", crlv: "264888764344" }, // TOD-9F05
    "27": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2026", renavam: "01523281925", crlv: "264886043534" }, // TOD-8G56
    "28": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2026", renavam: "01523926667", crlv: "264888754268" }, // TOD-9E86
    "29": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2026", renavam: "01523394126", crlv: "264886484026" }, // TOD-8H47
    "30": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2026", renavam: "01523924028", crlv: "264888759731" }, // TOD-9E82
    "31": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2026", renavam: "01523167537", crlv: "264886045863" }, // TOD-8F13
    "32": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2026", renavam: "01523298950", crlv: "264886045618" }, // TOD-8G81
    "33": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2026", renavam: "01523925628", crlv: "264888761701" }, // TOD-9E84
    "34": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2026", renavam: "01523171011", crlv: "264886000967" }, // TOD-8F21
    "35": { modelo: "Virtus", marca: "VW/VIRTUS AB", cor: "PRATA", ano: "2026", renavam: "01523923080", crlv: "264888753202" }  // TOD-9E76
};

var campoPlaca = document.getElementById("placa");
var placa = campoPlaca ? String(campoPlaca.value) : String(model.placa || "");
var dados = VEICULOS[placa] || {};

// campo do formulário -> informação da tabela
var CAMPOS = [
    ["veiculo",       "modelo"],
    ["renavam",       "renavam"],
    ["element_35505", "crlv"],
    ["element_89795", "marca"],
    ["element_33386", "cor"],
    ["element_71960", "ano"]
];

for (var i = 0; i < CAMPOS.length; i++) {
    var valor = dados[CAMPOS[i][1]] || "";
    var campo = document.getElementById(CAMPOS[i][0]);
    if (campo) { campo.value = valor; }
    model[CAMPOS[i][0]] = valor;
}

//--------------------

// Monta o início do "Detalhamento" (descricao) com os dados do veículo.
// Chamar no evento "change" da Placa, depois de preencherVeiculoRenavam
// (que preenche Modelo, Marca, Cor, Ano, Renavam e CRLV).
// Se o usuário já tiver escrito algo depois da frase automática, o texto dele é mantido.

function texto(v) {
    return (v === undefined || v === null) ? "" : String(v).trim();
}

// A placa grava o value ("1", "2"...); o texto da placa vem da opção selecionada
var placaTexto = "";
var campoPlaca = document.getElementById("placa");
if (campoPlaca && campoPlaca.selectedIndex > -1 && campoPlaca.options[campoPlaca.selectedIndex]) {
    placaTexto = texto(campoPlaca.options[campoPlaca.selectedIndex].text);
}

var dados = [
    ["Placa",             placaTexto],
    ["Modelo",            texto(model.veiculo)],
    ["Marca",             texto(model.marca)],
    ["Cor",               texto(model.cor)],
    ["Ano de fabricação", texto(model.ano)],
    ["Renavam",           texto(model.renavam)],
    ["CRLV",              texto(model.crlv)]
];

var partes = [];
for (var i = 0; i < dados.length; i++) {
    if (dados[i][1] !== "" && dados[i][1].toLowerCase().indexOf("selecione") !== 0) {
        partes.push(dados[i][0] + ": " + dados[i][1]);
    }
}

var fraseNova = partes.length > 0 ? "Controle de Frota. " + partes.join(", ") + "." : "";

// Mantém o que o usuário escreveu depois da frase automática anterior
var atual = texto(model.descricao);
var fraseAnterior = texto(model.descricaoAuto);
var complemento = "";

if (fraseAnterior !== "" && atual.indexOf(fraseAnterior) === 0) {
    complemento = texto(atual.substring(fraseAnterior.length));
} else if (fraseAnterior === "" && atual !== "") {
    complemento = atual;
}

model.descricaoAuto = fraseNova;
model.descricao = complemento !== "" ? (fraseNova !== "" ? fraseNova + " " + complemento : complemento) : fraseNova;

//---------------------

ANTES DA REVISÃO

// Monta o início do "Detalhamento" (descricao) com os dados do veículo.
// Chamar no evento "change" da Placa, depois de preencherVeiculoRenavam
// (que preenche Modelo, Marca, Cor, Ano, Renavam e CRLV).
// Se o usuário já tiver escrito algo depois da frase automática, o texto dele é mantido.

function texto(v) {
    return (v === undefined || v === null) ? "" : String(v).trim();
}

// A placa grava o value ("1", "2"...); o texto da placa vem da opção selecionada
var placaTexto = "";
var campoPlaca = document.getElementById("placa");
if (campoPlaca && campoPlaca.selectedIndex > -1 && campoPlaca.options[campoPlaca.selectedIndex]) {
    placaTexto = texto(campoPlaca.options[campoPlaca.selectedIndex].text);
}

var dados = [
    ["Placa",             placaTexto],
    ["Modelo",            texto(model.veiculo)],
    ["Marca",             texto(model.element_89795)],
    ["Cor",               texto(model.element_33386)],
    ["Ano de fabricação", texto(model.element_71960)],
    ["Renavam",           texto(model.renavam)],
    ["CRLV",              texto(model.element_35505)]
];

var partes = [];
for (var i = 0; i < dados.length; i++) {
    if (dados[i][1] !== "" && dados[i][1].toLowerCase().indexOf("selecione") !== 0) {
        partes.push(dados[i][0] + ": " + dados[i][1]);
    }
}

var fraseNova = partes.length > 0 ? "Controle de Frota. " + partes.join(", ") + "." : "";

// Mantém o que o usuário escreveu depois da frase automática anterior
var atual = texto(model.descricao);
var fraseAnterior = texto(model.descricaoAuto);
var complemento = "";

if (fraseAnterior !== "" && atual.indexOf(fraseAnterior) === 0) {
    complemento = texto(atual.substring(fraseAnterior.length));
} else if (fraseAnterior === "" && atual !== "") {
    complemento = atual;
}

model.descricaoAuto = fraseNova;
model.descricao = complemento !== "" ? (fraseNova !== "" ? fraseNova + " " + complemento : complemento) : fraseNova;