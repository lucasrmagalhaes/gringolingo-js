// Cenas de limites, rede e desempenho, da cota ao percentil.

import { registrarCota, registrarCiclo, registrarZumbi, registrarCisao, registrarRajada, registrarBrasa, registrarDatagrama, registrarPasse, registrarCarimbo, registrarPilha, registrarCano, registrarGiro, registrarCompacta, registrarDiario, registrarVagao, registrarCorrida, registrarIndice, registrarPercentil } from './game.js';
import { COTAS, cotaPorId, avaliarCota, CICLOS, cicloPorId, avaliarCiclo, ZUMBIS, zumbiPorId, avaliarZumbi } from './cota.js';
import { CISOES, cisaoPorId, avaliarCisao, RAJADAS, rajadaPorId, avaliarRajada, BRASAS, brasaPorId, avaliarBrasa } from './cisao.js';
import { DATAGRAMAS, datagramaPorId, avaliarDatagrama, PASSES, passePorId, avaliarPasse, CARIMBOS, carimboPorId, avaliarCarimbo } from './datagrama.js';
import { PILHAS, pilhaPorId, avaliarPilha, CANOS, canoPorId, avaliarCano, GIROS, giroPorId, avaliarGiro } from './pilha.js';
import { COMPACTAS, compactaPorId, avaliarCompacta, DIARIOS, diarioPorId, avaliarDiario, VAGOES, vagaoPorId, avaliarVagao } from './compacta.js';
import { CORRIDAS, corridaPorId, avaliarCorrida, INDICES, indicePorId, avaliarIndice, PERCENTIS, percentilPorId, avaliarPercentil } from './corrida.js';
import { subCena, listarCena, abrirCenaLista, pintarCenaLista } from './motor-cenas.js';

export function telaCotas() {
  listarCena(
    'cota',
    '📏 A cota',
    subCena('fecha e abre'),
    COTAS,
    abrirCota,
    valor => { cotaSessao = valor; }
  );
}

function abrirCota(id) {
  abrirCenaLista(id, cotaPorId, cena => { cotaSessao = cena; }, pintarCota, telaCotas);
}

export function pintarCota() {
  pintarCenaLista(cotaSessao, {
    rota: 'cota',
    aoLista: telaCotas,
    repintar: pintarCota,
    avaliar: avaliarCota,
    registrar: registrarCota,
    tituloFim: 'Cota aberta!'
  });
}

export function telaCiclos() {
  listarCena(
    'ciclo',
    '🔁 O ciclo',
    subCena('cai e fica'),
    CICLOS,
    abrirCiclo,
    valor => { cicloSessao = valor; }
  );
}

function abrirCiclo(id) {
  abrirCenaLista(id, cicloPorId, cena => { cicloSessao = cena; }, pintarCiclo, telaCiclos);
}

export function pintarCiclo() {
  pintarCenaLista(cicloSessao, {
    rota: 'ciclo',
    aoLista: telaCiclos,
    repintar: pintarCiclo,
    avaliar: avaliarCiclo,
    registrar: registrarCiclo,
    tituloFim: 'Ciclo firme!'
  });
}

export function telaZumbis() {
  listarCena(
    'zumbi',
    '🧟 O zumbi',
    subCena('termina e espera'),
    ZUMBIS,
    abrirZumbi,
    valor => { zumbiSessao = valor; }
  );
}

function abrirZumbi(id) {
  abrirCenaLista(id, zumbiPorId, cena => { zumbiSessao = cena; }, pintarZumbi, telaZumbis);
}

export function pintarZumbi() {
  pintarCenaLista(zumbiSessao, {
    rota: 'zumbi',
    aoLista: telaZumbis,
    repintar: pintarZumbi,
    avaliar: avaliarZumbi,
    registrar: registrarZumbi,
    tituloFim: 'Zumbi saiu!'
  });
}

export function telaCisoes() {
  listarCena(
    'cisao',
    '🪞 A cisão',
    subCena('divide e junta'),
    CISOES,
    abrirCisao,
    valor => { cisaoSessao = valor; }
  );
}

function abrirCisao(id) {
  abrirCenaLista(id, cisaoPorId, cena => { cisaoSessao = cena; }, pintarCisao, telaCisoes);
}

export function pintarCisao() {
  pintarCenaLista(cisaoSessao, {
    rota: 'cisao',
    aoLista: telaCisoes,
    repintar: pintarCisao,
    avaliar: avaliarCisao,
    registrar: registrarCisao,
    tituloFim: 'Cisão resolvida!'
  });
}

export function telaRajadas() {
  listarCena(
    'rajada',
    '🌊 A rajada',
    subCena('tenta e acalma'),
    RAJADAS,
    abrirRajada,
    valor => { rajadaSessao = valor; }
  );
}

function abrirRajada(id) {
  abrirCenaLista(id, rajadaPorId, cena => { rajadaSessao = cena; }, pintarRajada, telaRajadas);
}

export function pintarRajada() {
  pintarCenaLista(rajadaSessao, {
    rota: 'rajada',
    aoLista: telaRajadas,
    repintar: pintarRajada,
    avaliar: avaliarRajada,
    registrar: registrarRajada,
    tituloFim: 'Rajada calma!'
  });
}

export function telaBrasas() {
  listarCena(
    'brasa',
    '🔥 A brasa',
    subCena('concentra e espalha'),
    BRASAS,
    abrirBrasa,
    valor => { brasaSessao = valor; }
  );
}

function abrirBrasa(id) {
  abrirCenaLista(id, brasaPorId, cena => { brasaSessao = cena; }, pintarBrasa, telaBrasas);
}

export function pintarBrasa() {
  pintarCenaLista(brasaSessao, {
    rota: 'brasa',
    aoLista: telaBrasas,
    repintar: pintarBrasa,
    avaliar: avaliarBrasa,
    registrar: registrarBrasa,
    tituloFim: 'Chave espalhada!'
  });
}

export function telaDatagramas() {
  listarCena(
    'datagrama',
    '📨 O datagrama',
    subCena('perde e chega'),
    DATAGRAMAS,
    abrirDatagrama,
    valor => { datagramaSessao = valor; }
  );
}

function abrirDatagrama(id) {
  abrirCenaLista(id, datagramaPorId, cena => { datagramaSessao = cena; }, pintarDatagrama, telaDatagramas);
}

export function pintarDatagrama() {
  pintarCenaLista(datagramaSessao, {
    rota: 'datagrama',
    aoLista: telaDatagramas,
    repintar: pintarDatagrama,
    avaliar: avaliarDatagrama,
    registrar: registrarDatagrama,
    tituloFim: 'Datagrama no destino!'
  });
}

export function telaPasses() {
  listarCena(
    'passe',
    '🎫 O passe',
    subCena('vence e renova'),
    PASSES,
    abrirPasse,
    valor => { passeSessao = valor; }
  );
}

function abrirPasse(id) {
  abrirCenaLista(id, passePorId, cena => { passeSessao = cena; }, pintarPasse, telaPasses);
}

export function pintarPasse() {
  pintarCenaLista(passeSessao, {
    rota: 'passe',
    aoLista: telaPasses,
    repintar: pintarPasse,
    avaliar: avaliarPasse,
    registrar: registrarPasse,
    tituloFim: 'Passe novo!'
  });
}

export function telaCarimbos() {
  listarCena(
    'carimbo',
    '🖊️ O carimbo',
    subCena('muda e grava'),
    CARIMBOS,
    abrirCarimbo,
    valor => { carimboSessao = valor; }
  );
}

function abrirCarimbo(id) {
  abrirCenaLista(id, carimboPorId, cena => { carimboSessao = cena; }, pintarCarimbo, telaCarimbos);
}

export function pintarCarimbo() {
  pintarCenaLista(carimboSessao, {
    rota: 'carimbo',
    aoLista: telaCarimbos,
    repintar: pintarCarimbo,
    avaliar: avaliarCarimbo,
    registrar: registrarCarimbo,
    tituloFim: 'Carimbo novo!'
  });
}

export function telaPilhas() {
  listarCena(
    'pilha',
    '📚 A pilha',
    subCena('sobe e corta'),
    PILHAS,
    abrirPilha,
    valor => { pilhaSessao = valor; }
  );
}

function abrirPilha(id) {
  abrirCenaLista(id, pilhaPorId, cena => { pilhaSessao = cena; }, pintarPilha, telaPilhas);
}

export function pintarPilha() {
  pintarCenaLista(pilhaSessao, {
    rota: 'pilha',
    aoLista: telaPilhas,
    repintar: pintarPilha,
    avaliar: avaliarPilha,
    registrar: registrarPilha,
    tituloFim: 'Pilha quieta!'
  });
}

export function telaCanos() {
  listarCena(
    'cano',
    '🔧 O cano',
    subCena('fecha e abre'),
    CANOS,
    abrirCano,
    valor => { canoSessao = valor; }
  );
}

function abrirCano(id) {
  abrirCenaLista(id, canoPorId, cena => { canoSessao = cena; }, pintarCano, telaCanos);
}

export function pintarCano() {
  pintarCenaLista(canoSessao, {
    rota: 'cano',
    aoLista: telaCanos,
    repintar: pintarCano,
    avaliar: avaliarCano,
    registrar: registrarCano,
    tituloFim: 'Cano livre!'
  });
}

export function telaGiros() {
  listarCena(
    'giro',
    '🌀 O giro',
    subCena('gira e para'),
    GIROS,
    abrirGiro,
    valor => { giroSessao = valor; }
  );
}

function abrirGiro(id) {
  abrirCenaLista(id, giroPorId, cena => { giroSessao = cena; }, pintarGiro, telaGiros);
}

export function pintarGiro() {
  pintarCenaLista(giroSessao, {
    rota: 'giro',
    aoLista: telaGiros,
    repintar: pintarGiro,
    avaliar: avaliarGiro,
    registrar: registrarGiro,
    tituloFim: 'Giro parado!'
  });
}

export function telaCompactas() {
  listarCena(
    'compacta',
    '🗜️ A compactação',
    subCena('reescreve e solta'),
    COMPACTAS,
    abrirCompacta,
    valor => { compactaSessao = valor; }
  );
}

function abrirCompacta(id) {
  abrirCenaLista(id, compactaPorId, cena => { compactaSessao = cena; }, pintarCompacta, telaCompactas);
}

export function pintarCompacta() {
  pintarCenaLista(compactaSessao, {
    rota: 'compacta',
    aoLista: telaCompactas,
    repintar: pintarCompacta,
    avaliar: avaliarCompacta,
    registrar: registrarCompacta,
    tituloFim: 'Compactação quieta!'
  });
}

export function telaDiarios() {
  listarCena(
    'diario',
    '✒️ O diário',
    subCena('ocupa e segue'),
    DIARIOS,
    abrirDiario,
    valor => { diarioSessao = valor; }
  );
}

function abrirDiario(id) {
  abrirCenaLista(id, diarioPorId, cena => { diarioSessao = cena; }, pintarDiario, telaDiarios);
}

export function pintarDiario() {
  pintarCenaLista(diarioSessao, {
    rota: 'diario',
    aoLista: telaDiarios,
    repintar: pintarDiario,
    avaliar: avaliarDiario,
    registrar: registrarDiario,
    tituloFim: 'Diário livre!'
  });
}

export function telaVagoes() {
  listarCena(
    'vagao',
    '🚃 O vagão',
    subCena('atrasa e alcança'),
    VAGOES,
    abrirVagao,
    valor => { vagaoSessao = valor; }
  );
}

function abrirVagao(id) {
  abrirCenaLista(id, vagaoPorId, cena => { vagaoSessao = cena; }, pintarVagao, telaVagoes);
}

export function pintarVagao() {
  pintarCenaLista(vagaoSessao, {
    rota: 'vagao',
    aoLista: telaVagoes,
    repintar: pintarVagao,
    avaliar: avaliarVagao,
    registrar: registrarVagao,
    tituloFim: 'Leitor junto!'
  });
}

export function telaCorridas() {
  listarCena(
    'corrida',
    '🏎️ A corrida',
    subCena('disputa e separa'),
    CORRIDAS,
    abrirCorrida,
    valor => { corridaSessao = valor; }
  );
}

function abrirCorrida(id) {
  abrirCenaLista(id, corridaPorId, cena => { corridaSessao = cena; }, pintarCorrida, telaCorridas);
}

export function pintarCorrida() {
  pintarCenaLista(corridaSessao, {
    rota: 'corrida',
    aoLista: telaCorridas,
    repintar: pintarCorrida,
    avaliar: avaliarCorrida,
    registrar: registrarCorrida,
    tituloFim: 'Corrida quieta!'
  });
}

export function telaIndices() {
  listarCena(
    'indice',
    '📇 O índice',
    subCena('varre e cria'),
    INDICES,
    abrirIndice,
    valor => { indiceSessao = valor; }
  );
}

function abrirIndice(id) {
  abrirCenaLista(id, indicePorId, cena => { indiceSessao = cena; }, pintarIndice, telaIndices);
}

export function pintarIndice() {
  pintarCenaLista(indiceSessao, {
    rota: 'indice',
    aoLista: telaIndices,
    repintar: pintarIndice,
    avaliar: avaliarIndice,
    registrar: registrarIndice,
    tituloFim: 'Índice pronto!'
  });
}

export function telaPercentis() {
  listarCena(
    'percentil',
    '📐 O percentil',
    subCena('mede e limita'),
    PERCENTIS,
    abrirPercentil,
    valor => { percentilSessao = valor; }
  );
}

function abrirPercentil(id) {
  abrirCenaLista(id, percentilPorId, cena => { percentilSessao = cena; }, pintarPercentil, telaPercentis);
}

export function pintarPercentil() {
  pintarCenaLista(percentilSessao, {
    rota: 'percentil',
    aoLista: telaPercentis,
    repintar: pintarPercentil,
    avaliar: avaliarPercentil,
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

export function telasDeLimites() {
  return {
    cota: telaCotas,
    ciclo: telaCiclos,
    zumbi: telaZumbis,
    cisao: telaCisoes,
    rajada: telaRajadas,
    brasa: telaBrasas,
    datagrama: telaDatagramas,
    passe: telaPasses,
    carimbo: telaCarimbos,
    pilha: telaPilhas,
    cano: telaCanos,
    giro: telaGiros,
    compacta: telaCompactas,
    diario: telaDiarios,
    vagao: telaVagoes,
    corrida: telaCorridas,
    indice: telaIndices,
    percentil: telaPercentis
  };
}

export function rotasDeLimites() {
  return {
    cota: () => (cotaSessao && !cotaSessao.concluido ? pintarCota() : telaCotas()),
    ciclo: () => (cicloSessao && !cicloSessao.concluido ? pintarCiclo() : telaCiclos()),
    zumbi: () => (zumbiSessao && !zumbiSessao.concluido ? pintarZumbi() : telaZumbis()),
    cisao: () => (cisaoSessao && !cisaoSessao.concluido ? pintarCisao() : telaCisoes()),
    rajada: () => (rajadaSessao && !rajadaSessao.concluido ? pintarRajada() : telaRajadas()),
    brasa: () => (brasaSessao && !brasaSessao.concluido ? pintarBrasa() : telaBrasas()),
    datagrama: () => (datagramaSessao && !datagramaSessao.concluido ? pintarDatagrama() : telaDatagramas()),
    passe: () => (passeSessao && !passeSessao.concluido ? pintarPasse() : telaPasses()),
    carimbo: () => (carimboSessao && !carimboSessao.concluido ? pintarCarimbo() : telaCarimbos()),
    pilha: () => (pilhaSessao && !pilhaSessao.concluido ? pintarPilha() : telaPilhas()),
    cano: () => (canoSessao && !canoSessao.concluido ? pintarCano() : telaCanos()),
    giro: () => (giroSessao && !giroSessao.concluido ? pintarGiro() : telaGiros()),
    compacta: () => (compactaSessao && !compactaSessao.concluido ? pintarCompacta() : telaCompactas()),
    diario: () => (diarioSessao && !diarioSessao.concluido ? pintarDiario() : telaDiarios()),
    vagao: () => (vagaoSessao && !vagaoSessao.concluido ? pintarVagao() : telaVagoes()),
    corrida: () => (corridaSessao && !corridaSessao.concluido ? pintarCorrida() : telaCorridas()),
    indice: () => (indiceSessao && !indiceSessao.concluido ? pintarIndice() : telaIndices()),
    percentil: () => (percentilSessao && !percentilSessao.concluido ? pintarPercentil() : telaPercentis())
  };
}
