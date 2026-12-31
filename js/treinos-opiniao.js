// Opinião, descrever a cena e pensar em inglês.

import { estado, registrarOpiniao, registrarCena, registrarRapido } from './game.js';
import { sons } from './audio.js';
import { preferirNivel } from './fluencia.js';
import { OPINIOES, opiniaoPorId, avaliarOpiniao, CENAS_FALA, cenaPorId, avaliarCena, RAPIDOS, rapidoPorId, avaliarRapido, SEGUNDOS_RAPIDO } from './opiniao.js';
import { h } from './util.js';
import { app, telaAtiva, intervaloRapido, limparTela, registrarRota, voltarTela, focarTela, calar, definirTelaAtiva, definirIntervaloRapido } from './nucleo.js';
import { campoResposta, cartaoTutor, pintarFim, cartaoComNivel, filaAdaptada, fecharNota, ligarTeclasDaFala, descartarVoz, finalizarGravacao, barraGravar, barraModelo } from './fala-comum.js';
import { novaCena, concluirCena, pintarCenaFala } from './motor-cenas.js';
import { telaConversa } from './telas-conversa.js';
import { topoVoltar } from './telas-atalhos.js';

export let opiniaoSessao = null;
export let descreverSessao = null;
export let rapidoSessao = null;

export function telaOpinioes() {
  calar();
  limparTela();
  descartarVoz();
  window.scrollTo(0, 0);
  definirTelaAtiva('opiniao');
  registrarRota('opiniao');
  opiniaoSessao = null;
  const lista = preferirNivel(OPINIOES, estado.nivelFala);
  app.innerHTML = '';
  app.append(
    topoVoltar('💬 Opinião', () => voltarTela(telaConversa)),
    h('p', { class: 'ia-aviso' }, 'Dê um motivo e, na segunda fala, concorde ou discorde com educação. A frase modelo só aparece depois.'),
    ...lista.map(c => cartaoComNivel(c, c.onde, () => abrirOpiniao(c.id)))
  );
  focarTela();
}

function abrirOpiniao(id) {
  const cena = opiniaoPorId(id);
  if (!cena) return telaOpinioes();
  descartarVoz();
  opiniaoSessao = novaCena(cena);
  pintarOpiniao();
}

export function pintarOpiniao() {
  pintarCenaFala(opiniaoSessao, {
    rota: 'opiniao',
    aoLista: telaOpinioes,
    repintar: pintarOpiniao,
    avaliar: avaliarOpiniao,
    rotulo: s => `Fala ${s.i + 1} de ${s.cena.rodadas.length} · ${s.cena.nivel}`,
    aoConcluir: () => concluirCena(opiniaoSessao, registrarOpiniao, {
      xpBase: 10,
      xpAcerto: 8,
      titulo: 'Opinião dada!',
      destino: telaOpinioes
    })
  });
}

export function telaDescricoes() {
  calar();
  limparTela();
  descartarVoz();
  window.scrollTo(0, 0);
  definirTelaAtiva('descrever');
  registrarRota('descrever');
  descreverSessao = null;
  const lista = preferirNivel(CENAS_FALA, estado.nivelFala);
  app.innerHTML = '';
  app.append(
    topoVoltar('👀 Descrever a cena', () => voltarTela(telaConversa)),
    h('p', { class: 'ia-aviso' }, 'Diga o que acontece e depois um detalhe. A frase modelo só aparece depois da tentativa.'),
    ...lista.map(c => cartaoComNivel(c, c.onde, () => abrirDescrever(c.id)))
  );
  focarTela();
}

function abrirDescrever(id) {
  const cena = cenaPorId(id);
  if (!cena) return telaDescricoes();
  descartarVoz();
  descreverSessao = novaCena(cena);
  pintarDescrever();
}

export function pintarDescrever() {
  pintarCenaFala(descreverSessao, {
    rota: 'descrever',
    aoLista: telaDescricoes,
    repintar: pintarDescrever,
    avaliar: avaliarCena,
    rotulo: s => `Fala ${s.i + 1} de ${s.cena.rodadas.length} · ${s.cena.nivel}`,
    aoConcluir: () => concluirCena(descreverSessao, registrarCena, {
      xpBase: 10,
      xpAcerto: 8,
      titulo: 'Cena descrita!',
      destino: telaDescricoes
    })
  });
}

export function telaRapidos() {
  calar();
  limparTela();
  descartarVoz();
  window.scrollTo(0, 0);
  definirTelaAtiva('rapido');
  registrarRota('rapido');
  rapidoSessao = null;
  const lista = preferirNivel(RAPIDOS, estado.nivelFala);
  app.innerHTML = '';
  app.append(
    topoVoltar('⚡ Pensa em inglês', () => voltarTela(telaConversa)),
    h('p', { class: 'ia-aviso' }, 'Quatro perguntas em português. Vinte segundos cada. A frase em inglês só aparece depois, ou quando o tempo acaba.'),
    h('button', { class: 'btn btn-verde', type: 'button', onclick: () => abrirRapido() }, 'TREINAR 4'),
    ...lista.map(item => cartaoComNivel(item, item.pergunta, () => abrirRapido(item.id)))
  );
  focarTela();
}

function abrirRapido(id) {
  const fila = filaAdaptada(RAPIDOS, id, rapidoPorId);
  if (!fila.length) return telaRapidos();
  descartarVoz();
  rapidoSessao = {
    fila,
    i: 0,
    acertos: 0,
    notas: [],
    erros: [],
    feedback: null,
    concluido: false,
    fim: null
  };
  pintarRapido();
}

function ligarCronometroRapido(aoZero) {
  clearInterval(intervaloRapido);
  let resta = SEGUNDOS_RAPIDO;
  const el = document.querySelector('[data-cronometro-rapido]');
  const pintar = () => {
    if (!el) return;
    el.textContent = `0:${String(resta).padStart(2, '0')}`;
  };
  pintar();
  definirIntervaloRapido(setInterval(() => {
    resta -= 1;
    if (resta <= 0) {
      clearInterval(intervaloRapido);
      definirIntervaloRapido(null);
      if (el) el.textContent = '0:00';
      aoZero();
      return;
    }
    pintar();
  }, 1000));
}

export function pintarRapido() {
  if (!rapidoSessao || rapidoSessao.concluido) return telaRapidos();
  calar();
  limparTela();
  window.scrollTo(0, 0);
  definirTelaAtiva('rapido');
  registrarRota('rapido');
  const item = rapidoSessao.fila[rapidoSessao.i];
  const campo = campoResposta('Escreva em inglês...');
  app.innerHTML = '';
  const miolo = [
    topoVoltar('⚡ Pensa em inglês', () => telaRapidos()),
    h('div', { class: 'revisao-sub' }, `Frase ${rapidoSessao.i + 1} de ${rapidoSessao.fila.length} · ${item.nivel}`),
    h('p', { class: 'sombra-frase' }, item.pergunta)
  ];
  let aoEstourar = null;
  if (rapidoSessao.feedback) {
    campo.status.textContent = '';
    miolo.push(cartaoTutor(rapidoSessao.feedback));
    miolo.push(h('p', { class: 'fala-en', lang: 'en' }, rapidoSessao.feedback.melhor));
    miolo.push(barraModelo(rapidoSessao.feedback.melhor, campo.status));
    miolo.push(campo.status);
    miolo.push(h('button', {
      class: 'btn btn-verde',
      type: 'button',
      onclick() {
        if (rapidoSessao.i + 1 >= rapidoSessao.fila.length) concluirRapido();
        else {
          descartarVoz();
          rapidoSessao.i++;
          rapidoSessao.feedback = null;
          pintarRapido();
        }
      }
    }, rapidoSessao.i + 1 >= rapidoSessao.fila.length ? 'CONCLUIR' : 'PRÓXIMA'));
  } else {
    miolo.push(h('div', {
      class: 'cronometro-rapido',
      'data-cronometro-rapido': '1',
      role: 'timer',
      'aria-label': 'Tempo restante'
    }, `0:${String(SEGUNDOS_RAPIDO).padStart(2, '0')}`));
    miolo.push(h('p', { class: 'ia-aviso' }, 'Vinte segundos. A frase modelo só aparece depois.'));
    miolo.push(barraGravar(campo.status));
    miolo.push(campo.status, campo.mic, campo.entrada);
    const verificar = h('button', { class: 'btn btn-verde', type: 'button', disabled: true }, 'VERIFICAR');
    campo.entrada.addEventListener('input', () => {
      verificar.disabled = !campo.entrada.value.trim();
    });
    const enviar = async texto => {
      if (!rapidoSessao || rapidoSessao.feedback) return;
      rapidoSessao.feedback = { pendente: true };
      clearInterval(intervaloRapido);
      definirIntervaloRapido(null);
      await finalizarGravacao();
      if (telaAtiva !== 'rapido' || !rapidoSessao) {
        if (rapidoSessao?.feedback?.pendente) rapidoSessao.feedback = null;
        return;
      }
      const aval = avaliarRapido(item, texto);
      rapidoSessao.notas.push(aval.nota);
      if (aval.ok) {
        rapidoSessao.acertos++;
        sons.acerto();
      } else {
        sons.erro();
        if (aval.melhor) rapidoSessao.erros.push({ en: aval.melhor, pt: item.pergunta });
      }
      rapidoSessao.feedback = aval;
      pintarRapido();
    };
    campo.entrada.addEventListener('keydown', e => {
      if (e.key === 'Enter' && campo.entrada.value.trim()) enviar(campo.entrada.value);
    });
    verificar.addEventListener('click', () => {
      if (!campo.entrada.value.trim()) return;
      enviar(campo.entrada.value);
    });
    miolo.push(verificar);
    aoEstourar = () => {
      if (telaAtiva !== 'rapido' || !rapidoSessao || rapidoSessao.feedback) return;
      enviar(campo.entrada.value);
    };
  }
  app.append(h('div', {}, miolo));
  ligarTeclasDaFala();
  focarTela();
  if (aoEstourar) {
    campo.entrada.focus();
    ligarCronometroRapido(aoEstourar);
  }
}

function concluirRapido() {
  if (!rapidoSessao || rapidoSessao.concluido) return pintarFim(rapidoSessao?.fim);
  const total = rapidoSessao.fila.length;
  const nota = fecharNota(rapidoSessao.notas);
  const xp = 8 + rapidoSessao.acertos * 4;
  const evento = registrarRapido({
    xp,
    acertos: rapidoSessao.acertos,
    respostas: total,
    nota,
    errosFala: rapidoSessao.erros,
    perfeita: false,
    comboMax: 0
  });
  rapidoSessao.concluido = true;
  rapidoSessao.fim = {
    titulo: 'Respondeu no tempo!',
    sub: 'Pensa em inglês',
    nota,
    xp: xp + (evento.bonusMissoes ?? 0),
    evento,
    destino: telaRapidos,
    painel: true,
    resumo: true
  };
  descartarVoz();
  pintarFim(rapidoSessao.fim);
}
