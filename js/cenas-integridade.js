// Cenas de segredos e integridade dos dados, do segredo ao leque.

import { registrarSegredo, registrarFantasma, registrarInteiro, registrarFiltro, registrarOrdem, registrarProva, registrarOrfao, registrarAceno, registrarGasto, registrarInstavel, registrarDuplicado, registrarApagao, registrarReplay, registrarEco, registrarLeque } from './game.js';
import { SEGREDOS, segredoPorId, avaliarSegredo, FANTASMAS, fantasmaPorId, avaliarFantasma, INTEIROS, inteiroPorId, avaliarInteiro } from './segredo.js';
import { FILTROS, filtroPorId, avaliarFiltro, ORDENS, ordemPorId, avaliarOrdem, PROVAS, provaPorId, avaliarProva } from './filtro.js';
import { ORFAOS, orfaoPorId, avaliarOrfao, ACENOS, acenoPorId, avaliarAceno, GASTOS, gastoPorId, avaliarGasto } from './orfao.js';
import { INSTAVEIS, instavelPorId, avaliarInstavel, DUPLICADOS, duplicadoPorId, avaliarDuplicado, APAGOES, apagaoPorId, avaliarApagao } from './instavel.js';
import { REPLAYS, replayPorId, avaliarReplay, ECOS, ecoPorId, avaliarEco, LEQUES, lequePorId, avaliarLeque } from './replay.js';
import { subCena, listarCena, abrirCenaLista, pintarCenaLista } from './motor-cenas.js';

export function telaSegredos() {
  listarCena(
    'segredo',
    '🕵️ O segredo',
    subCena('vaza e apaga'),
    SEGREDOS,
    abrirSegredo,
    valor => { segredoSessao = valor; }
  );
}

function abrirSegredo(id) {
  abrirCenaLista(id, segredoPorId, cena => { segredoSessao = cena; }, pintarSegredo, telaSegredos);
}

export function pintarSegredo() {
  pintarCenaLista(segredoSessao, {
    rota: 'segredo',
    aoLista: telaSegredos,
    repintar: pintarSegredo,
    avaliar: avaliarSegredo,
    registrar: registrarSegredo,
    tituloFim: 'Segredo quieto!'
  });
}

export function telaFantasmas() {
  listarCena(
    'fantasma',
    '👻 O fantasma',
    subCena('lê e isola'),
    FANTASMAS,
    abrirFantasma,
    valor => { fantasmaSessao = valor; }
  );
}

function abrirFantasma(id) {
  abrirCenaLista(id, fantasmaPorId, cena => { fantasmaSessao = cena; }, pintarFantasma, telaFantasmas);
}

export function pintarFantasma() {
  pintarCenaLista(fantasmaSessao, {
    rota: 'fantasma',
    aoLista: telaFantasmas,
    repintar: pintarFantasma,
    avaliar: avaliarFantasma,
    registrar: registrarFantasma,
    tituloFim: 'Leitura estável!'
  });
}

export function telaInteiros() {
  listarCena(
    'inteiro',
    '🔣 O inteiro',
    subCena('estoura e limita'),
    INTEIROS,
    abrirInteiro,
    valor => { inteiroSessao = valor; }
  );
}

function abrirInteiro(id) {
  abrirCenaLista(id, inteiroPorId, cena => { inteiroSessao = cena; }, pintarInteiro, telaInteiros);
}

export function pintarInteiro() {
  pintarCenaLista(inteiroSessao, {
    rota: 'inteiro',
    aoLista: telaInteiros,
    repintar: pintarInteiro,
    avaliar: avaliarInteiro,
    registrar: registrarInteiro,
    tituloFim: 'Contador firme!'
  });
}

export function telaFiltros() {
  listarCena(
    'filtro',
    '🧲 O filtro',
    subCena('avisa e confere'),
    FILTROS,
    abrirFiltro,
    valor => { filtroSessao = valor; }
  );
}

function abrirFiltro(id) {
  abrirCenaLista(id, filtroPorId, cena => { filtroSessao = cena; }, pintarFiltro, telaFiltros);
}

export function pintarFiltro() {
  pintarCenaLista(filtroSessao, {
    rota: 'filtro',
    aoLista: telaFiltros,
    repintar: pintarFiltro,
    avaliar: avaliarFiltro,
    registrar: registrarFiltro,
    tituloFim: 'Filtro honesto!'
  });
}

export function telaOrdens() {
  listarCena(
    'ordem',
    '🔀 A ordem',
    subCena('chega e ordena'),
    ORDENS,
    abrirOrdem,
    valor => { ordemSessao = valor; }
  );
}

function abrirOrdem(id) {
  abrirCenaLista(id, ordemPorId, cena => { ordemSessao = cena; }, pintarOrdem, telaOrdens);
}

export function pintarOrdem() {
  pintarCenaLista(ordemSessao, {
    rota: 'ordem',
    aoLista: telaOrdens,
    repintar: pintarOrdem,
    avaliar: avaliarOrdem,
    registrar: registrarOrdem,
    tituloFim: 'Ordem certa!'
  });
}

export function telaProvas() {
  listarCena(
    'prova',
    '🧬 A prova',
    subCena('mede e recusa'),
    PROVAS,
    abrirProva,
    valor => { provaSessao = valor; }
  );
}

function abrirProva(id) {
  abrirCenaLista(id, provaPorId, cena => { provaSessao = cena; }, pintarProva, telaProvas);
}

export function pintarProva() {
  pintarCenaLista(provaSessao, {
    rota: 'prova',
    aoLista: telaProvas,
    repintar: pintarProva,
    avaliar: avaliarProva,
    registrar: registrarProva,
    tituloFim: 'Prova bateu!'
  });
}

export function telaOrfaos() {
  listarCena(
    'orfao',
    '🪆 O órfão',
    subCena('aponta e liga'),
    ORFAOS,
    abrirOrfao,
    valor => { orfaoSessao = valor; }
  );
}

function abrirOrfao(id) {
  abrirCenaLista(id, orfaoPorId, cena => { orfaoSessao = cena; }, pintarOrfao, telaOrfaos);
}

export function pintarOrfao() {
  pintarCenaLista(orfaoSessao, {
    rota: 'orfao',
    aoLista: telaOrfaos,
    repintar: pintarOrfao,
    avaliar: avaliarOrfao,
    registrar: registrarOrfao,
    tituloFim: 'Pai presente!'
  });
}

export function telaAcenos() {
  listarCena(
    'aceno',
    '🫡 O aceno',
    subCena('espera e confirma'),
    ACENOS,
    abrirAceno,
    valor => { acenoSessao = valor; }
  );
}

function abrirAceno(id) {
  abrirCenaLista(id, acenoPorId, cena => { acenoSessao = cena; }, pintarAceno, telaAcenos);
}

export function pintarAceno() {
  pintarCenaLista(acenoSessao, {
    rota: 'aceno',
    aoLista: telaAcenos,
    repintar: pintarAceno,
    avaliar: avaliarAceno,
    registrar: registrarAceno,
    tituloFim: 'Aceno completo!'
  });
}

export function telaGastos() {
  listarCena(
    'gasto',
    '🪙 O gasto',
    subCena('gasta e corta'),
    GASTOS,
    abrirGasto,
    valor => { gastoSessao = valor; }
  );
}

function abrirGasto(id) {
  abrirCenaLista(id, gastoPorId, cena => { gastoSessao = cena; }, pintarGasto, telaGastos);
}

export function pintarGasto() {
  pintarCenaLista(gastoSessao, {
    rota: 'gasto',
    aoLista: telaGastos,
    repintar: pintarGasto,
    avaliar: avaliarGasto,
    registrar: registrarGasto,
    tituloFim: 'Gasto no alvo!'
  });
}

export function telaInstaveis() {
  listarCena(
    'instavel',
    '🎲 O instável',
    subCena('falha e passa'),
    INSTAVEIS,
    abrirInstavel,
    valor => { instavelSessao = valor; }
  );
}

function abrirInstavel(id) {
  abrirCenaLista(id, instavelPorId, cena => { instavelSessao = cena; }, pintarInstavel, telaInstaveis);
}

export function pintarInstavel() {
  pintarCenaLista(instavelSessao, {
    rota: 'instavel',
    aoLista: telaInstaveis,
    repintar: pintarInstavel,
    avaliar: avaliarInstavel,
    registrar: registrarInstavel,
    tituloFim: 'Teste firme!'
  });
}

export function telaDuplicados() {
  listarCena(
    'duplicado',
    '📧 O duplicado',
    subCena('grava e recusa'),
    DUPLICADOS,
    abrirDuplicado,
    valor => { duplicadoSessao = valor; }
  );
}

function abrirDuplicado(id) {
  abrirCenaLista(id, duplicadoPorId, cena => { duplicadoSessao = cena; }, pintarDuplicado, telaDuplicados);
}

export function pintarDuplicado() {
  pintarCenaLista(duplicadoSessao, {
    rota: 'duplicado',
    aoLista: telaDuplicados,
    repintar: pintarDuplicado,
    avaliar: avaliarDuplicado,
    registrar: registrarDuplicado,
    tituloFim: 'E-mail único!'
  });
}

export function telaApagoes() {
  listarCena(
    'apagao',
    '🔌 O apagão',
    subCena('desliga e mede'),
    APAGOES,
    abrirApagao,
    valor => { apagaoSessao = valor; }
  );
}

function abrirApagao(id) {
  abrirCenaLista(id, apagaoPorId, cena => { apagaoSessao = cena; }, pintarApagao, telaApagoes);
}

export function pintarApagao() {
  pintarCenaLista(apagaoSessao, {
    rota: 'apagao',
    aoLista: telaApagoes,
    repintar: pintarApagao,
    avaliar: avaliarApagao,
    registrar: registrarApagao,
    tituloFim: 'Queda medida!'
  });
}

export function telaReplays() {
  listarCena(
    'replay',
    '⏪ O replay',
    subCena('corre e preenche'),
    REPLAYS,
    abrirReplay,
    valor => { replaySessao = valor; }
  );
}

function abrirReplay(id) {
  abrirCenaLista(id, replayPorId, cena => { replaySessao = cena; }, pintarReplay, telaReplays);
}

export function pintarReplay() {
  pintarCenaLista(replaySessao, {
    rota: 'replay',
    aoLista: telaReplays,
    repintar: pintarReplay,
    avaliar: avaliarReplay,
    registrar: registrarReplay,
    tituloFim: 'Buraco preenchido!'
  });
}

export function telaEcos() {
  listarCena(
    'eco',
    '🔔 O eco',
    subCena('chega e ignora'),
    ECOS,
    abrirEco,
    valor => { ecoSessao = valor; }
  );
}

function abrirEco(id) {
  abrirCenaLista(id, ecoPorId, cena => { ecoSessao = cena; }, pintarEco, telaEcos);
}

export function pintarEco() {
  pintarCenaLista(ecoSessao, {
    rota: 'eco',
    aoLista: telaEcos,
    repintar: pintarEco,
    avaliar: avaliarEco,
    registrar: registrarEco,
    tituloFim: 'Evento único!'
  });
}

export function telaLeques() {
  listarCena(
    'leque',
    '🪭 O leque',
    subCena('acorda e junta'),
    LEQUES,
    abrirLeque,
    valor => { lequeSessao = valor; }
  );
}

function abrirLeque(id) {
  abrirCenaLista(id, lequePorId, cena => { lequeSessao = cena; }, pintarLeque, telaLeques);
}

export function pintarLeque() {
  pintarCenaLista(lequeSessao, {
    rota: 'leque',
    aoLista: telaLeques,
    repintar: pintarLeque,
    avaliar: avaliarLeque,
    registrar: registrarLeque,
    tituloFim: 'Leque no alvo!'
  });
}

export let segredoSessao = null;
export let fantasmaSessao = null;
export let inteiroSessao = null;
export let filtroSessao = null;
export let ordemSessao = null;
export let provaSessao = null;
export let orfaoSessao = null;
export let acenoSessao = null;
export let gastoSessao = null;
export let instavelSessao = null;
export let duplicadoSessao = null;
export let apagaoSessao = null;
export let replaySessao = null;
export let ecoSessao = null;
export let lequeSessao = null;

export function telasDeIntegridade() {
  return {
    segredo: telaSegredos,
    fantasma: telaFantasmas,
    inteiro: telaInteiros,
    filtro: telaFiltros,
    ordem: telaOrdens,
    prova: telaProvas,
    orfao: telaOrfaos,
    aceno: telaAcenos,
    gasto: telaGastos,
    instavel: telaInstaveis,
    duplicado: telaDuplicados,
    apagao: telaApagoes,
    replay: telaReplays,
    eco: telaEcos,
    leque: telaLeques
  };
}

export function rotasDeIntegridade() {
  return {
    segredo: () => (segredoSessao && !segredoSessao.concluido ? pintarSegredo() : telaSegredos()),
    fantasma: () => (fantasmaSessao && !fantasmaSessao.concluido ? pintarFantasma() : telaFantasmas()),
    inteiro: () => (inteiroSessao && !inteiroSessao.concluido ? pintarInteiro() : telaInteiros()),
    filtro: () => (filtroSessao && !filtroSessao.concluido ? pintarFiltro() : telaFiltros()),
    ordem: () => (ordemSessao && !ordemSessao.concluido ? pintarOrdem() : telaOrdens()),
    prova: () => (provaSessao && !provaSessao.concluido ? pintarProva() : telaProvas()),
    orfao: () => (orfaoSessao && !orfaoSessao.concluido ? pintarOrfao() : telaOrfaos()),
    aceno: () => (acenoSessao && !acenoSessao.concluido ? pintarAceno() : telaAcenos()),
    gasto: () => (gastoSessao && !gastoSessao.concluido ? pintarGasto() : telaGastos()),
    instavel: () => (instavelSessao && !instavelSessao.concluido ? pintarInstavel() : telaInstaveis()),
    duplicado: () => (duplicadoSessao && !duplicadoSessao.concluido ? pintarDuplicado() : telaDuplicados()),
    apagao: () => (apagaoSessao && !apagaoSessao.concluido ? pintarApagao() : telaApagoes()),
    replay: () => (replaySessao && !replaySessao.concluido ? pintarReplay() : telaReplays()),
    eco: () => (ecoSessao && !ecoSessao.concluido ? pintarEco() : telaEcos()),
    leque: () => (lequeSessao && !lequeSessao.concluido ? pintarLeque() : telaLeques())
  };
}
