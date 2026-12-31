// Base de todas as telas: histórico, limpeza, tema, foco, carga dos treinos e o estado que várias telas escrevem.

import { temTts } from './audio.js';
import { h, importar } from './util.js';
import { repintarTelaAtual } from './telas-conta.js';
import { telaInicial } from './telas-inicio.js';
import { registrar } from './erros.js';

export let T = null;
let cargaTreino = null;

export function carregarTreinos() {
  if (cargaTreino) return cargaTreino;
  cargaTreino = importar('./modulos-treino.js').then(m => {
    T = m;
  }).catch(erro => {
    cargaTreino = null;
    throw erro;
  });
  return cargaTreino;
}

// Telas que só são baixadas quando alguém abre. A tela inicial e as lições não entram aqui.
const TELAS_TARDIAS = {
  telaConversa: () => importar('./telas-conversa.js'),
  telaParceiro: () => importar('./telas-conversa.js'),
  telaPronuncia: () => importar('./telas-ouvir.js'),
  abrirFala: () => importar('./telas-frases.js'),
  telaPainel: () => importar('./telas-painel.js'),
  telaNivel: () => importar('./treinos-fluencia.js'),
  telaRapidos: () => importar('./treinos-opiniao.js'),
  telaPerguntaDia: () => importar('./treinos-tecnico.js'),
  telaDeslizes: () => importar('./treinos-tecnico.js')
};

let pedidoDeTela = 0;

function fecharAvisoDeParte() {
  document.getElementById('aviso-parte')?.remove();
}

function avisarParte(texto, { tentar = null, recarregar = false } = {}) {
  fecharAvisoDeParte();
  document.body.append(h('div', { id: 'aviso-parte', class: 'aviso-parte', role: 'status' },
    h('p', {}, texto),
    tentar ? h('button', { class: 'btn btn-azul btn-compacto', type: 'button', onclick: tentar }, 'TENTAR DE NOVO') : '',
    recarregar ? h('button', { class: 'btn btn-branco btn-compacto', type: 'button', onclick: () => location.reload() }, 'RECARREGAR') : '',
    h('button', { class: 'btn btn-branco btn-compacto', type: 'button', onclick: fecharAvisoDeParte }, 'FECHAR')
  ));
}

function avisarParteAusente(erro, tentar) {
  registrar(erro, 'parte');
  if (navigator.onLine === false) {
    avisarParte('Esta parte ainda não está neste aparelho. Conecte à internet para abrir pela primeira vez.', { tentar });
  } else {
    avisarParte('Não consegui baixar esta parte. Confira a internet e tente de novo.', { tentar, recarregar: true });
  }
}

// Busca a tela e abre. Se a pessoa for para outro lugar antes de chegar, o pedido é esquecido.
export async function abrirDepois(buscar, args = []) {
  const meu = ++pedidoDeTela;
  const daqui = telaAtiva;
  const aindaVale = () => meu === pedidoDeTela && daqui === telaAtiva;
  fecharAvisoDeParte();
  const espera = setTimeout(() => {
    if (aindaVale()) avisarParte('Abrindo…');
  }, 400);
  let tela = null;
  try {
    tela = await buscar();
  } catch (erro) {
    if (aindaVale()) avisarParteAusente(erro, () => abrirDepois(buscar, args));
    return;
  } finally {
    clearTimeout(espera);
  }
  if (!aindaVale()) return;
  fecharAvisoDeParte();
  if (typeof tela === 'function') tela(...args);
}

export function abrirTela(nome, ...args) {
  return abrirDepois(async () => (await TELAS_TARDIAS[nome]())[nome], args);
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

// Quem grava deixa aqui como soltar o microfone, para a tela inicial não depender das telas de fala.
let soltarGravacao = null;

export function definirSoltarGravacao(valor) {
  soltarGravacao = valor;
}

export function pararGravacao() {
  soltarGravacao?.();
}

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
  const meu = ++pedidoDeTela;
  fecharAvisoDeParte();
  let render = TELAS_POR_NOME[nome] ?? null;
  let falta = null;
  if (!render && nome && nome !== 'licao') {
    try {
      render = await (await importar('./mapa-treinos.js')).rotaDoTreino(nome);
    } catch (erro) {
      falta = erro;
    }
    if (meu !== pedidoDeTela) return;
  }
  (render ?? telaInicial)();
  if (falta) avisarParteAusente(falta);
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
  // Na abertura ninguém tocou em nada ainda, e o navegador mostraria o anel à toa.
  alvo.toggleAttribute('data-sem-anel', navigator.userActivation?.hasBeenActive === false);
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
