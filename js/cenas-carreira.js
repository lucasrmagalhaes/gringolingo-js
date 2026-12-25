// Cenas de carreira e produto, da cultura ao futuro.

import { registrarFuturo, registrarCultura, registrarAumento, registrarRota as registrarFalaRota, registrarVivo, registrarProduto, registrarFecho, registrarMapa, registrarDuro, registrarProposta, registrarNarrar, registrarBanco, registrarRecusa } from './game.js';
import { T } from './nucleo.js';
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

export function telaCulturas() {
  listarCena(
    'cultura',
    '🎬 Esporte, filme e série',
    subCena('o assunto e um detalhe'),
    T.CULTURAS,
    abrirCultura,
    valor => { culturaSessao = valor; }
  );
}

function abrirCultura(id) {
  abrirCenaLista(id, T.culturaPorId, cena => { culturaSessao = cena; }, pintarCultura, telaCulturas);
}

export function pintarCultura() {
  pintarCenaLista(culturaSessao, {
    rota: 'cultura',
    aoLista: telaCulturas,
    repintar: pintarCultura,
    avaliar: T.avaliarCultura,
    registrar: registrarCultura,
    tituloFim: 'Papo feito!'
  });
}

export function telaAumentos() {
  listarCena(
    'aumento',
    '🏆 O aumento',
    subCena('o pedido e a prova'),
    T.AUMENTOS,
    abrirAumento,
    valor => { aumentoSessao = valor; }
  );
}

function abrirAumento(id) {
  abrirCenaLista(id, T.aumentoPorId, cena => { aumentoSessao = cena; }, pintarAumento, telaAumentos);
}

export function pintarAumento() {
  pintarCenaLista(aumentoSessao, {
    rota: 'aumento',
    aoLista: telaAumentos,
    repintar: pintarAumento,
    avaliar: T.avaliarAumento,
    registrar: registrarAumento,
    tituloFim: 'Pedido feito!'
  });
}

export function telaRotas() {
  listarCena(
    'rota',
    '🔌 A API',
    subCena('a rota e um detalhe'),
    T.ROTAS,
    abrirRota,
    valor => { rotaSessao = valor; }
  );
}

function abrirRota(id) {
  abrirCenaLista(id, T.rotaPorId, cena => { rotaSessao = cena; }, pintarRota, telaRotas);
}

export function pintarRota() {
  pintarCenaLista(rotaSessao, {
    rota: 'rota',
    aoLista: telaRotas,
    repintar: pintarRota,
    avaliar: T.avaliarRota,
    registrar: registrarFalaRota,
    tituloFim: 'Rota explicada!'
  });
}

export function telaVivos() {
  listarCena(
    'vivo',
    '🔥 Ao vivo',
    subCena('o status e um pedido'),
    T.VIVOS,
    abrirVivo,
    valor => { vivoSessao = valor; }
  );
}

function abrirVivo(id) {
  abrirCenaLista(id, T.vivoPorId, cena => { vivoSessao = cena; }, pintarVivo, telaVivos);
}

export function pintarVivo() {
  pintarCenaLista(vivoSessao, {
    rota: 'vivo',
    aoLista: telaVivos,
    repintar: pintarVivo,
    avaliar: T.avaliarVivo,
    registrar: registrarVivo,
    tituloFim: 'Status dado!'
  });
}

export function telaProdutos() {
  listarCena(
    'produto',
    '📦 Com o produto',
    subCena('o prazo e o corte'),
    T.PRODUTOS,
    abrirProduto,
    valor => { produtoSessao = valor; }
  );
}

function abrirProduto(id) {
  abrirCenaLista(id, T.produtoPorId, cena => { produtoSessao = cena; }, pintarProduto, telaProdutos);
}

export function pintarProduto() {
  pintarCenaLista(produtoSessao, {
    rota: 'produto',
    aoLista: telaProdutos,
    repintar: pintarProduto,
    avaliar: T.avaliarProduto,
    registrar: registrarProduto,
    tituloFim: 'Combinado!'
  });
}

export function telaFechos() {
  listarCena(
    'fecho',
    '🙋 Suas perguntas',
    subCena('a pergunta e um detalhe'),
    T.FECHOS,
    abrirFecho,
    valor => { fechoSessao = valor; }
  );
}

function abrirFecho(id) {
  abrirCenaLista(id, T.fechoPorId, cena => { fechoSessao = cena; }, pintarFecho, telaFechos);
}

export function pintarFecho() {
  pintarCenaLista(fechoSessao, {
    rota: 'fecho',
    aoLista: telaFechos,
    repintar: pintarFecho,
    avaliar: T.avaliarFecho,
    registrar: registrarFecho,
    tituloFim: 'Pergunta feita!'
  });
}

export function telaNarras() {
  listarCena(
    'narrar',
    '🎙️ O par narrado',
    subCena('o pensamento e a linha'),
    T.NARRAS,
    abrirNarra,
    valor => { narraSessao = valor; }
  );
}

function abrirNarra(id) {
  abrirCenaLista(id, T.narraPorId, cena => { narraSessao = cena; }, pintarNarra, telaNarras);
}

export function pintarNarra() {
  pintarCenaLista(narraSessao, {
    rota: 'narrar',
    aoLista: telaNarras,
    repintar: pintarNarra,
    avaliar: T.avaliarNarra,
    registrar: registrarNarrar,
    tituloFim: 'Linha dita!'
  });
}

export function telaBancos() {
  listarCena(
    'banco',
    '🗄️ Banco ou cache',
    subCena('onde guarda e a fonte'),
    T.BANCOS,
    abrirBanco,
    valor => { bancoSessao = valor; }
  );
}

function abrirBanco(id) {
  abrirCenaLista(id, T.bancoPorId, cena => { bancoSessao = cena; }, pintarBanco, telaBancos);
}

export function pintarBanco() {
  pintarCenaLista(bancoSessao, {
    rota: 'banco',
    aoLista: telaBancos,
    repintar: pintarBanco,
    avaliar: T.avaliarBanco,
    registrar: registrarBanco,
    tituloFim: 'Escolha dita!'
  });
}

export function telaRecusas() {
  listarCena(
    'recusa',
    '🙅 O não educado',
    subCena('o não e o outro caminho'),
    T.RECUSAS,
    abrirRecusa,
    valor => { recusaSessao = valor; }
  );
}

function abrirRecusa(id) {
  abrirCenaLista(id, T.recusaPorId, cena => { recusaSessao = cena; }, pintarRecusa, telaRecusas);
}

export function pintarRecusa() {
  pintarCenaLista(recusaSessao, {
    rota: 'recusa',
    aoLista: telaRecusas,
    repintar: pintarRecusa,
    avaliar: T.avaliarRecusa,
    registrar: registrarRecusa,
    tituloFim: 'Caminho dito!'
  });
}

export function telaMapas() {
  listarCena(
    'mapa',
    '🗺️ O mapa',
    subCena('a arquitetura e o fluxo'),
    T.MAPAS,
    abrirMapa,
    valor => { mapaSessao = valor; }
  );
}

function abrirMapa(id) {
  abrirCenaLista(id, T.mapaPorId, cena => { mapaSessao = cena; }, pintarMapa, telaMapas);
}

export function pintarMapa() {
  pintarCenaLista(mapaSessao, {
    rota: 'mapa',
    aoLista: telaMapas,
    repintar: pintarMapa,
    avaliar: T.avaliarMapa,
    registrar: registrarMapa,
    tituloFim: 'Mapa dito!'
  });
}

export function telaDuros() {
  listarCena(
    'duro',
    '🗣️ O ponto difícil',
    subCena('o ponto e o pedido'),
    T.DUROS,
    abrirDuro,
    valor => { duroSessao = valor; }
  );
}

function abrirDuro(id) {
  abrirCenaLista(id, T.duroPorId, cena => { duroSessao = cena; }, pintarDuro, telaDuros);
}

export function pintarDuro() {
  pintarCenaLista(duroSessao, {
    rota: 'duro',
    aoLista: telaDuros,
    repintar: pintarDuro,
    avaliar: T.avaliarDuro,
    registrar: registrarDuro,
    tituloFim: 'Ponto dito!'
  });
}

export function telaPropostas() {
  listarCena(
    'proposta',
    '📐 A proposta',
    subCena('a proposta e a troca'),
    T.PROPOSTAS,
    abrirProposta,
    valor => { propostaSessao = valor; }
  );
}

function abrirProposta(id) {
  abrirCenaLista(id, T.propostaPorId, cena => { propostaSessao = cena; }, pintarProposta, telaPropostas);
}

export function pintarProposta() {
  pintarCenaLista(propostaSessao, {
    rota: 'proposta',
    aoLista: telaPropostas,
    repintar: pintarProposta,
    avaliar: T.avaliarProposta,
    registrar: registrarProposta,
    tituloFim: 'Proposta dita!'
  });
}

export function telaFuturos() {
  listarCena(
    'futuro',
    '🚀 Daqui a cinco anos',
    subCena('a meta e o caminho'),
    T.FUTUROS,
    abrirFuturo,
    valor => { futuroSessao = valor; }
  );
}

function abrirFuturo(id) {
  abrirCenaLista(id, T.futuroPorId, cena => { futuroSessao = cena; }, pintarFuturo, telaFuturos);
}

export function pintarFuturo() {
  pintarCenaLista(futuroSessao, {
    rota: 'futuro',
    aoLista: telaFuturos,
    repintar: pintarFuturo,
    avaliar: T.avaliarFuturo,
    registrar: registrarFuturo,
    tituloFim: 'Plano dito!'
  });
}
