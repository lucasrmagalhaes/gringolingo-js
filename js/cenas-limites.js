// Cenas de limites, rede e desempenho, da cota ao percentil.

import { registrarCota, registrarCiclo, registrarZumbi, registrarCisao, registrarRajada, registrarBrasa, registrarDatagrama, registrarPasse, registrarCarimbo, registrarPilha, registrarCano, registrarGiro, registrarCompacta, registrarDiario, registrarVagao, registrarCorrida, registrarIndice, registrarPercentil } from './game.js';
import { T } from './nucleo.js';
import { subCena, listarCena, abrirCenaLista, pintarCenaLista } from './motor-cenas.js';

export function telaCotas() {
  listarCena(
    'cota',
    '📏 A cota',
    subCena('fecha e abre'),
    T.COTAS,
    abrirCota,
    valor => { cotaSessao = valor; }
  );
}

function abrirCota(id) {
  abrirCenaLista(id, T.cotaPorId, cena => { cotaSessao = cena; }, pintarCota, telaCotas);
}

export function pintarCota() {
  pintarCenaLista(cotaSessao, {
    rota: 'cota',
    aoLista: telaCotas,
    repintar: pintarCota,
    avaliar: T.avaliarCota,
    registrar: registrarCota,
    tituloFim: 'Cota aberta!'
  });
}

export function telaCiclos() {
  listarCena(
    'ciclo',
    '🔁 O ciclo',
    subCena('cai e fica'),
    T.CICLOS,
    abrirCiclo,
    valor => { cicloSessao = valor; }
  );
}

function abrirCiclo(id) {
  abrirCenaLista(id, T.cicloPorId, cena => { cicloSessao = cena; }, pintarCiclo, telaCiclos);
}

export function pintarCiclo() {
  pintarCenaLista(cicloSessao, {
    rota: 'ciclo',
    aoLista: telaCiclos,
    repintar: pintarCiclo,
    avaliar: T.avaliarCiclo,
    registrar: registrarCiclo,
    tituloFim: 'Ciclo firme!'
  });
}

export function telaZumbis() {
  listarCena(
    'zumbi',
    '🧟 O zumbi',
    subCena('termina e espera'),
    T.ZUMBIS,
    abrirZumbi,
    valor => { zumbiSessao = valor; }
  );
}

function abrirZumbi(id) {
  abrirCenaLista(id, T.zumbiPorId, cena => { zumbiSessao = cena; }, pintarZumbi, telaZumbis);
}

export function pintarZumbi() {
  pintarCenaLista(zumbiSessao, {
    rota: 'zumbi',
    aoLista: telaZumbis,
    repintar: pintarZumbi,
    avaliar: T.avaliarZumbi,
    registrar: registrarZumbi,
    tituloFim: 'Zumbi saiu!'
  });
}

export function telaCisoes() {
  listarCena(
    'cisao',
    '🪞 A cisão',
    subCena('divide e junta'),
    T.CISOES,
    abrirCisao,
    valor => { cisaoSessao = valor; }
  );
}

function abrirCisao(id) {
  abrirCenaLista(id, T.cisaoPorId, cena => { cisaoSessao = cena; }, pintarCisao, telaCisoes);
}

export function pintarCisao() {
  pintarCenaLista(cisaoSessao, {
    rota: 'cisao',
    aoLista: telaCisoes,
    repintar: pintarCisao,
    avaliar: T.avaliarCisao,
    registrar: registrarCisao,
    tituloFim: 'Cisão resolvida!'
  });
}

export function telaRajadas() {
  listarCena(
    'rajada',
    '🌊 A rajada',
    subCena('tenta e acalma'),
    T.RAJADAS,
    abrirRajada,
    valor => { rajadaSessao = valor; }
  );
}

function abrirRajada(id) {
  abrirCenaLista(id, T.rajadaPorId, cena => { rajadaSessao = cena; }, pintarRajada, telaRajadas);
}

export function pintarRajada() {
  pintarCenaLista(rajadaSessao, {
    rota: 'rajada',
    aoLista: telaRajadas,
    repintar: pintarRajada,
    avaliar: T.avaliarRajada,
    registrar: registrarRajada,
    tituloFim: 'Rajada calma!'
  });
}

export function telaBrasas() {
  listarCena(
    'brasa',
    '🔥 A brasa',
    subCena('concentra e espalha'),
    T.BRASAS,
    abrirBrasa,
    valor => { brasaSessao = valor; }
  );
}

function abrirBrasa(id) {
  abrirCenaLista(id, T.brasaPorId, cena => { brasaSessao = cena; }, pintarBrasa, telaBrasas);
}

export function pintarBrasa() {
  pintarCenaLista(brasaSessao, {
    rota: 'brasa',
    aoLista: telaBrasas,
    repintar: pintarBrasa,
    avaliar: T.avaliarBrasa,
    registrar: registrarBrasa,
    tituloFim: 'Chave espalhada!'
  });
}

export function telaDatagramas() {
  listarCena(
    'datagrama',
    '📨 O datagrama',
    subCena('perde e chega'),
    T.DATAGRAMAS,
    abrirDatagrama,
    valor => { datagramaSessao = valor; }
  );
}

function abrirDatagrama(id) {
  abrirCenaLista(id, T.datagramaPorId, cena => { datagramaSessao = cena; }, pintarDatagrama, telaDatagramas);
}

export function pintarDatagrama() {
  pintarCenaLista(datagramaSessao, {
    rota: 'datagrama',
    aoLista: telaDatagramas,
    repintar: pintarDatagrama,
    avaliar: T.avaliarDatagrama,
    registrar: registrarDatagrama,
    tituloFim: 'Datagrama no destino!'
  });
}

export function telaPasses() {
  listarCena(
    'passe',
    '🎫 O passe',
    subCena('vence e renova'),
    T.PASSES,
    abrirPasse,
    valor => { passeSessao = valor; }
  );
}

function abrirPasse(id) {
  abrirCenaLista(id, T.passePorId, cena => { passeSessao = cena; }, pintarPasse, telaPasses);
}

export function pintarPasse() {
  pintarCenaLista(passeSessao, {
    rota: 'passe',
    aoLista: telaPasses,
    repintar: pintarPasse,
    avaliar: T.avaliarPasse,
    registrar: registrarPasse,
    tituloFim: 'Passe novo!'
  });
}

export function telaCarimbos() {
  listarCena(
    'carimbo',
    '🖊️ O carimbo',
    subCena('muda e grava'),
    T.CARIMBOS,
    abrirCarimbo,
    valor => { carimboSessao = valor; }
  );
}

function abrirCarimbo(id) {
  abrirCenaLista(id, T.carimboPorId, cena => { carimboSessao = cena; }, pintarCarimbo, telaCarimbos);
}

export function pintarCarimbo() {
  pintarCenaLista(carimboSessao, {
    rota: 'carimbo',
    aoLista: telaCarimbos,
    repintar: pintarCarimbo,
    avaliar: T.avaliarCarimbo,
    registrar: registrarCarimbo,
    tituloFim: 'Carimbo novo!'
  });
}

export function telaPilhas() {
  listarCena(
    'pilha',
    '📚 A pilha',
    subCena('sobe e corta'),
    T.PILHAS,
    abrirPilha,
    valor => { pilhaSessao = valor; }
  );
}

function abrirPilha(id) {
  abrirCenaLista(id, T.pilhaPorId, cena => { pilhaSessao = cena; }, pintarPilha, telaPilhas);
}

export function pintarPilha() {
  pintarCenaLista(pilhaSessao, {
    rota: 'pilha',
    aoLista: telaPilhas,
    repintar: pintarPilha,
    avaliar: T.avaliarPilha,
    registrar: registrarPilha,
    tituloFim: 'Pilha quieta!'
  });
}

export function telaCanos() {
  listarCena(
    'cano',
    '🔧 O cano',
    subCena('fecha e abre'),
    T.CANOS,
    abrirCano,
    valor => { canoSessao = valor; }
  );
}

function abrirCano(id) {
  abrirCenaLista(id, T.canoPorId, cena => { canoSessao = cena; }, pintarCano, telaCanos);
}

export function pintarCano() {
  pintarCenaLista(canoSessao, {
    rota: 'cano',
    aoLista: telaCanos,
    repintar: pintarCano,
    avaliar: T.avaliarCano,
    registrar: registrarCano,
    tituloFim: 'Cano livre!'
  });
}

export function telaGiros() {
  listarCena(
    'giro',
    '🌀 O giro',
    subCena('gira e para'),
    T.GIROS,
    abrirGiro,
    valor => { giroSessao = valor; }
  );
}

function abrirGiro(id) {
  abrirCenaLista(id, T.giroPorId, cena => { giroSessao = cena; }, pintarGiro, telaGiros);
}

export function pintarGiro() {
  pintarCenaLista(giroSessao, {
    rota: 'giro',
    aoLista: telaGiros,
    repintar: pintarGiro,
    avaliar: T.avaliarGiro,
    registrar: registrarGiro,
    tituloFim: 'Giro parado!'
  });
}

export function telaCompactas() {
  listarCena(
    'compacta',
    '🗜️ A compactação',
    subCena('reescreve e solta'),
    T.COMPACTAS,
    abrirCompacta,
    valor => { compactaSessao = valor; }
  );
}

function abrirCompacta(id) {
  abrirCenaLista(id, T.compactaPorId, cena => { compactaSessao = cena; }, pintarCompacta, telaCompactas);
}

export function pintarCompacta() {
  pintarCenaLista(compactaSessao, {
    rota: 'compacta',
    aoLista: telaCompactas,
    repintar: pintarCompacta,
    avaliar: T.avaliarCompacta,
    registrar: registrarCompacta,
    tituloFim: 'Compactação quieta!'
  });
}

export function telaDiarios() {
  listarCena(
    'diario',
    '✒️ O diário',
    subCena('ocupa e segue'),
    T.DIARIOS,
    abrirDiario,
    valor => { diarioSessao = valor; }
  );
}

function abrirDiario(id) {
  abrirCenaLista(id, T.diarioPorId, cena => { diarioSessao = cena; }, pintarDiario, telaDiarios);
}

export function pintarDiario() {
  pintarCenaLista(diarioSessao, {
    rota: 'diario',
    aoLista: telaDiarios,
    repintar: pintarDiario,
    avaliar: T.avaliarDiario,
    registrar: registrarDiario,
    tituloFim: 'Diário livre!'
  });
}

export function telaVagoes() {
  listarCena(
    'vagao',
    '🚃 O vagão',
    subCena('atrasa e alcança'),
    T.VAGOES,
    abrirVagao,
    valor => { vagaoSessao = valor; }
  );
}

function abrirVagao(id) {
  abrirCenaLista(id, T.vagaoPorId, cena => { vagaoSessao = cena; }, pintarVagao, telaVagoes);
}

export function pintarVagao() {
  pintarCenaLista(vagaoSessao, {
    rota: 'vagao',
    aoLista: telaVagoes,
    repintar: pintarVagao,
    avaliar: T.avaliarVagao,
    registrar: registrarVagao,
    tituloFim: 'Leitor junto!'
  });
}

export function telaCorridas() {
  listarCena(
    'corrida',
    '🏎️ A corrida',
    subCena('disputa e separa'),
    T.CORRIDAS,
    abrirCorrida,
    valor => { corridaSessao = valor; }
  );
}

function abrirCorrida(id) {
  abrirCenaLista(id, T.corridaPorId, cena => { corridaSessao = cena; }, pintarCorrida, telaCorridas);
}

export function pintarCorrida() {
  pintarCenaLista(corridaSessao, {
    rota: 'corrida',
    aoLista: telaCorridas,
    repintar: pintarCorrida,
    avaliar: T.avaliarCorrida,
    registrar: registrarCorrida,
    tituloFim: 'Corrida quieta!'
  });
}

export function telaIndices() {
  listarCena(
    'indice',
    '📇 O índice',
    subCena('varre e cria'),
    T.INDICES,
    abrirIndice,
    valor => { indiceSessao = valor; }
  );
}

function abrirIndice(id) {
  abrirCenaLista(id, T.indicePorId, cena => { indiceSessao = cena; }, pintarIndice, telaIndices);
}

export function pintarIndice() {
  pintarCenaLista(indiceSessao, {
    rota: 'indice',
    aoLista: telaIndices,
    repintar: pintarIndice,
    avaliar: T.avaliarIndice,
    registrar: registrarIndice,
    tituloFim: 'Índice pronto!'
  });
}

export function telaPercentis() {
  listarCena(
    'percentil',
    '📐 O percentil',
    subCena('mede e limita'),
    T.PERCENTIS,
    abrirPercentil,
    valor => { percentilSessao = valor; }
  );
}

function abrirPercentil(id) {
  abrirCenaLista(id, T.percentilPorId, cena => { percentilSessao = cena; }, pintarPercentil, telaPercentis);
}

export function pintarPercentil() {
  pintarCenaLista(percentilSessao, {
    rota: 'percentil',
    aoLista: telaPercentis,
    repintar: pintarPercentil,
    avaliar: T.avaliarPercentil,
    registrar: registrarPercentil,
    tituloFim: 'Percentil no alvo!'
  });
}

export let cotaSessao = null;
export let cicloSessao = null;
export let zumbiSessao = null;
export let cisaoSessao = null;
export let rajadaSessao = null;
export let brasaSessao = null;
export let datagramaSessao = null;
export let passeSessao = null;
export let carimboSessao = null;
export let pilhaSessao = null;
export let canoSessao = null;
export let giroSessao = null;
export let compactaSessao = null;
export let diarioSessao = null;
export let vagaoSessao = null;
export let corridaSessao = null;
export let indiceSessao = null;
export let percentilSessao = null;
