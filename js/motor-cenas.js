// O motor das cenas de fala: a lista, a abertura e as falas uma a uma.

import { estado } from './game.js';
import { sons, falar } from './audio.js';
import { preferirNivel } from './fluencia.js';
import { h } from './util.js';
import { app, intervaloDemo, timerDeTela, limparTela, registrarRota, voltarTela, focarTela, calar, definirTelaAtiva, definirIntervaloDemo } from './nucleo.js';
import { campoResposta, cartaoTutor, pintarFim, cartaoComNivel, fecharNota, ligarTeclasDaFala, descartarVoz, finalizarGravacao, barraGravar, barraModelo } from './fala-comum.js';
import { telaConversa } from './telas-conversa.js';
import { topoVoltar } from './telas-atalhos.js';

export function novaCena(cena) {
  return {
    cena,
    i: 0,
    acertos: 0,
    notas: [],
    erros: [],
    feedback: null,
    concluido: false,
    fim: null
  };
}

export function concluirCena(sessao, registrar, cfg) {
  if (!sessao || sessao.concluido) return pintarFim(sessao?.fim);
  const total = sessao.cena.rodadas.length;
  const nota = fecharNota(sessao.notas);
  const xp = cfg.xpBase + sessao.acertos * cfg.xpAcerto;
  const evento = registrar({
    xp,
    acertos: sessao.acertos,
    respostas: total,
    nota,
    errosFala: sessao.erros,
    perfeita: false,
    comboMax: 0
  });
  sessao.concluido = true;
  sessao.fim = {
    titulo: cfg.titulo,
    sub: typeof cfg.sub === 'function' ? cfg.sub(nota) : sessao.cena.titulo,
    nota,
    xp: xp + (evento.bonusMissoes ?? 0),
    evento,
    destino: cfg.destino,
    painel: true,
    resumo: true
  };
  descartarVoz();
  pintarFim(sessao.fim);
}

export function pintarCenaFala(sessao, cfg) {
  if (!sessao || sessao.concluido) return cfg.aoLista();
  calar();
  limparTela();
  window.scrollTo(0, 0);
  definirTelaAtiva(cfg.rota);
  registrarRota(cfg.rota);
  const cena = sessao.cena;
  const rodada = cena.rodadas[sessao.i];
  const campo = campoResposta('Escreva em inglês...');
  const ouvirNpc = () => falar(rodada.npc.en);
  app.innerHTML = '';
  const miolo = [
    topoVoltar(cena.emoji + ' ' + cena.titulo, cfg.aoLista),
    h('div', { class: 'revisao-sub', role: 'status', 'aria-live': 'polite' }, cfg.rotulo(sessao)),
    h('div', { class: 'fala fala-npc' },
      h('div', { class: 'fala-en', lang: 'en' }, rodada.npc.en),
      h('div', { class: 'fala-pt' }, rodada.npc.pt)
    )
  ];
  if (sessao.feedback) {
    campo.status.textContent = '';
    miolo.push(cartaoTutor(sessao.feedback));
    miolo.push(barraModelo(sessao.feedback.melhor, campo.status));
    miolo.push(campo.status);
    miolo.push(h('button', {
      class: 'btn btn-verde',
      type: 'button',
      onclick() {
        if (sessao.i + 1 >= cena.rodadas.length) cfg.aoConcluir();
        else {
          descartarVoz();
          sessao.i++;
          sessao.feedback = null;
          cfg.repintar();
        }
      }
    }, sessao.i + 1 >= cena.rodadas.length ? 'CONCLUIR' : 'PRÓXIMA'));
  } else {
    if (rodada.segundos) {
      miolo.push(h('div', {
        class: 'cronometro-demo',
        'data-cronometro-demo': '1',
        role: 'timer',
        'aria-label': 'Tempo da fala'
      }, formatarMinuto(rodada.segundos)));
      miolo.push(h('p', { class: 'ia-aviso' }, 'Um minuto para apresentar. Quando zerar, ainda dá para enviar.'));
    }
    miolo.push(h('p', { class: 'sombra-frase' }, rodada.missao));
    miolo.push(barraGravar(campo.status));
    miolo.push(campo.status, campo.mic, campo.entrada);
    const verificar = h('button', { class: 'btn btn-verde', type: 'button', disabled: true }, 'VERIFICAR');
    campo.entrada.addEventListener('input', () => {
      verificar.disabled = !campo.entrada.value.trim();
    });
    const enviar = async () => {
      if (!campo.entrada.value.trim() || sessao.feedback) return;
      await finalizarGravacao();
      const aval = cfg.avaliar(rodada, campo.entrada.value);
      sessao.notas.push(aval.nota);
      if (aval.ok) {
        sessao.acertos++;
        sons.acerto();
      } else {
        sons.erro();
        sessao.erros.push({ en: aval.melhor, pt: rodada.missao });
      }
      sessao.feedback = aval;
      cfg.repintar();
    };
    campo.entrada.addEventListener('keydown', e => {
      if (e.key === 'Enter') enviar();
    });
    verificar.addEventListener('click', () => { enviar(); });
    miolo.push(verificar);
    timerDeTela(ouvirNpc, 280);
  }
  app.append(h('div', {}, miolo));
  ligarTeclasDaFala();
  focarTela();
  if (!sessao.feedback) campo.entrada.focus();
  if (!sessao.feedback && rodada.segundos) ligarCronometroDemo(rodada.segundos);
}

export function subCena(miolo) {
  return `Duas falas: ${miolo}. A frase modelo só aparece depois.`;
}

export function listarCena(rota, titulo, aviso, lista, abrir, zerar) {
  zerar(null);
  telaListaFala(rota, titulo, aviso, preferirNivel(lista, estado.nivelFala), abrir);
}

export function abrirCenaLista(id, porId, guardar, pintar, aoLista) {
  const cena = porId(id);
  if (!cena) return aoLista();
  descartarVoz();
  guardar(novaCena(cena));
  pintar();
}

export function pintarCenaLista(sessao, cfg) {
  pintarCenaFala(sessao, {
    rota: cfg.rota,
    aoLista: cfg.aoLista,
    repintar: cfg.repintar,
    avaliar: cfg.avaliar,
    rotulo: cfg.rotulo || rotuloCall,
    aoConcluir: () => concluirCena(sessao, cfg.registrar, {
      xpBase: cfg.xpBase ?? 10,
      xpAcerto: cfg.xpAcerto ?? 8,
      titulo: cfg.tituloFim,
      destino: cfg.aoLista,
      sub: cfg.sub
    })
  });
}

export function rotuloCall(s) {
  const etapa = s.cena.rodadas[s.i].etapa;
  const fala = `Fala ${s.i + 1} de ${s.cena.rodadas.length}`;
  return etapa ? `${etapa} · ${fala} · ${s.cena.nivel}` : `${fala} · ${s.cena.nivel}`;
}

export function telaListaFala(rota, titulo, aviso, lista, abrir) {
  calar();
  limparTela();
  descartarVoz();
  window.scrollTo(0, 0);
  definirTelaAtiva(rota);
  registrarRota(rota);
  app.innerHTML = '';
  app.append(
    topoVoltar(titulo, () => voltarTela(telaConversa)),
    h('p', { class: 'ia-aviso' }, aviso),
    ...lista.map(c => cartaoComNivel(c, c.onde, () => abrir(c.id)))
  );
  focarTela();
}

export function formatarMinuto(total) {
  const n = Math.max(0, Number(total) || 0);
  return `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`;
}

function ligarCronometroDemo(segundos) {
  clearInterval(intervaloDemo);
  let resta = Math.max(0, Number(segundos) || 0);
  const el = document.querySelector('[data-cronometro-demo]');
  const pintar = () => {
    if (el) el.textContent = formatarMinuto(resta);
  };
  pintar();
  if (resta <= 0) return;
  definirIntervaloDemo(setInterval(() => {
    resta -= 1;
    if (resta <= 0) {
      clearInterval(intervaloDemo);
      definirIntervaloDemo(null);
      if (el) el.textContent = '0:00';
      return;
    }
    pintar();
  }, 1000));
}
