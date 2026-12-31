// Cenas de filas e resiliência, da saga ao cronômetro.

import { registrarSaga, registrarCaixa, registrarApagado, registrarEspera, registrarCursor, registrarFila, registrarDisjuntor, registrarAluguel, registrarPulso, registrarPiscina, registrarBalde, registrarCerca, registrarTremor, registrarPortaria, registrarCola, registrarAnteparo, registrarDescarte, registrarCronometro } from './game.js';
import { SAGAS, sagaPorId, avaliarSaga, CAIXAS, caixaPorId, avaliarCaixa, APAGADOS, apagadoPorId, avaliarApagado } from './saga.js';
import { ESPERAS, esperaPorId, avaliarEspera, CURSORES, cursorPorId, avaliarCursor, FILAS, filaPorId, avaliarFila } from './espera.js';
import { DISJUNTORES, disjuntorPorId, avaliarDisjuntor, ALUGUEIS, aluguelPorId, avaliarAluguel, PULSOS, pulsoPorId, avaliarPulso } from './disjuntor.js';
import { PISCINAS, piscinaPorId, avaliarPiscina, BALDES, baldePorId, avaliarBalde, CERCAS, cercaPorId, avaliarCerca } from './piscina.js';
import { TREMORES, tremorPorId, avaliarTremor, PORTARIAS, portariaPorId, avaliarPortaria, COLAS, colaPorId, avaliarCola } from './tremor.js';
import { ANTEPAROS, anteparoPorId, avaliarAnteparo, DESCARTES, descartePorId, avaliarDescarte, CRONOMETROS, cronometroPorId, avaliarCronometro } from './anteparo.js';
import { subCena, listarCena, abrirCenaLista, pintarCenaLista } from './motor-cenas.js';

export function telaSagas() {
  listarCena(
    'saga',
    '🧵 A saga',
    subCena('para e volta'),
    SAGAS,
    abrirSaga,
    valor => { sagaSessao = valor; }
  );
}

function abrirSaga(id) {
  abrirCenaLista(id, sagaPorId, cena => { sagaSessao = cena; }, pintarSaga, telaSagas);
}

export function pintarSaga() {
  pintarCenaLista(sagaSessao, {
    rota: 'saga',
    aoLista: telaSagas,
    repintar: pintarSaga,
    avaliar: avaliarSaga,
    registrar: registrarSaga,
    tituloFim: 'Saga fechada!'
  });
}

export function telaCaixas() {
  listarCena(
    'caixa',
    '📦 A caixa',
    subCena('espera e solta'),
    CAIXAS,
    abrirCaixa,
    valor => { caixaSessao = valor; }
  );
}

function abrirCaixa(id) {
  abrirCenaLista(id, caixaPorId, cena => { caixaSessao = cena; }, pintarCaixa, telaCaixas);
}

export function pintarCaixa() {
  pintarCenaLista(caixaSessao, {
    rota: 'caixa',
    aoLista: telaCaixas,
    repintar: pintarCaixa,
    avaliar: avaliarCaixa,
    registrar: registrarCaixa,
    tituloFim: 'Caixa vazia!'
  });
}

export function telaApagados() {
  listarCena(
    'apagado',
    '🗑️ O apagado',
    subCena('apaga e some'),
    APAGADOS,
    abrirApagado,
    valor => { apagadoSessao = valor; }
  );
}

function abrirApagado(id) {
  abrirCenaLista(id, apagadoPorId, cena => { apagadoSessao = cena; }, pintarApagado, telaApagados);
}

export function pintarApagado() {
  pintarCenaLista(apagadoSessao, {
    rota: 'apagado',
    aoLista: telaApagados,
    repintar: pintarApagado,
    avaliar: avaliarApagado,
    registrar: registrarApagado,
    tituloFim: 'Linha sumida!'
  });
}

export function telaEsperas() {
  listarCena(
    'espera',
    '⏲️ A espera',
    subCena('para e corta'),
    ESPERAS,
    abrirEspera,
    valor => { esperaSessao = valor; }
  );
}

function abrirEspera(id) {
  abrirCenaLista(id, esperaPorId, cena => { esperaSessao = cena; }, pintarEspera, telaEsperas);
}

export function pintarEspera() {
  pintarCenaLista(esperaSessao, {
    rota: 'espera',
    aoLista: telaEsperas,
    repintar: pintarEspera,
    avaliar: avaliarEspera,
    registrar: registrarEspera,
    tituloFim: 'Espera no alvo!'
  });
}

export function telaCursores() {
  listarCena(
    'cursor',
    '🔖 O cursor',
    subCena('lê e marca'),
    CURSORES,
    abrirCursor,
    valor => { cursorSessao = valor; }
  );
}

function abrirCursor(id) {
  abrirCenaLista(id, cursorPorId, cena => { cursorSessao = cena; }, pintarCursor, telaCursores);
}

export function pintarCursor() {
  pintarCenaLista(cursorSessao, {
    rota: 'cursor',
    aoLista: telaCursores,
    repintar: pintarCursor,
    avaliar: avaliarCursor,
    registrar: registrarCursor,
    tituloFim: 'Lugar firme!'
  });
}

export function telaFilas() {
  listarCena(
    'fila',
    '📥 A fila',
    subCena('enche e esvazia'),
    FILAS,
    abrirFila,
    valor => { filaSessao = valor; }
  );
}

function abrirFila(id) {
  abrirCenaLista(id, filaPorId, cena => { filaSessao = cena; }, pintarFila, telaFilas);
}

export function pintarFila() {
  pintarCenaLista(filaSessao, {
    rota: 'fila',
    aoLista: telaFilas,
    repintar: pintarFila,
    avaliar: avaliarFila,
    registrar: registrarFila,
    tituloFim: 'Fila no alvo!'
  });
}

export function telaDisjuntores() {
  listarCena(
    'disjuntor',
    '🛑 O disjuntor',
    subCena('abre e fecha'),
    DISJUNTORES,
    abrirDisjuntor,
    valor => { disjuntorSessao = valor; }
  );
}

function abrirDisjuntor(id) {
  abrirCenaLista(id, disjuntorPorId, cena => { disjuntorSessao = cena; }, pintarDisjuntor, telaDisjuntores);
}

export function pintarDisjuntor() {
  pintarCenaLista(disjuntorSessao, {
    rota: 'disjuntor',
    aoLista: telaDisjuntores,
    repintar: pintarDisjuntor,
    avaliar: avaliarDisjuntor,
    registrar: registrarDisjuntor,
    tituloFim: 'Disjuntor fechado!'
  });
}

export function telaAlugueis() {
  listarCena(
    'aluguel',
    '🔑 O aluguel',
    subCena('vence e renova'),
    ALUGUEIS,
    abrirAluguel,
    valor => { aluguelSessao = valor; }
  );
}

function abrirAluguel(id) {
  abrirCenaLista(id, aluguelPorId, cena => { aluguelSessao = cena; }, pintarAluguel, telaAlugueis);
}

export function pintarAluguel() {
  pintarCenaLista(aluguelSessao, {
    rota: 'aluguel',
    aoLista: telaAlugueis,
    repintar: pintarAluguel,
    avaliar: avaliarAluguel,
    registrar: registrarAluguel,
    tituloFim: 'Aluguel renovado!'
  });
}

export function telaPulsos() {
  listarCena(
    'pulso',
    '💓 O pulso',
    subCena('perde e retoma'),
    PULSOS,
    abrirPulso,
    valor => { pulsoSessao = valor; }
  );
}

function abrirPulso(id) {
  abrirCenaLista(id, pulsoPorId, cena => { pulsoSessao = cena; }, pintarPulso, telaPulsos);
}

export function pintarPulso() {
  pintarCenaLista(pulsoSessao, {
    rota: 'pulso',
    aoLista: telaPulsos,
    repintar: pintarPulso,
    avaliar: avaliarPulso,
    registrar: registrarPulso,
    tituloFim: 'Pulso no alvo!'
  });
}

export function telaPiscinas() {
  listarCena(
    'piscina',
    '🏊 A piscina',
    subCena('lotou e abre'),
    PISCINAS,
    abrirPiscina,
    valor => { piscinaSessao = valor; }
  );
}

function abrirPiscina(id) {
  abrirCenaLista(id, piscinaPorId, cena => { piscinaSessao = cena; }, pintarPiscina, telaPiscinas);
}

export function pintarPiscina() {
  pintarCenaLista(piscinaSessao, {
    rota: 'piscina',
    aoLista: telaPiscinas,
    repintar: pintarPiscina,
    avaliar: avaliarPiscina,
    registrar: registrarPiscina,
    tituloFim: 'Piscina com vaga!'
  });
}

export function telaBaldes() {
  listarCena(
    'balde',
    '🪣 O balde',
    subCena('gasta e repõe'),
    BALDES,
    abrirBalde,
    valor => { baldeSessao = valor; }
  );
}

function abrirBalde(id) {
  abrirCenaLista(id, baldePorId, cena => { baldeSessao = cena; }, pintarBalde, telaBaldes);
}

export function pintarBalde() {
  pintarCenaLista(baldeSessao, {
    rota: 'balde',
    aoLista: telaBaldes,
    repintar: pintarBalde,
    avaliar: avaliarBalde,
    registrar: registrarBalde,
    tituloFim: 'Balde cheio!'
  });
}

export function telaCercas() {
  listarCena(
    'cerca',
    '🚧 A cerca',
    subCena('invalida e troca'),
    CERCAS,
    abrirCerca,
    valor => { cercaSessao = valor; }
  );
}

function abrirCerca(id) {
  abrirCenaLista(id, cercaPorId, cena => { cercaSessao = cena; }, pintarCerca, telaCercas);
}

export function pintarCerca() {
  pintarCenaLista(cercaSessao, {
    rota: 'cerca',
    aoLista: telaCercas,
    repintar: pintarCerca,
    avaliar: avaliarCerca,
    registrar: registrarCerca,
    tituloFim: 'Cerca no alvo!'
  });
}

export function telaTremores() {
  listarCena(
    'tremor',
    '🫨 O tremor',
    subCena('varia e acerta'),
    TREMORES,
    abrirTremor,
    valor => { tremorSessao = valor; }
  );
}

function abrirTremor(id) {
  abrirCenaLista(id, tremorPorId, cena => { tremorSessao = cena; }, pintarTremor, telaTremores);
}

export function pintarTremor() {
  pintarCenaLista(tremorSessao, {
    rota: 'tremor',
    aoLista: telaTremores,
    repintar: pintarTremor,
    avaliar: avaliarTremor,
    registrar: registrarTremor,
    tituloFim: 'Tremor no alvo!'
  });
}

export function telaPortarias() {
  listarCena(
    'portaria',
    '🧱 A portaria',
    subCena('recusa e abre'),
    PORTARIAS,
    abrirPortaria,
    valor => { portariaSessao = valor; }
  );
}

function abrirPortaria(id) {
  abrirCenaLista(id, portariaPorId, cena => { portariaSessao = cena; }, pintarPortaria, telaPortarias);
}

export function pintarPortaria() {
  pintarCenaLista(portariaSessao, {
    rota: 'portaria',
    aoLista: telaPortarias,
    repintar: pintarPortaria,
    avaliar: avaliarPortaria,
    registrar: registrarPortaria,
    tituloFim: 'Portaria aberta!'
  });
}

export function telaColas() {
  listarCena(
    'cola',
    '🧷 A cola',
    subCena('gruda e segue'),
    COLAS,
    abrirCola,
    valor => { colaSessao = valor; }
  );
}

function abrirCola(id) {
  abrirCenaLista(id, colaPorId, cena => { colaSessao = cena; }, pintarCola, telaColas);
}

export function pintarCola() {
  pintarCenaLista(colaSessao, {
    rota: 'cola',
    aoLista: telaColas,
    repintar: pintarCola,
    avaliar: avaliarCola,
    registrar: registrarCola,
    tituloFim: 'Cola firme!'
  });
}

export function telaAnteparos() {
  listarCena(
    'anteparo',
    '🛟 O anteparo',
    subCena('isola e solta'),
    ANTEPAROS,
    abrirAnteparo,
    valor => { anteparoSessao = valor; }
  );
}

function abrirAnteparo(id) {
  abrirCenaLista(id, anteparoPorId, cena => { anteparoSessao = cena; }, pintarAnteparo, telaAnteparos);
}

export function pintarAnteparo() {
  pintarCenaLista(anteparoSessao, {
    rota: 'anteparo',
    aoLista: telaAnteparos,
    repintar: pintarAnteparo,
    avaliar: avaliarAnteparo,
    registrar: registrarAnteparo,
    tituloFim: 'Anteparo no alvo!'
  });
}

export function telaDescartes() {
  listarCena(
    'descarte',
    '📤 O descarte',
    subCena('cheio e devolve'),
    DESCARTES,
    abrirDescarte,
    valor => { descarteSessao = valor; }
  );
}

function abrirDescarte(id) {
  abrirCenaLista(id, descartePorId, cena => { descarteSessao = cena; }, pintarDescarte, telaDescartes);
}

export function pintarDescarte() {
  pintarCenaLista(descarteSessao, {
    rota: 'descarte',
    aoLista: telaDescartes,
    repintar: pintarDescarte,
    avaliar: avaliarDescarte,
    registrar: registrarDescarte,
    tituloFim: 'Descarte no alvo!'
  });
}

export function telaCronometros() {
  listarCena(
    'cronometro',
    '⏰ O cronômetro',
    subCena('corta e segue'),
    CRONOMETROS,
    abrirCronometro,
    valor => { cronometroSessao = valor; }
  );
}

function abrirCronometro(id) {
  abrirCenaLista(id, cronometroPorId, cena => { cronometroSessao = cena; }, pintarCronometro, telaCronometros);
}

export function pintarCronometro() {
  pintarCenaLista(cronometroSessao, {
    rota: 'cronometro',
    aoLista: telaCronometros,
    repintar: pintarCronometro,
    avaliar: avaliarCronometro,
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

export function telasDeFilas() {
  return {
    saga: telaSagas,
    caixa: telaCaixas,
    apagado: telaApagados,
    espera: telaEsperas,
    cursor: telaCursores,
    fila: telaFilas,
    disjuntor: telaDisjuntores,
    aluguel: telaAlugueis,
    pulso: telaPulsos,
    piscina: telaPiscinas,
    balde: telaBaldes,
    cerca: telaCercas,
    tremor: telaTremores,
    portaria: telaPortarias,
    cola: telaColas,
    anteparo: telaAnteparos,
    descarte: telaDescartes,
    cronometro: telaCronometros
  };
}

export function rotasDeFilas() {
  return {
    saga: () => (sagaSessao && !sagaSessao.concluido ? pintarSaga() : telaSagas()),
    caixa: () => (caixaSessao && !caixaSessao.concluido ? pintarCaixa() : telaCaixas()),
    apagado: () => (apagadoSessao && !apagadoSessao.concluido ? pintarApagado() : telaApagados()),
    espera: () => (esperaSessao && !esperaSessao.concluido ? pintarEspera() : telaEsperas()),
    cursor: () => (cursorSessao && !cursorSessao.concluido ? pintarCursor() : telaCursores()),
    fila: () => (filaSessao && !filaSessao.concluido ? pintarFila() : telaFilas()),
    disjuntor: () => (disjuntorSessao && !disjuntorSessao.concluido ? pintarDisjuntor() : telaDisjuntores()),
    aluguel: () => (aluguelSessao && !aluguelSessao.concluido ? pintarAluguel() : telaAlugueis()),
    pulso: () => (pulsoSessao && !pulsoSessao.concluido ? pintarPulso() : telaPulsos()),
    piscina: () => (piscinaSessao && !piscinaSessao.concluido ? pintarPiscina() : telaPiscinas()),
    balde: () => (baldeSessao && !baldeSessao.concluido ? pintarBalde() : telaBaldes()),
    cerca: () => (cercaSessao && !cercaSessao.concluido ? pintarCerca() : telaCercas()),
    tremor: () => (tremorSessao && !tremorSessao.concluido ? pintarTremor() : telaTremores()),
    portaria: () => (portariaSessao && !portariaSessao.concluido ? pintarPortaria() : telaPortarias()),
    cola: () => (colaSessao && !colaSessao.concluido ? pintarCola() : telaColas()),
    anteparo: () => (anteparoSessao && !anteparoSessao.concluido ? pintarAnteparo() : telaAnteparos()),
    descarte: () => (descarteSessao && !descarteSessao.concluido ? pintarDescarte() : telaDescartes()),
    cronometro: () => (cronometroSessao && !cronometroSessao.concluido ? pintarCronometro() : telaCronometros())
  };
}
