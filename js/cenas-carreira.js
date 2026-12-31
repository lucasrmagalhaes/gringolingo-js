// Cenas de carreira e produto, da cultura ao futuro.

import { registrarFuturo, registrarCultura, registrarAumento, registrarRota as registrarFalaRota, registrarVivo, registrarProduto, registrarFecho, registrarMapa, registrarDuro, registrarProposta, registrarNarrar, registrarBanco, registrarRecusa } from './game.js';
import { CULTURAS, culturaPorId, avaliarCultura, AUMENTOS, aumentoPorId, avaliarAumento, ROTAS, rotaPorId, avaliarRota } from './cultura.js';
import { VIVOS, vivoPorId, avaliarVivo, PRODUTOS, produtoPorId, avaliarProduto, FECHOS, fechoPorId, avaliarFecho } from './vivo.js';
import { NARRAS, narraPorId, avaliarNarra, BANCOS, bancoPorId, avaliarBanco, RECUSAS, recusaPorId, avaliarRecusa } from './narra.js';
import { MAPAS, mapaPorId, avaliarMapa, DUROS, duroPorId, avaliarDuro, PROPOSTAS, propostaPorId, avaliarProposta } from './time.js';
import { FUTUROS, futuroPorId, avaliarFuturo } from './futuro.js';
import { subCena, listarCena, abrirCenaLista, pintarCenaLista } from './motor-cenas.js';

export let futuroSessao = null;
export let culturaSessao = null;
export let aumentoSessao = null;
export let rotaSessao = null;
export let vivoSessao = null;
export let produtoSessao = null;
export let fechoSessao = null;
export let mapaSessao = null;
export let duroSessao = null;
export let propostaSessao = null;
export let narraSessao = null;
export let bancoSessao = null;
export let recusaSessao = null;

export function telasDeCarreira() {
  return {
    futuro: telaFuturos,
    cultura: telaCulturas,
    aumento: telaAumentos,
    rota: telaRotas,
    vivo: telaVivos,
    produto: telaProdutos,
    fecho: telaFechos,
    mapa: telaMapas,
    duro: telaDuros,
    proposta: telaPropostas,
    narrar: telaNarras,
    banco: telaBancos,
    recusa: telaRecusas
  };
}

export function rotasDeCarreira() {
  return {
    futuro: () => (futuroSessao && !futuroSessao.concluido ? pintarFuturo() : telaFuturos()),
    cultura: () => (culturaSessao && !culturaSessao.concluido ? pintarCultura() : telaCulturas()),
    aumento: () => (aumentoSessao && !aumentoSessao.concluido ? pintarAumento() : telaAumentos()),
    rota: () => (rotaSessao && !rotaSessao.concluido ? pintarRota() : telaRotas()),
    vivo: () => (vivoSessao && !vivoSessao.concluido ? pintarVivo() : telaVivos()),
    produto: () => (produtoSessao && !produtoSessao.concluido ? pintarProduto() : telaProdutos()),
    fecho: () => (fechoSessao && !fechoSessao.concluido ? pintarFecho() : telaFechos()),
    mapa: () => (mapaSessao && !mapaSessao.concluido ? pintarMapa() : telaMapas()),
    duro: () => (duroSessao && !duroSessao.concluido ? pintarDuro() : telaDuros()),
    proposta: () => (propostaSessao && !propostaSessao.concluido ? pintarProposta() : telaPropostas()),
    narrar: () => (narraSessao && !narraSessao.concluido ? pintarNarra() : telaNarras()),
    banco: () => (bancoSessao && !bancoSessao.concluido ? pintarBanco() : telaBancos()),
    recusa: () => (recusaSessao && !recusaSessao.concluido ? pintarRecusa() : telaRecusas())
  };
}

export function telaCulturas() {
  listarCena(
    'cultura',
    '🎬 Esporte, filme e série',
    subCena('o assunto e um detalhe'),
    CULTURAS,
    abrirCultura,
    valor => { culturaSessao = valor; }
  );
}

function abrirCultura(id) {
  abrirCenaLista(id, culturaPorId, cena => { culturaSessao = cena; }, pintarCultura, telaCulturas);
}

export function pintarCultura() {
  pintarCenaLista(culturaSessao, {
    rota: 'cultura',
    aoLista: telaCulturas,
    repintar: pintarCultura,
    avaliar: avaliarCultura,
    registrar: registrarCultura,
    tituloFim: 'Papo feito!'
  });
}

export function telaAumentos() {
  listarCena(
    'aumento',
    '🏆 O aumento',
    subCena('o pedido e a prova'),
    AUMENTOS,
    abrirAumento,
    valor => { aumentoSessao = valor; }
  );
}

function abrirAumento(id) {
  abrirCenaLista(id, aumentoPorId, cena => { aumentoSessao = cena; }, pintarAumento, telaAumentos);
}

export function pintarAumento() {
  pintarCenaLista(aumentoSessao, {
    rota: 'aumento',
    aoLista: telaAumentos,
    repintar: pintarAumento,
    avaliar: avaliarAumento,
    registrar: registrarAumento,
    tituloFim: 'Pedido feito!'
  });
}

export function telaRotas() {
  listarCena(
    'rota',
    '🔌 A API',
    subCena('a rota e um detalhe'),
    ROTAS,
    abrirRota,
    valor => { rotaSessao = valor; }
  );
}

function abrirRota(id) {
  abrirCenaLista(id, rotaPorId, cena => { rotaSessao = cena; }, pintarRota, telaRotas);
}

export function pintarRota() {
  pintarCenaLista(rotaSessao, {
    rota: 'rota',
    aoLista: telaRotas,
    repintar: pintarRota,
    avaliar: avaliarRota,
    registrar: registrarFalaRota,
    tituloFim: 'Rota explicada!'
  });
}

export function telaVivos() {
  listarCena(
    'vivo',
    '🔥 Ao vivo',
    subCena('o status e um pedido'),
    VIVOS,
    abrirVivo,
    valor => { vivoSessao = valor; }
  );
}

function abrirVivo(id) {
  abrirCenaLista(id, vivoPorId, cena => { vivoSessao = cena; }, pintarVivo, telaVivos);
}

export function pintarVivo() {
  pintarCenaLista(vivoSessao, {
    rota: 'vivo',
    aoLista: telaVivos,
    repintar: pintarVivo,
    avaliar: avaliarVivo,
    registrar: registrarVivo,
    tituloFim: 'Status dado!'
  });
}

export function telaProdutos() {
  listarCena(
    'produto',
    '📦 Com o produto',
    subCena('o prazo e o corte'),
    PRODUTOS,
    abrirProduto,
    valor => { produtoSessao = valor; }
  );
}

function abrirProduto(id) {
  abrirCenaLista(id, produtoPorId, cena => { produtoSessao = cena; }, pintarProduto, telaProdutos);
}

export function pintarProduto() {
  pintarCenaLista(produtoSessao, {
    rota: 'produto',
    aoLista: telaProdutos,
    repintar: pintarProduto,
    avaliar: avaliarProduto,
    registrar: registrarProduto,
    tituloFim: 'Combinado!'
  });
}

export function telaFechos() {
  listarCena(
    'fecho',
    '🙋 Suas perguntas',
    subCena('a pergunta e um detalhe'),
    FECHOS,
    abrirFecho,
    valor => { fechoSessao = valor; }
  );
}

function abrirFecho(id) {
  abrirCenaLista(id, fechoPorId, cena => { fechoSessao = cena; }, pintarFecho, telaFechos);
}

export function pintarFecho() {
  pintarCenaLista(fechoSessao, {
    rota: 'fecho',
    aoLista: telaFechos,
    repintar: pintarFecho,
    avaliar: avaliarFecho,
    registrar: registrarFecho,
    tituloFim: 'Pergunta feita!'
  });
}

export function telaNarras() {
  listarCena(
    'narrar',
    '🎙️ O par narrado',
    subCena('o pensamento e a linha'),
    NARRAS,
    abrirNarra,
    valor => { narraSessao = valor; }
  );
}

function abrirNarra(id) {
  abrirCenaLista(id, narraPorId, cena => { narraSessao = cena; }, pintarNarra, telaNarras);
}

export function pintarNarra() {
  pintarCenaLista(narraSessao, {
    rota: 'narrar',
    aoLista: telaNarras,
    repintar: pintarNarra,
    avaliar: avaliarNarra,
    registrar: registrarNarrar,
    tituloFim: 'Linha dita!'
  });
}

export function telaBancos() {
  listarCena(
    'banco',
    '🗄️ Banco ou cache',
    subCena('onde guarda e a fonte'),
    BANCOS,
    abrirBanco,
    valor => { bancoSessao = valor; }
  );
}

function abrirBanco(id) {
  abrirCenaLista(id, bancoPorId, cena => { bancoSessao = cena; }, pintarBanco, telaBancos);
}

export function pintarBanco() {
  pintarCenaLista(bancoSessao, {
    rota: 'banco',
    aoLista: telaBancos,
    repintar: pintarBanco,
    avaliar: avaliarBanco,
    registrar: registrarBanco,
    tituloFim: 'Escolha dita!'
  });
}

export function telaRecusas() {
  listarCena(
    'recusa',
    '🙅 O não educado',
    subCena('o não e o outro caminho'),
    RECUSAS,
    abrirRecusa,
    valor => { recusaSessao = valor; }
  );
}

function abrirRecusa(id) {
  abrirCenaLista(id, recusaPorId, cena => { recusaSessao = cena; }, pintarRecusa, telaRecusas);
}

export function pintarRecusa() {
  pintarCenaLista(recusaSessao, {
    rota: 'recusa',
    aoLista: telaRecusas,
    repintar: pintarRecusa,
    avaliar: avaliarRecusa,
    registrar: registrarRecusa,
    tituloFim: 'Caminho dito!'
  });
}

export function telaMapas() {
  listarCena(
    'mapa',
    '🗺️ O mapa',
    subCena('a arquitetura e o fluxo'),
    MAPAS,
    abrirMapa,
    valor => { mapaSessao = valor; }
  );
}

function abrirMapa(id) {
  abrirCenaLista(id, mapaPorId, cena => { mapaSessao = cena; }, pintarMapa, telaMapas);
}

export function pintarMapa() {
  pintarCenaLista(mapaSessao, {
    rota: 'mapa',
    aoLista: telaMapas,
    repintar: pintarMapa,
    avaliar: avaliarMapa,
    registrar: registrarMapa,
    tituloFim: 'Mapa dito!'
  });
}

export function telaDuros() {
  listarCena(
    'duro',
    '🗣️ O ponto difícil',
    subCena('o ponto e o pedido'),
    DUROS,
    abrirDuro,
    valor => { duroSessao = valor; }
  );
}

function abrirDuro(id) {
  abrirCenaLista(id, duroPorId, cena => { duroSessao = cena; }, pintarDuro, telaDuros);
}

export function pintarDuro() {
  pintarCenaLista(duroSessao, {
    rota: 'duro',
    aoLista: telaDuros,
    repintar: pintarDuro,
    avaliar: avaliarDuro,
    registrar: registrarDuro,
    tituloFim: 'Ponto dito!'
  });
}

export function telaPropostas() {
  listarCena(
    'proposta',
    '📐 A proposta',
    subCena('a proposta e a troca'),
    PROPOSTAS,
    abrirProposta,
    valor => { propostaSessao = valor; }
  );
}

function abrirProposta(id) {
  abrirCenaLista(id, propostaPorId, cena => { propostaSessao = cena; }, pintarProposta, telaPropostas);
}

export function pintarProposta() {
  pintarCenaLista(propostaSessao, {
    rota: 'proposta',
    aoLista: telaPropostas,
    repintar: pintarProposta,
    avaliar: avaliarProposta,
    registrar: registrarProposta,
    tituloFim: 'Proposta dita!'
  });
}

export function telaFuturos() {
  listarCena(
    'futuro',
    '🚀 Daqui a cinco anos',
    subCena('a meta e o caminho'),
    FUTUROS,
    abrirFuturo,
    valor => { futuroSessao = valor; }
  );
}

function abrirFuturo(id) {
  abrirCenaLista(id, futuroPorId, cena => { futuroSessao = cena; }, pintarFuturo, telaFuturos);
}

export function pintarFuturo() {
  pintarCenaLista(futuroSessao, {
    rota: 'futuro',
    aoLista: telaFuturos,
    repintar: pintarFuturo,
    avaliar: avaliarFuturo,
    registrar: registrarFuturo,
    tituloFim: 'Plano dito!'
  });
}
