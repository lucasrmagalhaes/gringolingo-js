// Cenas de folga, visto, fórum e sábado, da pista ao sábado.

import { registrarPista, registrarCalma, registrarFolga, registrarRespeito, registrarDebito, registrarIndicacao, registrarUx, registrarForum, registrarVisto, registrarFacil, registrarEscolhaStack, registrarSabado } from './game.js';
import { PISTAS, pistaPorId, avaliarPista, CALMAS, calmaPorId, avaliarCalma, FOLGAS, folgaPorId, avaliarFolga } from './pista.js';
import { UXS, uxPorId, avaliarUx, FORUNS, forumPorId, avaliarForum, VISTOS, vistoPorId, avaliarVisto } from './visto.js';
import { FACILS, facilPorId, avaliarFacil, ESCOLHAS, escolhaPorId, avaliarEscolhaStack, SABADOS, sabadoPorId, avaliarSabado } from './facil.js';
import { RESPEITOS, respeitoPorId, avaliarRespeito, DEBITOS, debitoPorId, avaliarDebito, INDICACOES, indicacaoPorId, avaliarIndicacao } from './respeito.js';
import { subCena, listarCena, abrirCenaLista, pintarCenaLista } from './motor-cenas.js';

export function telaPistas() {
  listarCena(
    'pista',
    '🏁 O bug raro',
    subCena('o sintoma e a prova'),
    PISTAS,
    abrirPista,
    valor => { pistaSessao = valor; }
  );
}

function abrirPista(id) {
  abrirCenaLista(id, pistaPorId, cena => { pistaSessao = cena; }, pintarPista, telaPistas);
}

export function pintarPista() {
  pintarCenaLista(pistaSessao, {
    rota: 'pista',
    aoLista: telaPistas,
    repintar: pintarPista,
    avaliar: avaliarPista,
    registrar: registrarPista,
    tituloFim: 'Bug contado!'
  });
}

export function telaCalmas() {
  listarCena(
    'calma',
    '🐢 Com calma',
    subCena('o passo e a ideia'),
    CALMAS,
    abrirCalma,
    valor => { calmaSessao = valor; }
  );
}

function abrirCalma(id) {
  abrirCenaLista(id, calmaPorId, cena => { calmaSessao = cena; }, pintarCalma, telaCalmas);
}

export function pintarCalma() {
  pintarCenaLista(calmaSessao, {
    rota: 'calma',
    aoLista: telaCalmas,
    repintar: pintarCalma,
    avaliar: avaliarCalma,
    registrar: registrarCalma,
    tituloFim: 'Conceito explicado!'
  });
}

export function telaFolgas() {
  listarCena(
    'folga',
    '🏖️ A folga',
    subCena('o plano e o limite'),
    FOLGAS,
    abrirFolga,
    valor => { folgaSessao = valor; }
  );
}

function abrirFolga(id) {
  abrirCenaLista(id, folgaPorId, cena => { folgaSessao = cena; }, pintarFolga, telaFolgas);
}

export function pintarFolga() {
  pintarCenaLista(folgaSessao, {
    rota: 'folga',
    aoLista: telaFolgas,
    repintar: pintarFolga,
    avaliar: avaliarFolga,
    registrar: registrarFolga,
    tituloFim: 'Limite dito!'
  });
}

export function telaRespeitos() {
  listarCena(
    'respeito',
    '🏛️ Com respeito',
    subCena('o ponto e o outro caminho'),
    RESPEITOS,
    abrirRespeito,
    valor => { respeitoSessao = valor; }
  );
}

function abrirRespeito(id) {
  abrirCenaLista(id, respeitoPorId, cena => { respeitoSessao = cena; }, pintarRespeito, telaRespeitos);
}

export function pintarRespeito() {
  pintarCenaLista(respeitoSessao, {
    rota: 'respeito',
    aoLista: telaRespeitos,
    repintar: pintarRespeito,
    avaliar: avaliarRespeito,
    registrar: registrarRespeito,
    tituloFim: 'Ponto dito!'
  });
}

export function telaDebitos() {
  listarCena(
    'debito',
    '🧱 A dívida',
    subCena('a dívida e o tempo'),
    DEBITOS,
    abrirDebito,
    valor => { debitoSessao = valor; }
  );
}

function abrirDebito(id) {
  abrirCenaLista(id, debitoPorId, cena => { debitoSessao = cena; }, pintarDebito, telaDebitos);
}

export function pintarDebito() {
  pintarCenaLista(debitoSessao, {
    rota: 'debito',
    aoLista: telaDebitos,
    repintar: pintarDebito,
    avaliar: avaliarDebito,
    registrar: registrarDebito,
    tituloFim: 'Tempo pedido!'
  });
}

export function telaIndicacoes() {
  listarCena(
    'indicacao',
    '✉️ A indicação',
    subCena('o pedido e o contexto'),
    INDICACOES,
    abrirIndicacao,
    valor => { indicacaoSessao = valor; }
  );
}

function abrirIndicacao(id) {
  abrirCenaLista(id, indicacaoPorId, cena => { indicacaoSessao = cena; }, pintarIndicacao, telaIndicacoes);
}

export function pintarIndicacao() {
  pintarCenaLista(indicacaoSessao, {
    rota: 'indicacao',
    aoLista: telaIndicacoes,
    repintar: pintarIndicacao,
    avaliar: avaliarIndicacao,
    registrar: registrarIndicacao,
    tituloFim: 'Referência pedida!'
  });
}

export function telaUx() {
  listarCena(
    'ux',
    '🎨 O contraste',
    subCena('a decisão e o motivo'),
    UXS,
    abrirUx,
    valor => { uxSessao = valor; }
  );
}

function abrirUx(id) {
  abrirCenaLista(id, uxPorId, cena => { uxSessao = cena; }, pintarUx, telaUx);
}

export function pintarUx() {
  pintarCenaLista(uxSessao, {
    rota: 'ux',
    aoLista: telaUx,
    repintar: pintarUx,
    avaliar: avaliarUx,
    registrar: registrarUx,
    tituloFim: 'Decisão dita!'
  });
}

export function telaForum() {
  listarCena(
    'forum',
    '📣 O fórum',
    subCena('o problema e o que você já tentou'),
    FORUNS,
    abrirForum,
    valor => { forumSessao = valor; }
  );
}

function abrirForum(id) {
  abrirCenaLista(id, forumPorId, cena => { forumSessao = cena; }, pintarForum, telaForum);
}

export function pintarForum() {
  pintarCenaLista(forumSessao, {
    rota: 'forum',
    aoLista: telaForum,
    repintar: pintarForum,
    avaliar: avaliarForum,
    registrar: registrarForum,
    tituloFim: 'Ajuda pedida!'
  });
}

export function telaVisto() {
  listarCena(
    'visto',
    '🛂 O visto',
    subCena('o pedido e o detalhe'),
    VISTOS,
    abrirVisto,
    valor => { vistoSessao = valor; }
  );
}

function abrirVisto(id) {
  abrirCenaLista(id, vistoPorId, cena => { vistoSessao = cena; }, pintarVisto, telaVisto);
}

export function pintarVisto() {
  pintarCenaLista(vistoSessao, {
    rota: 'visto',
    aoLista: telaVisto,
    repintar: pintarVisto,
    avaliar: avaliarVisto,
    registrar: registrarVisto,
    tituloFim: 'Conversa feita!'
  });
}

export function telaFacils() {
  listarCena(
    'facil',
    '🧭 O facilitador',
    subCena('a abertura e o fecho'),
    FACILS,
    abrirFacil,
    valor => { facilSessao = valor; }
  );
}

function abrirFacil(id) {
  abrirCenaLista(id, facilPorId, cena => { facilSessao = cena; }, pintarFacil, telaFacils);
}

export function pintarFacil() {
  pintarCenaLista(facilSessao, {
    rota: 'facil',
    aoLista: telaFacils,
    repintar: pintarFacil,
    avaliar: avaliarFacil,
    registrar: registrarFacil,
    tituloFim: 'Reunião conduzida!'
  });
}

export function telaStacks() {
  listarCena(
    'stack',
    '🧰 A escolha',
    subCena('a escolha e a troca'),
    ESCOLHAS,
    abrirStack,
    valor => { stackSessao = valor; }
  );
}

function abrirStack(id) {
  abrirCenaLista(id, escolhaPorId, cena => { stackSessao = cena; }, pintarStack, telaStacks);
}

export function pintarStack() {
  pintarCenaLista(stackSessao, {
    rota: 'stack',
    aoLista: telaStacks,
    repintar: pintarStack,
    avaliar: avaliarEscolhaStack,
    registrar: registrarEscolhaStack,
    tituloFim: 'Escolha dita!'
  });
}

export function telaSabados() {
  listarCena(
    'sabado',
    '🌦️ O sábado',
    subCena('o que já fez e o plano'),
    SABADOS,
    abrirSabado,
    valor => { sabadoSessao = valor; }
  );
}

function abrirSabado(id) {
  abrirCenaLista(id, sabadoPorId, cena => { sabadoSessao = cena; }, pintarSabado, telaSabados);
}

export function pintarSabado() {
  pintarCenaLista(sabadoSessao, {
    rota: 'sabado',
    aoLista: telaSabados,
    repintar: pintarSabado,
    avaliar: avaliarSabado,
    registrar: registrarSabado,
    tituloFim: 'Plano contado!'
  });
}

export let pistaSessao = null;
export let calmaSessao = null;
export let folgaSessao = null;
export let respeitoSessao = null;
export let debitoSessao = null;
export let indicacaoSessao = null;
export let uxSessao = null;
export let forumSessao = null;
export let vistoSessao = null;
export let facilSessao = null;
export let stackSessao = null;
export let sabadoSessao = null;

export function telasDeVida() {
  return {
    pista: telaPistas,
    calma: telaCalmas,
    folga: telaFolgas,
    respeito: telaRespeitos,
    debito: telaDebitos,
    indicacao: telaIndicacoes,
    ux: telaUx,
    forum: telaForum,
    visto: telaVisto,
    facil: telaFacils,
    stack: telaStacks,
    sabado: telaSabados
  };
}

export function rotasDeVida() {
  return {
    pista: () => (pistaSessao && !pistaSessao.concluido ? pintarPista() : telaPistas()),
    calma: () => (calmaSessao && !calmaSessao.concluido ? pintarCalma() : telaCalmas()),
    folga: () => (folgaSessao && !folgaSessao.concluido ? pintarFolga() : telaFolgas()),
    respeito: () => (respeitoSessao && !respeitoSessao.concluido ? pintarRespeito() : telaRespeitos()),
    debito: () => (debitoSessao && !debitoSessao.concluido ? pintarDebito() : telaDebitos()),
    indicacao: () => (indicacaoSessao && !indicacaoSessao.concluido ? pintarIndicacao() : telaIndicacoes()),
    ux: () => (uxSessao && !uxSessao.concluido ? pintarUx() : telaUx()),
    forum: () => (forumSessao && !forumSessao.concluido ? pintarForum() : telaForum()),
    visto: () => (vistoSessao && !vistoSessao.concluido ? pintarVisto() : telaVisto()),
    facil: () => (facilSessao && !facilSessao.concluido ? pintarFacil() : telaFacils()),
    stack: () => (stackSessao && !stackSessao.concluido ? pintarStack() : telaStacks()),
    sabado: () => (sabadoSessao && !sabadoSessao.concluido ? pintarSabado() : telaSabados())
  };
}
