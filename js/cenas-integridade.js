// Cenas de segredos e integridade dos dados, do segredo ao leque.

import { registrarSegredo, registrarFantasma, registrarInteiro, registrarFiltro, registrarOrdem, registrarProva, registrarOrfao, registrarAceno, registrarGasto, registrarInstavel, registrarDuplicado, registrarApagao, registrarReplay, registrarEco, registrarLeque } from './game.js';
import { T } from './nucleo.js';
import { subCena, listarCena, abrirCenaLista, pintarCenaLista } from './motor-cenas.js';

export function telaSegredos() {
  listarCena(
    'segredo',
    '🕵️ O segredo',
    subCena('vaza e apaga'),
    T.SEGREDOS,
    abrirSegredo,
    valor => { segredoSessao = valor; }
  );
}

function abrirSegredo(id) {
  abrirCenaLista(id, T.segredoPorId, cena => { segredoSessao = cena; }, pintarSegredo, telaSegredos);
}

export function pintarSegredo() {
  pintarCenaLista(segredoSessao, {
    rota: 'segredo',
    aoLista: telaSegredos,
    repintar: pintarSegredo,
    avaliar: T.avaliarSegredo,
    registrar: registrarSegredo,
    tituloFim: 'Segredo quieto!'
  });
}

export function telaFantasmas() {
  listarCena(
    'fantasma',
    '👻 O fantasma',
    subCena('lê e isola'),
    T.FANTASMAS,
    abrirFantasma,
    valor => { fantasmaSessao = valor; }
  );
}

function abrirFantasma(id) {
  abrirCenaLista(id, T.fantasmaPorId, cena => { fantasmaSessao = cena; }, pintarFantasma, telaFantasmas);
}

export function pintarFantasma() {
  pintarCenaLista(fantasmaSessao, {
    rota: 'fantasma',
    aoLista: telaFantasmas,
    repintar: pintarFantasma,
    avaliar: T.avaliarFantasma,
    registrar: registrarFantasma,
    tituloFim: 'Leitura estável!'
  });
}

export function telaInteiros() {
  listarCena(
    'inteiro',
    '🔣 O inteiro',
    subCena('estoura e limita'),
    T.INTEIROS,
    abrirInteiro,
    valor => { inteiroSessao = valor; }
  );
}

function abrirInteiro(id) {
  abrirCenaLista(id, T.inteiroPorId, cena => { inteiroSessao = cena; }, pintarInteiro, telaInteiros);
}

export function pintarInteiro() {
  pintarCenaLista(inteiroSessao, {
    rota: 'inteiro',
    aoLista: telaInteiros,
    repintar: pintarInteiro,
    avaliar: T.avaliarInteiro,
    registrar: registrarInteiro,
    tituloFim: 'Contador firme!'
  });
}

export function telaFiltros() {
  listarCena(
    'filtro',
    '🧲 O filtro',
    subCena('avisa e confere'),
    T.FILTROS,
    abrirFiltro,
    valor => { filtroSessao = valor; }
  );
}

function abrirFiltro(id) {
  abrirCenaLista(id, T.filtroPorId, cena => { filtroSessao = cena; }, pintarFiltro, telaFiltros);
}

export function pintarFiltro() {
  pintarCenaLista(filtroSessao, {
    rota: 'filtro',
    aoLista: telaFiltros,
    repintar: pintarFiltro,
    avaliar: T.avaliarFiltro,
    registrar: registrarFiltro,
    tituloFim: 'Filtro honesto!'
  });
}

export function telaOrdens() {
  listarCena(
    'ordem',
    '🔀 A ordem',
    subCena('chega e ordena'),
    T.ORDENS,
    abrirOrdem,
    valor => { ordemSessao = valor; }
  );
}

function abrirOrdem(id) {
  abrirCenaLista(id, T.ordemPorId, cena => { ordemSessao = cena; }, pintarOrdem, telaOrdens);
}

export function pintarOrdem() {
  pintarCenaLista(ordemSessao, {
    rota: 'ordem',
    aoLista: telaOrdens,
    repintar: pintarOrdem,
    avaliar: T.avaliarOrdem,
    registrar: registrarOrdem,
    tituloFim: 'Ordem certa!'
  });
}

export function telaProvas() {
  listarCena(
    'prova',
    '🧬 A prova',
    subCena('mede e recusa'),
    T.PROVAS,
    abrirProva,
    valor => { provaSessao = valor; }
  );
}

function abrirProva(id) {
  abrirCenaLista(id, T.provaPorId, cena => { provaSessao = cena; }, pintarProva, telaProvas);
}

export function pintarProva() {
  pintarCenaLista(provaSessao, {
    rota: 'prova',
    aoLista: telaProvas,
    repintar: pintarProva,
    avaliar: T.avaliarProva,
    registrar: registrarProva,
    tituloFim: 'Prova bateu!'
  });
}

export function telaOrfaos() {
  listarCena(
    'orfao',
    '🪆 O órfão',
    subCena('aponta e liga'),
    T.ORFAOS,
    abrirOrfao,
    valor => { orfaoSessao = valor; }
  );
}

function abrirOrfao(id) {
  abrirCenaLista(id, T.orfaoPorId, cena => { orfaoSessao = cena; }, pintarOrfao, telaOrfaos);
}

export function pintarOrfao() {
  pintarCenaLista(orfaoSessao, {
    rota: 'orfao',
    aoLista: telaOrfaos,
    repintar: pintarOrfao,
    avaliar: T.avaliarOrfao,
    registrar: registrarOrfao,
    tituloFim: 'Pai presente!'
  });
}

export function telaAcenos() {
  listarCena(
    'aceno',
    '🫡 O aceno',
    subCena('espera e confirma'),
    T.ACENOS,
    abrirAceno,
    valor => { acenoSessao = valor; }
  );
}

function abrirAceno(id) {
  abrirCenaLista(id, T.acenoPorId, cena => { acenoSessao = cena; }, pintarAceno, telaAcenos);
}

export function pintarAceno() {
  pintarCenaLista(acenoSessao, {
    rota: 'aceno',
    aoLista: telaAcenos,
    repintar: pintarAceno,
    avaliar: T.avaliarAceno,
    registrar: registrarAceno,
    tituloFim: 'Aceno completo!'
  });
}

export function telaGastos() {
  listarCena(
    'gasto',
    '🪙 O gasto',
    subCena('gasta e corta'),
    T.GASTOS,
    abrirGasto,
    valor => { gastoSessao = valor; }
  );
}

function abrirGasto(id) {
  abrirCenaLista(id, T.gastoPorId, cena => { gastoSessao = cena; }, pintarGasto, telaGastos);
}

export function pintarGasto() {
  pintarCenaLista(gastoSessao, {
    rota: 'gasto',
    aoLista: telaGastos,
    repintar: pintarGasto,
    avaliar: T.avaliarGasto,
    registrar: registrarGasto,
    tituloFim: 'Gasto no alvo!'
  });
}

export function telaInstaveis() {
  listarCena(
    'instavel',
    '🎲 O instável',
    subCena('falha e passa'),
    T.INSTAVEIS,
    abrirInstavel,
    valor => { instavelSessao = valor; }
  );
}

function abrirInstavel(id) {
  abrirCenaLista(id, T.instavelPorId, cena => { instavelSessao = cena; }, pintarInstavel, telaInstaveis);
}

export function pintarInstavel() {
  pintarCenaLista(instavelSessao, {
    rota: 'instavel',
    aoLista: telaInstaveis,
    repintar: pintarInstavel,
    avaliar: T.avaliarInstavel,
    registrar: registrarInstavel,
    tituloFim: 'Teste firme!'
  });
}

export function telaDuplicados() {
  listarCena(
    'duplicado',
    '📧 O duplicado',
    subCena('grava e recusa'),
    T.DUPLICADOS,
    abrirDuplicado,
    valor => { duplicadoSessao = valor; }
  );
}

function abrirDuplicado(id) {
  abrirCenaLista(id, T.duplicadoPorId, cena => { duplicadoSessao = cena; }, pintarDuplicado, telaDuplicados);
}

export function pintarDuplicado() {
  pintarCenaLista(duplicadoSessao, {
    rota: 'duplicado',
    aoLista: telaDuplicados,
    repintar: pintarDuplicado,
    avaliar: T.avaliarDuplicado,
    registrar: registrarDuplicado,
    tituloFim: 'E-mail único!'
  });
}

export function telaApagoes() {
  listarCena(
    'apagao',
    '🔌 O apagão',
    subCena('desliga e mede'),
    T.APAGOES,
    abrirApagao,
    valor => { apagaoSessao = valor; }
  );
}

function abrirApagao(id) {
  abrirCenaLista(id, T.apagaoPorId, cena => { apagaoSessao = cena; }, pintarApagao, telaApagoes);
}

export function pintarApagao() {
  pintarCenaLista(apagaoSessao, {
    rota: 'apagao',
    aoLista: telaApagoes,
    repintar: pintarApagao,
    avaliar: T.avaliarApagao,
    registrar: registrarApagao,
    tituloFim: 'Queda medida!'
  });
}

export function telaReplays() {
  listarCena(
    'replay',
    '⏪ O replay',
    subCena('corre e preenche'),
    T.REPLAYS,
    abrirReplay,
    valor => { replaySessao = valor; }
  );
}

function abrirReplay(id) {
  abrirCenaLista(id, T.replayPorId, cena => { replaySessao = cena; }, pintarReplay, telaReplays);
}

export function pintarReplay() {
  pintarCenaLista(replaySessao, {
    rota: 'replay',
    aoLista: telaReplays,
    repintar: pintarReplay,
    avaliar: T.avaliarReplay,
    registrar: registrarReplay,
    tituloFim: 'Buraco preenchido!'
  });
}

export function telaEcos() {
  listarCena(
    'eco',
    '🔔 O eco',
    subCena('chega e ignora'),
    T.ECOS,
    abrirEco,
    valor => { ecoSessao = valor; }
  );
}

function abrirEco(id) {
  abrirCenaLista(id, T.ecoPorId, cena => { ecoSessao = cena; }, pintarEco, telaEcos);
}

export function pintarEco() {
  pintarCenaLista(ecoSessao, {
    rota: 'eco',
    aoLista: telaEcos,
    repintar: pintarEco,
    avaliar: T.avaliarEco,
    registrar: registrarEco,
    tituloFim: 'Evento único!'
  });
}

export function telaLeques() {
  listarCena(
    'leque',
    '🪭 O leque',
    subCena('acorda e junta'),
    T.LEQUES,
    abrirLeque,
    valor => { lequeSessao = valor; }
  );
}

function abrirLeque(id) {
  abrirCenaLista(id, T.lequePorId, cena => { lequeSessao = cena; }, pintarLeque, telaLeques);
}

export function pintarLeque() {
  pintarCenaLista(lequeSessao, {
    rota: 'leque',
    aoLista: telaLeques,
    repintar: pintarLeque,
    avaliar: T.avaliarLeque,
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
