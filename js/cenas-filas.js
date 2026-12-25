// Cenas de filas e resiliência, da saga ao cronômetro.

import { registrarSaga, registrarCaixa, registrarApagado, registrarEspera, registrarCursor, registrarFila, registrarDisjuntor, registrarAluguel, registrarPulso, registrarPiscina, registrarBalde, registrarCerca, registrarTremor, registrarPortaria, registrarCola, registrarAnteparo, registrarDescarte, registrarCronometro } from './game.js';
import { T } from './nucleo.js';
import { subCena, listarCena, abrirCenaLista, pintarCenaLista } from './motor-cenas.js';

export function telaSagas() {
  listarCena(
    'saga',
    '🧵 A saga',
    subCena('para e volta'),
    T.SAGAS,
    abrirSaga,
    valor => { sagaSessao = valor; }
  );
}

function abrirSaga(id) {
  abrirCenaLista(id, T.sagaPorId, cena => { sagaSessao = cena; }, pintarSaga, telaSagas);
}

export function pintarSaga() {
  pintarCenaLista(sagaSessao, {
    rota: 'saga',
    aoLista: telaSagas,
    repintar: pintarSaga,
    avaliar: T.avaliarSaga,
    registrar: registrarSaga,
    tituloFim: 'Saga fechada!'
  });
}

export function telaCaixas() {
  listarCena(
    'caixa',
    '📦 A caixa',
    subCena('espera e solta'),
    T.CAIXAS,
    abrirCaixa,
    valor => { caixaSessao = valor; }
  );
}

function abrirCaixa(id) {
  abrirCenaLista(id, T.caixaPorId, cena => { caixaSessao = cena; }, pintarCaixa, telaCaixas);
}

export function pintarCaixa() {
  pintarCenaLista(caixaSessao, {
    rota: 'caixa',
    aoLista: telaCaixas,
    repintar: pintarCaixa,
    avaliar: T.avaliarCaixa,
    registrar: registrarCaixa,
    tituloFim: 'Caixa vazia!'
  });
}

export function telaApagados() {
  listarCena(
    'apagado',
    '🗑️ O apagado',
    subCena('apaga e some'),
    T.APAGADOS,
    abrirApagado,
    valor => { apagadoSessao = valor; }
  );
}

function abrirApagado(id) {
  abrirCenaLista(id, T.apagadoPorId, cena => { apagadoSessao = cena; }, pintarApagado, telaApagados);
}

export function pintarApagado() {
  pintarCenaLista(apagadoSessao, {
    rota: 'apagado',
    aoLista: telaApagados,
    repintar: pintarApagado,
    avaliar: T.avaliarApagado,
    registrar: registrarApagado,
    tituloFim: 'Linha sumida!'
  });
}

export function telaEsperas() {
  listarCena(
    'espera',
    '⏲️ A espera',
    subCena('para e corta'),
    T.ESPERAS,
    abrirEspera,
    valor => { esperaSessao = valor; }
  );
}

function abrirEspera(id) {
  abrirCenaLista(id, T.esperaPorId, cena => { esperaSessao = cena; }, pintarEspera, telaEsperas);
}

export function pintarEspera() {
  pintarCenaLista(esperaSessao, {
    rota: 'espera',
    aoLista: telaEsperas,
    repintar: pintarEspera,
    avaliar: T.avaliarEspera,
    registrar: registrarEspera,
    tituloFim: 'Espera no alvo!'
  });
}

export function telaCursores() {
  listarCena(
    'cursor',
    '🔖 O cursor',
    subCena('lê e marca'),
    T.CURSORES,
    abrirCursor,
    valor => { cursorSessao = valor; }
  );
}

function abrirCursor(id) {
  abrirCenaLista(id, T.cursorPorId, cena => { cursorSessao = cena; }, pintarCursor, telaCursores);
}

export function pintarCursor() {
  pintarCenaLista(cursorSessao, {
    rota: 'cursor',
    aoLista: telaCursores,
    repintar: pintarCursor,
    avaliar: T.avaliarCursor,
    registrar: registrarCursor,
    tituloFim: 'Lugar firme!'
  });
}

export function telaFilas() {
  listarCena(
    'fila',
    '📥 A fila',
    subCena('enche e esvazia'),
    T.FILAS,
    abrirFila,
    valor => { filaSessao = valor; }
  );
}

function abrirFila(id) {
  abrirCenaLista(id, T.filaPorId, cena => { filaSessao = cena; }, pintarFila, telaFilas);
}

export function pintarFila() {
  pintarCenaLista(filaSessao, {
    rota: 'fila',
    aoLista: telaFilas,
    repintar: pintarFila,
    avaliar: T.avaliarFila,
    registrar: registrarFila,
    tituloFim: 'Fila no alvo!'
  });
}

export function telaDisjuntores() {
  listarCena(
    'disjuntor',
    '🛑 O disjuntor',
    subCena('abre e fecha'),
    T.DISJUNTORES,
    abrirDisjuntor,
    valor => { disjuntorSessao = valor; }
  );
}

function abrirDisjuntor(id) {
  abrirCenaLista(id, T.disjuntorPorId, cena => { disjuntorSessao = cena; }, pintarDisjuntor, telaDisjuntores);
}

export function pintarDisjuntor() {
  pintarCenaLista(disjuntorSessao, {
    rota: 'disjuntor',
    aoLista: telaDisjuntores,
    repintar: pintarDisjuntor,
    avaliar: T.avaliarDisjuntor,
    registrar: registrarDisjuntor,
    tituloFim: 'Disjuntor fechado!'
  });
}

export function telaAlugueis() {
  listarCena(
    'aluguel',
    '🔑 O aluguel',
    subCena('vence e renova'),
    T.ALUGUEIS,
    abrirAluguel,
    valor => { aluguelSessao = valor; }
  );
}

function abrirAluguel(id) {
  abrirCenaLista(id, T.aluguelPorId, cena => { aluguelSessao = cena; }, pintarAluguel, telaAlugueis);
}

export function pintarAluguel() {
  pintarCenaLista(aluguelSessao, {
    rota: 'aluguel',
    aoLista: telaAlugueis,
    repintar: pintarAluguel,
    avaliar: T.avaliarAluguel,
    registrar: registrarAluguel,
    tituloFim: 'Aluguel renovado!'
  });
}

export function telaPulsos() {
  listarCena(
    'pulso',
    '💓 O pulso',
    subCena('perde e retoma'),
    T.PULSOS,
    abrirPulso,
    valor => { pulsoSessao = valor; }
  );
}

function abrirPulso(id) {
  abrirCenaLista(id, T.pulsoPorId, cena => { pulsoSessao = cena; }, pintarPulso, telaPulsos);
}

export function pintarPulso() {
  pintarCenaLista(pulsoSessao, {
    rota: 'pulso',
    aoLista: telaPulsos,
    repintar: pintarPulso,
    avaliar: T.avaliarPulso,
    registrar: registrarPulso,
    tituloFim: 'Pulso no alvo!'
  });
}

export function telaPiscinas() {
  listarCena(
    'piscina',
    '🏊 A piscina',
    subCena('lotou e abre'),
    T.PISCINAS,
    abrirPiscina,
    valor => { piscinaSessao = valor; }
  );
}

function abrirPiscina(id) {
  abrirCenaLista(id, T.piscinaPorId, cena => { piscinaSessao = cena; }, pintarPiscina, telaPiscinas);
}

export function pintarPiscina() {
  pintarCenaLista(piscinaSessao, {
    rota: 'piscina',
    aoLista: telaPiscinas,
    repintar: pintarPiscina,
    avaliar: T.avaliarPiscina,
    registrar: registrarPiscina,
    tituloFim: 'Piscina com vaga!'
  });
}

export function telaBaldes() {
  listarCena(
    'balde',
    '🪣 O balde',
    subCena('gasta e repõe'),
    T.BALDES,
    abrirBalde,
    valor => { baldeSessao = valor; }
  );
}

function abrirBalde(id) {
  abrirCenaLista(id, T.baldePorId, cena => { baldeSessao = cena; }, pintarBalde, telaBaldes);
}

export function pintarBalde() {
  pintarCenaLista(baldeSessao, {
    rota: 'balde',
    aoLista: telaBaldes,
    repintar: pintarBalde,
    avaliar: T.avaliarBalde,
    registrar: registrarBalde,
    tituloFim: 'Balde cheio!'
  });
}

export function telaCercas() {
  listarCena(
    'cerca',
    '🚧 A cerca',
    subCena('invalida e troca'),
    T.CERCAS,
    abrirCerca,
    valor => { cercaSessao = valor; }
  );
}

function abrirCerca(id) {
  abrirCenaLista(id, T.cercaPorId, cena => { cercaSessao = cena; }, pintarCerca, telaCercas);
}

export function pintarCerca() {
  pintarCenaLista(cercaSessao, {
    rota: 'cerca',
    aoLista: telaCercas,
    repintar: pintarCerca,
    avaliar: T.avaliarCerca,
    registrar: registrarCerca,
    tituloFim: 'Cerca no alvo!'
  });
}

export function telaTremores() {
  listarCena(
    'tremor',
    '🫨 O tremor',
    subCena('varia e acerta'),
    T.TREMORES,
    abrirTremor,
    valor => { tremorSessao = valor; }
  );
}

function abrirTremor(id) {
  abrirCenaLista(id, T.tremorPorId, cena => { tremorSessao = cena; }, pintarTremor, telaTremores);
}

export function pintarTremor() {
  pintarCenaLista(tremorSessao, {
    rota: 'tremor',
    aoLista: telaTremores,
    repintar: pintarTremor,
    avaliar: T.avaliarTremor,
    registrar: registrarTremor,
    tituloFim: 'Tremor no alvo!'
  });
}

export function telaPortarias() {
  listarCena(
    'portaria',
    '🧱 A portaria',
    subCena('recusa e abre'),
    T.PORTARIAS,
    abrirPortaria,
    valor => { portariaSessao = valor; }
  );
}

function abrirPortaria(id) {
  abrirCenaLista(id, T.portariaPorId, cena => { portariaSessao = cena; }, pintarPortaria, telaPortarias);
}

export function pintarPortaria() {
  pintarCenaLista(portariaSessao, {
    rota: 'portaria',
    aoLista: telaPortarias,
    repintar: pintarPortaria,
    avaliar: T.avaliarPortaria,
    registrar: registrarPortaria,
    tituloFim: 'Portaria aberta!'
  });
}

export function telaColas() {
  listarCena(
    'cola',
    '🧷 A cola',
    subCena('gruda e segue'),
    T.COLAS,
    abrirCola,
    valor => { colaSessao = valor; }
  );
}

function abrirCola(id) {
  abrirCenaLista(id, T.colaPorId, cena => { colaSessao = cena; }, pintarCola, telaColas);
}

export function pintarCola() {
  pintarCenaLista(colaSessao, {
    rota: 'cola',
    aoLista: telaColas,
    repintar: pintarCola,
    avaliar: T.avaliarCola,
    registrar: registrarCola,
    tituloFim: 'Cola firme!'
  });
}

export function telaAnteparos() {
  listarCena(
    'anteparo',
    '🛟 O anteparo',
    subCena('isola e solta'),
    T.ANTEPAROS,
    abrirAnteparo,
    valor => { anteparoSessao = valor; }
  );
}

function abrirAnteparo(id) {
  abrirCenaLista(id, T.anteparoPorId, cena => { anteparoSessao = cena; }, pintarAnteparo, telaAnteparos);
}

export function pintarAnteparo() {
  pintarCenaLista(anteparoSessao, {
    rota: 'anteparo',
    aoLista: telaAnteparos,
    repintar: pintarAnteparo,
    avaliar: T.avaliarAnteparo,
    registrar: registrarAnteparo,
    tituloFim: 'Anteparo no alvo!'
  });
}

export function telaDescartes() {
  listarCena(
    'descarte',
    '📤 O descarte',
    subCena('cheio e devolve'),
    T.DESCARTES,
    abrirDescarte,
    valor => { descarteSessao = valor; }
  );
}

function abrirDescarte(id) {
  abrirCenaLista(id, T.descartePorId, cena => { descarteSessao = cena; }, pintarDescarte, telaDescartes);
}

export function pintarDescarte() {
  pintarCenaLista(descarteSessao, {
    rota: 'descarte',
    aoLista: telaDescartes,
    repintar: pintarDescarte,
    avaliar: T.avaliarDescarte,
    registrar: registrarDescarte,
    tituloFim: 'Descarte no alvo!'
  });
}

export function telaCronometros() {
  listarCena(
    'cronometro',
    '⏰ O cronômetro',
    subCena('corta e segue'),
    T.CRONOMETROS,
    abrirCronometro,
    valor => { cronometroSessao = valor; }
  );
}

function abrirCronometro(id) {
  abrirCenaLista(id, T.cronometroPorId, cena => { cronometroSessao = cena; }, pintarCronometro, telaCronometros);
}

export function pintarCronometro() {
  pintarCenaLista(cronometroSessao, {
    rota: 'cronometro',
    aoLista: telaCronometros,
    repintar: pintarCronometro,
    avaliar: T.avaliarCronometro,
    registrar: registrarCronometro,
    tituloFim: 'Cronômetro no alvo!'
  });
}

export let sagaSessao = null;
export let caixaSessao = null;
export let apagadoSessao = null;
export let esperaSessao = null;
export let cursorSessao = null;
export let filaSessao = null;
export let disjuntorSessao = null;
export let aluguelSessao = null;
export let pulsoSessao = null;
export let piscinaSessao = null;
export let baldeSessao = null;
export let cercaSessao = null;
export let tremorSessao = null;
export let portariaSessao = null;
export let colaSessao = null;
export let anteparoSessao = null;
export let descarteSessao = null;
export let cronometroSessao = null;
