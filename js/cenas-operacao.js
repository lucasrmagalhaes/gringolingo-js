// Cenas de operação, da sonda ao estouro.

import { registrarSonda, registrarSemente, registrarRegistro, registrarRastro, registrarParada, registrarPod, registrarLint, registrarOrigem, registrarLink, registrarCpu, registrarCopia, registrarEstouro } from './game.js';
import { SONDAS, sondaPorId, avaliarSonda, SEMENTES, sementePorId, avaliarSemente, REGISTROS, registroPorId, avaliarRegistro } from './pulso.js';
import { RASTROS, rastroPorId, avaliarRastro, PARADAS, paradaPorId, avaliarParada, PODS, podPorId, avaliarPod } from './guarda.js';
import { LINTS, lintPorId, avaliarLint, ORIGENS, origemPorId, avaliarOrigem, LINKS, linkPorId, avaliarLink } from './cerca.js';
import { CPUS, cpuPorId, avaliarCpu, COPIAS, copiaPorId, avaliarCopia, ESTOUROS, estouroPorId, avaliarEstouro } from './maquina.js';
import { subCena, listarCena, abrirCenaLista, pintarCenaLista } from './motor-cenas.js';

export function telaSondas() {
  listarCena(
    'sonda',
    '🩺 A sonda',
    subCena('a falha e a volta'),
    SONDAS,
    abrirSonda,
    valor => { sondaSessao = valor; }
  );
}

function abrirSonda(id) {
  abrirCenaLista(id, sondaPorId, cena => { sondaSessao = cena; }, pintarSonda, telaSondas);
}

export function pintarSonda() {
  pintarCenaLista(sondaSessao, {
    rota: 'sonda',
    aoLista: telaSondas,
    repintar: pintarSonda,
    avaliar: avaliarSonda,
    registrar: registrarSonda,
    tituloFim: 'Sonda explicada!'
  });
}

export function telaSementes() {
  listarCena(
    'semente',
    '🌱 A semente',
    subCena('o banco e as linhas'),
    SEMENTES,
    abrirSemente,
    valor => { sementeSessao = valor; }
  );
}

function abrirSemente(id) {
  abrirCenaLista(id, sementePorId, cena => { sementeSessao = cena; }, pintarSemente, telaSementes);
}

export function pintarSemente() {
  pintarCenaLista(sementeSessao, {
    rota: 'semente',
    aoLista: telaSementes,
    repintar: pintarSemente,
    avaliar: avaliarSemente,
    registrar: registrarSemente,
    tituloFim: 'Semente plantada!'
  });
}

export function telaRegistros() {
  listarCena(
    'registro',
    '📋 O registro',
    subCena('o nível e a volta'),
    REGISTROS,
    abrirRegistro,
    valor => { registroSessao = valor; }
  );
}

function abrirRegistro(id) {
  abrirCenaLista(id, registroPorId, cena => { registroSessao = cena; }, pintarRegistro, telaRegistros);
}

export function pintarRegistro() {
  pintarCenaLista(registroSessao, {
    rota: 'registro',
    aoLista: telaRegistros,
    repintar: pintarRegistro,
    avaliar: avaliarRegistro,
    registrar: registrarRegistro,
    tituloFim: 'Registro ajustado!'
  });
}

export function telaRastros() {
  listarCena(
    'rastro',
    '🔎 O rastro',
    subCena('o pedido e a cópia'),
    RASTROS,
    abrirRastro,
    valor => { rastroSessao = valor; }
  );
}

function abrirRastro(id) {
  abrirCenaLista(id, rastroPorId, cena => { rastroSessao = cena; }, pintarRastro, telaRastros);
}

export function pintarRastro() {
  pintarCenaLista(rastroSessao, {
    rota: 'rastro',
    aoLista: telaRastros,
    repintar: pintarRastro,
    avaliar: avaliarRastro,
    registrar: registrarRastro,
    tituloFim: 'Rastro copiado!'
  });
}

export function telaParadas() {
  listarCena(
    'parada',
    '🕛 A parada',
    subCena('o início e o fim'),
    PARADAS,
    abrirParada,
    valor => { paradaSessao = valor; }
  );
}

function abrirParada(id) {
  abrirCenaLista(id, paradaPorId, cena => { paradaSessao = cena; }, pintarParada, telaParadas);
}

export function pintarParada() {
  pintarCenaLista(paradaSessao, {
    rota: 'parada',
    aoLista: telaParadas,
    repintar: pintarParada,
    avaliar: avaliarParada,
    registrar: registrarParada,
    tituloFim: 'Parada marcada!'
  });
}

export function telaPods() {
  listarCena(
    'pod',
    '🫛 O pod',
    subCena('a queda e o ar'),
    PODS,
    abrirPod,
    valor => { podSessao = valor; }
  );
}

function abrirPod(id) {
  abrirCenaLista(id, podPorId, cena => { podSessao = cena; }, pintarPod, telaPods);
}

export function pintarPod() {
  pintarCenaLista(podSessao, {
    rota: 'pod',
    aoLista: telaPods,
    repintar: pintarPod,
    avaliar: avaliarPod,
    registrar: registrarPod,
    tituloFim: 'Pod no ar!'
  });
}

export function telaLints() {
  listarCena(
    'lint',
    '🧹 O lint',
    subCena('a falha e a volta'),
    LINTS,
    abrirLint,
    valor => { lintSessao = valor; }
  );
}

function abrirLint(id) {
  abrirCenaLista(id, lintPorId, cena => { lintSessao = cena; }, pintarLint, telaLints);
}

export function pintarLint() {
  pintarCenaLista(lintSessao, {
    rota: 'lint',
    aoLista: telaLints,
    repintar: pintarLint,
    avaliar: avaliarLint,
    registrar: registrarLint,
    tituloFim: 'Lint limpo!'
  });
}

export function telaOrigens() {
  listarCena(
    'origem',
    '🌐 A origem',
    subCena('o bloqueio e a liberação'),
    ORIGENS,
    abrirOrigem,
    valor => { origemSessao = valor; }
  );
}

function abrirOrigem(id) {
  abrirCenaLista(id, origemPorId, cena => { origemSessao = cena; }, pintarOrigem, telaOrigens);
}

export function pintarOrigem() {
  pintarCenaLista(origemSessao, {
    rota: 'origem',
    aoLista: telaOrigens,
    repintar: pintarOrigem,
    avaliar: avaliarOrigem,
    registrar: registrarOrigem,
    tituloFim: 'Origem liberada!'
  });
}

export function telaLinks() {
  listarCena(
    'link',
    '🔗 O link',
    subCena('o prazo e a troca'),
    LINKS,
    abrirLink,
    valor => { linkSessao = valor; }
  );
}

function abrirLink(id) {
  abrirCenaLista(id, linkPorId, cena => { linkSessao = cena; }, pintarLink, telaLinks);
}

export function pintarLink() {
  pintarCenaLista(linkSessao, {
    rota: 'link',
    aoLista: telaLinks,
    repintar: pintarLink,
    avaliar: avaliarLink,
    registrar: registrarLink,
    tituloFim: 'Link enviado!'
  });
}

export function telaCpus() {
  listarCena(
    'cpu',
    '🧮 O processador',
    subCena('o pico e a calma'),
    CPUS,
    abrirCpu,
    valor => { cpuSessao = valor; }
  );
}

function abrirCpu(id) {
  abrirCenaLista(id, cpuPorId, cena => { cpuSessao = cena; }, pintarCpu, telaCpus);
}

export function pintarCpu() {
  pintarCenaLista(cpuSessao, {
    rota: 'cpu',
    aoLista: telaCpus,
    repintar: pintarCpu,
    avaliar: avaliarCpu,
    registrar: registrarCpu,
    tituloFim: 'Processador calmo!'
  });
}

export function telaCopias() {
  listarCena(
    'copia',
    '💾 A cópia',
    subCena('a noite e a manhã'),
    COPIAS,
    abrirCopia,
    valor => { copiaSessao = valor; }
  );
}

function abrirCopia(id) {
  abrirCenaLista(id, copiaPorId, cena => { copiaSessao = cena; }, pintarCopia, telaCopias);
}

export function pintarCopia() {
  pintarCenaLista(copiaSessao, {
    rota: 'copia',
    aoLista: telaCopias,
    repintar: pintarCopia,
    avaliar: avaliarCopia,
    registrar: registrarCopia,
    tituloFim: 'Cópia pronta!'
  });
}

export function telaEstouros() {
  listarCena(
    'estouro',
    '💥 O estouro',
    subCena('o estouro e o teto'),
    ESTOUROS,
    abrirEstouro,
    valor => { estouroSessao = valor; }
  );
}

function abrirEstouro(id) {
  abrirCenaLista(id, estouroPorId, cena => { estouroSessao = cena; }, pintarEstouro, telaEstouros);
}

export function pintarEstouro() {
  pintarCenaLista(estouroSessao, {
    rota: 'estouro',
    aoLista: telaEstouros,
    repintar: pintarEstouro,
    avaliar: avaliarEstouro,
    registrar: registrarEstouro,
    tituloFim: 'Memória livre!'
  });
}

export let sondaSessao = null;
export let sementeSessao = null;
export let registroSessao = null;
export let rastroSessao = null;
export let paradaSessao = null;
export let podSessao = null;
export let lintSessao = null;
export let origemSessao = null;
export let linkSessao = null;
export let cpuSessao = null;
export let copiaSessao = null;
export let estouroSessao = null;

export function telasDeOperacao() {
  return {
    sonda: telaSondas,
    semente: telaSementes,
    registro: telaRegistros,
    rastro: telaRastros,
    parada: telaParadas,
    pod: telaPods,
    lint: telaLints,
    origem: telaOrigens,
    link: telaLinks,
    cpu: telaCpus,
    copia: telaCopias,
    estouro: telaEstouros
  };
}

export function rotasDeOperacao() {
  return {
    sonda: () => (sondaSessao && !sondaSessao.concluido ? pintarSonda() : telaSondas()),
    semente: () => (sementeSessao && !sementeSessao.concluido ? pintarSemente() : telaSementes()),
    registro: () => (registroSessao && !registroSessao.concluido ? pintarRegistro() : telaRegistros()),
    rastro: () => (rastroSessao && !rastroSessao.concluido ? pintarRastro() : telaRastros()),
    parada: () => (paradaSessao && !paradaSessao.concluido ? pintarParada() : telaParadas()),
    pod: () => (podSessao && !podSessao.concluido ? pintarPod() : telaPods()),
    lint: () => (lintSessao && !lintSessao.concluido ? pintarLint() : telaLints()),
    origem: () => (origemSessao && !origemSessao.concluido ? pintarOrigem() : telaOrigens()),
    link: () => (linkSessao && !linkSessao.concluido ? pintarLink() : telaLinks()),
    cpu: () => (cpuSessao && !cpuSessao.concluido ? pintarCpu() : telaCpus()),
    copia: () => (copiaSessao && !copiaSessao.concluido ? pintarCopia() : telaCopias()),
    estouro: () => (estouroSessao && !estouroSessao.concluido ? pintarEstouro() : telaEstouros())
  };
}
