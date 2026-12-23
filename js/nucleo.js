// Base de todas as telas: histórico, limpeza, tema, foco, carga dos treinos e o estado que várias telas escrevem.

import { temTts } from './audio.js';
import { h } from './util.js';
import { repintarTelaAtual } from './telas-conta.js';
import { telaInicial } from './telas-inicio.js';

export let T = null;
let treinosProntos = false;
let cargaTreino = null;

export function carregarTreinos() {
  if (cargaTreino) return cargaTreino;
  cargaTreino = import('./modulos-treino.js').then(m => {
    T = m;
    treinosProntos = true;
  }).catch(erro => {
    cargaTreino = null;
    const el = document.getElementById('app');
    if (el) {
      let aviso = document.getElementById('aviso-treino');
      if (!aviso) {
        aviso = document.createElement('p');
        aviso.id = 'aviso-treino';
        aviso.className = 'aviso-fala';
        aviso.setAttribute('role', 'status');
        el.prepend(aviso);
      }
      aviso.textContent = 'Não consegui abrir o treino. Tente de novo.';
    }
    throw erro;
  });
  return cargaTreino;
}

export const app = document.getElementById('app');
export let sessao = null;
export let mostrarResultado = null;
export let usuarioEmail = null;
export let telaAtiva = 'inicial';
export let syncPendente = false;
export let semRede = typeof navigator !== 'undefined' && navigator.onLine === false;
export let pedidoInstalar = null;
export let authCarregando = false;
export let geracaoAuth = 0;
export let temGoogle = false;
export let provedores = [];
export let atalhosAtivos = null;
export let timerLembrete = null;
export let avisoPendente = null;
export let avisoPerfil = null;
export let desafioAtivo = null;
let timersDeTela = [];
export let intervaloRelampago = null;
export let intervaloFala = null;
export let intervaloLivre = null;
export let intervaloRapido = null;
export let intervaloDemo = null;
export let intervaloRevisao = null;
let saidaPedidaEm = 0;
let saindoDaLicao = false;
let voltandoTela = false;
export let profundidade = 0;
let suprimirPop = false;
export const CHAVE_DESAFIO = 'gringolingo:desafio';

export function timerDeTela(fn, ms) {
  const id = setTimeout(fn, ms);
  timersDeTela.push(id);
  return id;
}

export let recAtivo = null;

export function pararReconhecimento() {
  const rec = recAtivo;
  recAtivo = null;
  if (!rec) return;
  rec.onresult = null;
  rec.onerror = null;
  rec.onend = null;
  try {
    rec.abort();
  } catch {
    try { rec.stop(); } catch {}
  }
}

export function limparTela() {
  pararReconhecimento();
  if (atalhosAtivos) {
    document.removeEventListener('keydown', atalhosAtivos);
    atalhosAtivos = null;
  }
  timersDeTela.forEach(clearTimeout);
  timersDeTela = [];
  clearInterval(intervaloRelampago);
  intervaloRelampago = null;
  clearInterval(intervaloFala);
  intervaloFala = null;
  clearInterval(intervaloLivre);
  intervaloLivre = null;
  clearInterval(intervaloRapido);
  intervaloRapido = null;
  clearInterval(intervaloDemo);
  intervaloDemo = null;
  clearInterval(intervaloRevisao);
  intervaloRevisao = null;
  saidaPedidaEm = 0;
  saindoDaLicao = false;
  voltandoTela = false;
  avancando = false;
}

export const TELAS_POR_NOME = {};

export function registrarRota(nome) {
  const atual = history.state?.tela;
  if (atual === nome) return;
  if (atual === 'licao' || atual === 'resultado') {
    history.replaceState({ tela: nome, prof: profundidade }, '');
  } else {
    profundidade++;
    history.pushState({ tela: nome, prof: profundidade }, '');
  }
}

export function normalizarHistorico() {
  if (profundidade > 0) {
    suprimirPop = true;
    const voltar = profundidade;
    profundidade = 0;
    history.go(-voltar);
  } else {
    history.replaceState({ tela: 'inicial', prof: 0 }, '');
  }
}

export function voltarTela(fallback) {
  if (voltandoTela) return;
  if (profundidade > 0) {
    voltandoTela = true;
    history.back();
  } else {
    (fallback ?? telaInicial)();
  }
}

function sessaoTemProgresso() {
  return !!sessao && (sessao.respostas > 0 || sessao.idxFala > 0);
}

function anunciarNaLicao(texto) {
  const feedback = document.querySelector('.area-exercicio ~ .feedback, .feedback');
  let aviso = document.querySelector('.aviso-saida');
  if (!aviso) {
    aviso = document.createElement('span');
    aviso.className = 'aviso-saida so-leitor';
    if (feedback) feedback.append(aviso);
    else {
      aviso.classList.add('licao-status');
      aviso.setAttribute('role', 'status');
      document.getElementById('app')?.append(aviso);
    }
  }
  aviso.textContent = '';
  requestAnimationFrame(() => { aviso.textContent = texto; });
}

export function pedirSaidaDaLicao(sair) {
  if (saindoDaLicao) return;
  if (!sessaoTemProgresso() || Date.now() - saidaPedidaEm < 4000) {
    saindoDaLicao = true;
    if (temTts) speechSynthesis.cancel();
    sair();
    return;
  }
  saidaPedidaEm = Date.now();
  const btn = document.querySelector('.licao-topo .fechar');
  if (!btn) return;
  const original = btn.textContent;
  const nomeOriginal = btn.getAttribute('aria-label') || 'Sair';
  btn.textContent = 'SAIR?';
  btn.setAttribute('aria-label', 'SAIR? Toque de novo para sair da lição');
  btn.classList.add('fechar-confirmando');
  anunciarNaLicao('SAIR? Toque de novo para sair. Se não tocar, a pergunta some.');
  timerDeTela(() => {
    saidaPedidaEm = 0;
    if (!btn.isConnected) return;
    btn.textContent = original;
    btn.setAttribute('aria-label', nomeOriginal);
    btn.classList.remove('fechar-confirmando');
    anunciarNaLicao('A pergunta de saída sumiu. Você continua na lição.');
  }, 4000);
}

export async function aoVoltarDoNavegador(e) {
  voltandoTela = false;
  if (suprimirPop) {
    suprimirPop = false;
    return;
  }
  profundidade = e.state?.prof ?? 0;
  if (telaAtiva === 'licao' && sessaoTemProgresso() && !saindoDaLicao && Date.now() - saidaPedidaEm >= 4000) {
    profundidade++;
    history.pushState({ tela: 'licao', prof: profundidade }, '');
    pedirSaidaDaLicao(() => voltarTela());
    return;
  }
  if (telaAtiva === 'licao' && temTts) speechSynthesis.cancel();
  const nome = e.state?.tela;
  const leves = new Set(['inicial', 'perfil', 'dicionario', 'vocabulario', 'login', 'privacidade', 'novidades', 'debug', 'licao', 'resultado']);
  if (nome && !leves.has(nome)) await carregarTreinos().catch(() => {});
  const render = TELAS_POR_NOME[nome] ?? telaInicial;
  render();
}

export function diaLocalAgora() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export let avancando = false;

export function reduzirMovimento() {
  return matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function transicao(render, direcao = 'padrao') {
  if (reduzirMovimento() || !document.startViewTransition) {
    render();
    return;
  }
  document.documentElement.dataset.transicao = direcao;
  try {
    const vt = document.startViewTransition(render);
    vt.ready?.catch(() => {});
    vt.finished
      .catch(() => {})
      .finally(() => delete document.documentElement.dataset.transicao);
  } catch {
    delete document.documentElement.dataset.transicao;
    render();
  }
}

export function pintarBarraDoSistema() {
  const meta = document.querySelector('meta[name="theme-color"]');
  if (!meta) return;
  meta.setAttribute('content', temaAtual() === 'escuro' ? '#131F24' : '#58CC02');
}

export function focarTela() {
  const alvo = app.querySelector('[data-foco]') || app.querySelector('h1, .enunciado, .logo, .nivel-titulo');
  if (!alvo) return;
  alvo.setAttribute('tabindex', '-1');
  alvo.focus({ preventScroll: true });
}

function temaAtual() {
  return document.documentElement.dataset.tema === 'escuro' ? 'escuro' : 'claro';
}

function alternarTema() {
  const novo = temaAtual() === 'escuro' ? 'claro' : 'escuro';
  const trocar = () => {
    localStorage.setItem('gringolingo:tema', novo);
    document.documentElement.dataset.tema = novo;
    pintarBarraDoSistema();
    repintarTelaAtual();
  };
  transicao(trocar, 'tema');
}

export function botaoTema() {
  const escuro = temaAtual() === 'escuro';
  return h('button', {
    class: 'pilula btn-perfil',
    type: 'button',
    'aria-label': escuro ? 'Mudar para o tema claro' : 'Mudar para o tema escuro',
    'aria-pressed': escuro ? 'true' : 'false',
    title: escuro ? 'Mudar para o tema claro' : 'Mudar para o tema escuro',
    onclick: alternarTema
  }, escuro ? '☀️' : '🌙');
}

export function calar() {
  if (temTts) speechSynthesis.cancel();
}

export function definirRecAtivo(valor) {
  recAtivo = valor;
}

export function definirAtalhosAtivos(valor) {
  atalhosAtivos = valor;
}

export function definirIntervaloRelampago(valor) {
  intervaloRelampago = valor;
}

export function definirIntervaloFala(valor) {
  intervaloFala = valor;
}

export function definirIntervaloLivre(valor) {
  intervaloLivre = valor;
}

export function definirIntervaloRapido(valor) {
  intervaloRapido = valor;
}

export function definirIntervaloDemo(valor) {
  intervaloDemo = valor;
}

export function definirIntervaloRevisao(valor) {
  intervaloRevisao = valor;
}

export function definirAvancando(valor) {
  avancando = valor;
}

export function definirTelaAtiva(valor) {
  telaAtiva = valor;
}

export function definirAvisoPerfil(valor) {
  avisoPerfil = valor;
}

export function definirSessao(valor) {
  sessao = valor;
}

export function definirPedidoInstalar(valor) {
  pedidoInstalar = valor;
}

export function definirMostrarResultado(valor) {
  mostrarResultado = valor;
}

export function definirDesafioAtivo(valor) {
  desafioAtivo = valor;
}

export function definirTemGoogle(valor) {
  temGoogle = valor;
}

export function definirGeracaoAuth(valor) {
  return geracaoAuth = valor;
}

export function definirAuthCarregando(valor) {
  authCarregando = valor;
}

export function definirUsuarioEmail(valor) {
  usuarioEmail = valor;
}

export function definirSyncPendente(valor) {
  syncPendente = valor;
}

export function definirProvedores(valor) {
  provedores = valor;
}

export function definirAvisoPendente(valor) {
  avisoPendente = valor;
}

export function definirTimerLembrete(valor) {
  timerLembrete = valor;
}

export function definirSemRede(valor) {
  semRede = valor;
}
