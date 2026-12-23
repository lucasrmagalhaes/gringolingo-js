// Cenas de operação, da sonda ao estouro.

import { registrarSonda, registrarSemente, registrarRegistro, registrarRastro, registrarParada, registrarPod, registrarLint, registrarOrigem, registrarLink, registrarCpu, registrarCopia, registrarEstouro } from './game.js';
import { T } from './nucleo.js';
import { subCena, listarCena, abrirCenaLista, pintarCenaLista } from './motor-cenas.js';

export function telaSondas() {
  listarCena(
    'sonda',
    '🩺 A sonda',
    subCena('a falha e a volta'),
    T.SONDAS,
    abrirSonda,
    valor => { sondaSessao = valor; }
  );
}

function abrirSonda(id) {
  abrirCenaLista(id, T.sondaPorId, cena => { sondaSessao = cena; }, pintarSonda, telaSondas);
}

export function pintarSonda() {
  pintarCenaLista(sondaSessao, {
    rota: 'sonda',
    aoLista: telaSondas,
    repintar: pintarSonda,
    avaliar: T.avaliarSonda,
    registrar: registrarSonda,
    tituloFim: 'Sonda explicada!'
  });
}

export function telaSementes() {
  listarCena(
    'semente',
    '🌱 A semente',
    subCena('o banco e as linhas'),
    T.SEMENTES,
    abrirSemente,
    valor => { sementeSessao = valor; }
  );
}

function abrirSemente(id) {
  abrirCenaLista(id, T.sementePorId, cena => { sementeSessao = cena; }, pintarSemente, telaSementes);
}

export function pintarSemente() {
  pintarCenaLista(sementeSessao, {
    rota: 'semente',
    aoLista: telaSementes,
    repintar: pintarSemente,
    avaliar: T.avaliarSemente,
    registrar: registrarSemente,
    tituloFim: 'Semente plantada!'
  });
}

export function telaRegistros() {
  listarCena(
    'registro',
    '📋 O registro',
    subCena('o nível e a volta'),
    T.REGISTROS,
    abrirRegistro,
    valor => { registroSessao = valor; }
  );
}

function abrirRegistro(id) {
  abrirCenaLista(id, T.registroPorId, cena => { registroSessao = cena; }, pintarRegistro, telaRegistros);
}

export function pintarRegistro() {
  pintarCenaLista(registroSessao, {
    rota: 'registro',
    aoLista: telaRegistros,
    repintar: pintarRegistro,
    avaliar: T.avaliarRegistro,
    registrar: registrarRegistro,
    tituloFim: 'Registro ajustado!'
  });
}

export function telaRastros() {
  listarCena(
    'rastro',
    '🔎 O rastro',
    subCena('o pedido e a cópia'),
    T.RASTROS,
    abrirRastro,
    valor => { rastroSessao = valor; }
  );
}

function abrirRastro(id) {
  abrirCenaLista(id, T.rastroPorId, cena => { rastroSessao = cena; }, pintarRastro, telaRastros);
}

export function pintarRastro() {
  pintarCenaLista(rastroSessao, {
    rota: 'rastro',
    aoLista: telaRastros,
    repintar: pintarRastro,
    avaliar: T.avaliarRastro,
    registrar: registrarRastro,
    tituloFim: 'Rastro copiado!'
  });
}

export function telaParadas() {
  listarCena(
    'parada',
    '🕛 A parada',
    subCena('o início e o fim'),
    T.PARADAS,
    abrirParada,
    valor => { paradaSessao = valor; }
  );
}

function abrirParada(id) {
  abrirCenaLista(id, T.paradaPorId, cena => { paradaSessao = cena; }, pintarParada, telaParadas);
}

export function pintarParada() {
  pintarCenaLista(paradaSessao, {
    rota: 'parada',
    aoLista: telaParadas,
    repintar: pintarParada,
    avaliar: T.avaliarParada,
    registrar: registrarParada,
    tituloFim: 'Parada marcada!'
  });
}

export function telaPods() {
  listarCena(
    'pod',
    '🫛 O pod',
    subCena('a queda e o ar'),
    T.PODS,
    abrirPod,
    valor => { podSessao = valor; }
  );
}

function abrirPod(id) {
  abrirCenaLista(id, T.podPorId, cena => { podSessao = cena; }, pintarPod, telaPods);
}

export function pintarPod() {
  pintarCenaLista(podSessao, {
    rota: 'pod',
    aoLista: telaPods,
    repintar: pintarPod,
    avaliar: T.avaliarPod,
    registrar: registrarPod,
    tituloFim: 'Pod no ar!'
  });
}

export function telaLints() {
  listarCena(
    'lint',
    '🧹 O lint',
    subCena('a falha e a volta'),
    T.LINTS,
    abrirLint,
    valor => { lintSessao = valor; }
  );
}

function abrirLint(id) {
  abrirCenaLista(id, T.lintPorId, cena => { lintSessao = cena; }, pintarLint, telaLints);
}

export function pintarLint() {
  pintarCenaLista(lintSessao, {
    rota: 'lint',
    aoLista: telaLints,
    repintar: pintarLint,
    avaliar: T.avaliarLint,
    registrar: registrarLint,
    tituloFim: 'Lint limpo!'
  });
}

export function telaOrigens() {
  listarCena(
    'origem',
    '🌐 A origem',
    subCena('o bloqueio e a liberação'),
    T.ORIGENS,
    abrirOrigem,
    valor => { origemSessao = valor; }
  );
}

function abrirOrigem(id) {
  abrirCenaLista(id, T.origemPorId, cena => { origemSessao = cena; }, pintarOrigem, telaOrigens);
}

export function pintarOrigem() {
  pintarCenaLista(origemSessao, {
    rota: 'origem',
    aoLista: telaOrigens,
    repintar: pintarOrigem,
    avaliar: T.avaliarOrigem,
    registrar: registrarOrigem,
    tituloFim: 'Origem liberada!'
  });
}

export function telaLinks() {
  listarCena(
    'link',
    '🔗 O link',
    subCena('o prazo e a troca'),
    T.LINKS,
    abrirLink,
    valor => { linkSessao = valor; }
  );
}

function abrirLink(id) {
  abrirCenaLista(id, T.linkPorId, cena => { linkSessao = cena; }, pintarLink, telaLinks);
}

export function pintarLink() {
  pintarCenaLista(linkSessao, {
    rota: 'link',
    aoLista: telaLinks,
    repintar: pintarLink,
    avaliar: T.avaliarLink,
    registrar: registrarLink,
    tituloFim: 'Link enviado!'
  });
}

export function telaCpus() {
  listarCena(
    'cpu',
    '🧮 O processador',
    subCena('o pico e a calma'),
    T.CPUS,
    abrirCpu,
    valor => { cpuSessao = valor; }
  );
}

function abrirCpu(id) {
  abrirCenaLista(id, T.cpuPorId, cena => { cpuSessao = cena; }, pintarCpu, telaCpus);
}

export function pintarCpu() {
  pintarCenaLista(cpuSessao, {
    rota: 'cpu',
    aoLista: telaCpus,
    repintar: pintarCpu,
    avaliar: T.avaliarCpu,
    registrar: registrarCpu,
    tituloFim: 'Processador calmo!'
  });
}

export function telaCopias() {
  listarCena(
    'copia',
    '💾 A cópia',
    subCena('a noite e a manhã'),
    T.COPIAS,
    abrirCopia,
    valor => { copiaSessao = valor; }
  );
}

function abrirCopia(id) {
  abrirCenaLista(id, T.copiaPorId, cena => { copiaSessao = cena; }, pintarCopia, telaCopias);
}

export function pintarCopia() {
  pintarCenaLista(copiaSessao, {
    rota: 'copia',
    aoLista: telaCopias,
    repintar: pintarCopia,
    avaliar: T.avaliarCopia,
    registrar: registrarCopia,
    tituloFim: 'Cópia pronta!'
  });
}

export function telaEstouros() {
  listarCena(
    'estouro',
    '💥 O estouro',
    subCena('o estouro e o teto'),
    T.ESTOUROS,
    abrirEstouro,
    valor => { estouroSessao = valor; }
  );
}

function abrirEstouro(id) {
  abrirCenaLista(id, T.estouroPorId, cena => { estouroSessao = cena; }, pintarEstouro, telaEstouros);
}

export function pintarEstouro() {
  pintarCenaLista(estouroSessao, {
    rota: 'estouro',
    aoLista: telaEstouros,
    repintar: pintarEstouro,
    avaliar: T.avaliarEstouro,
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
