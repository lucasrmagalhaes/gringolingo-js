// Peças das telas de fala: topo, campo com microfone, gravação, teclado, tutor e a tela de fim.

import { estado, statusDaSync } from './game.js';
import { falar } from './audio.js';
import { temFala } from './exercises.js';
import { montarSessao } from './fluencia.js';
import { podeGravar, urlDaGravacao, soltarUrl, LIMITE_GRAVACAO_MS, rotuloGravacao } from './voz.js';
import { h } from './util.js';
import { app, semRede, atalhosAtivos, profundidade, recAtivo, pararReconhecimento, limparTela, voltarTela, focarTela, calar, definirRecAtivo, definirMostrarResultado, definirTelaAtiva, definirAtalhosAtivos } from './nucleo.js';
import { telaPainel, telaResumo } from './telas-painel.js';
import { telaConversa } from './telas-conversa.js';

export function reconhecerFala(status, entrada) {
  const Reconhecedor = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Reconhecedor) {
    status.textContent = 'Este navegador não escuta o microfone. Escreva a frase.';
    entrada.focus();
    return;
  }
  pararReconhecimento();
  let rec;
  try {
    rec = new Reconhecedor();
  } catch {
    status.textContent = 'O microfone não abriu. Escreva a frase no lugar.';
    entrada.focus();
    return;
  }
  definirRecAtivo(rec);
  rec.lang = 'en-US';
  rec.maxAlternatives = 3;
  rec.interimResults = false;
  status.textContent = 'Ouvindo… fale agora.';
  rec.onresult = ev => {
    const alts = [...ev.results[0]].map(r => r.transcript).filter(Boolean);
    const ouvido = alts[0] || '';
    entrada.value = entrada.dataset.acrescentar && entrada.value.trim()
      ? `${entrada.value.trim()} ${ouvido}`.trim()
      : ouvido;
    entrada.dispatchEvent(new Event('input', { bubbles: true }));
    status.textContent = alts.length > 1 ? 'Peguei. Se não ficou certo, edite e verifique.' : 'Peguei. Confira e verifique.';
    entrada.focus();
  };
  rec.onerror = () => {
    status.textContent = 'Não consegui ouvir. Escreva a frase no lugar.';
    entrada.focus();
  };
  rec.onend = () => {
    if (recAtivo === rec) definirRecAtivo(null);
  };
  try {
    rec.start();
  } catch {
    if (recAtivo === rec) definirRecAtivo(null);
    status.textContent = 'O microfone não abriu. Escreva a frase no lugar.';
    entrada.focus();
  }
}

export function chipSync() {
  const status = statusDaSync({ online: !semRede });
  const rotulo = status === 'offline' ? 'Offline' : status === 'pendente' ? 'Pendente' : '';
  const aria = status === 'offline'
    ? 'Progresso offline neste aparelho'
    : status === 'pendente'
      ? 'Progresso pendente de envio'
      : 'Progresso sincronizado';
  return h('div', {
    class: 'status-sync ' + status,
    role: 'status',
    'aria-label': aria,
    title: aria
  },
    h('span', { class: 'status-ponto', 'aria-hidden': 'true' }),
    rotulo ? h('span', { class: 'status-rotulo' }, rotulo) : ''
  );
}

export function topoVoltar(titulo, aoVoltar) {
  return h('div', { class: 'topo' },
    h('button', { class: 'pilula btn-perfil', type: 'button', 'aria-label': 'Voltar', onclick: aoVoltar }, '← Voltar'),
    h('div', { class: 'espaco' }),
    chipSync(),
    h('div', { class: 'logo logo-tela', role: 'heading', 'aria-level': '1' }, titulo)
  );
}

export function campoResposta(placeholder) {
  const entrada = h('input', {
    class: 'entrada',
    type: 'text',
    lang: 'en',
    autocomplete: 'off',
    autocapitalize: 'off',
    spellcheck: 'false',
    placeholder,
    'aria-label': placeholder
  });
  const status = h('div', { class: 'ia-aviso', role: 'status' }, temFala
    ? 'Toque em Falar ou escreva a resposta.'
    : 'Sem microfone neste navegador. Escreva a resposta.');
  const mic = temFala
    ? h('button', { class: 'btn btn-branco', type: 'button', onclick: () => reconhecerFala(status, entrada) }, 'FALAR')
    : '';
  return { entrada, status, mic };
}

export function cartaoTutor(aval) {
  const partes = [];
  if (aval.ok && !aval.quase) {
    partes.push(h('div', { class: 'nivel-titulo' }, 'Muito bem!'));
  } else if (aval.quase) {
    partes.push(h('div', { class: 'nivel-titulo' }, 'Quase. Vale, com um aviso.'));
  } else {
    partes.push(h('div', { class: 'nivel-titulo' }, aval.tutor?.titulo || 'Ainda não'));
  }
  if (aval.tutor?.porque) partes.push(h('p', {}, aval.tutor.porque));
  if (aval.tutor?.dica) partes.push(h('div', { class: 'feedback-nota' }, '💡 ' + aval.tutor.dica));
  if (!aval.ok || aval.quase) {
    partes.push(h('p', {}, 'Melhor jeito: ', h('strong', { lang: 'en' }, aval.melhor)));
  }
  return h('div', { class: 'card', role: 'status', 'data-foco': '1' }, partes);
}

export function pintarFim(fim) {
  if (!fim) return telaConversa();
  definirMostrarResultado(() => pintarFim(fim));
  calar();
  limparTela();
  window.scrollTo(0, 0);
  definirTelaAtiva('resultado');
  history.replaceState({ tela: 'resultado', prof: profundidade }, '');
  const badges = fim.evento?.badges ?? [];
  const missoes = fim.evento?.missoes ?? [];
  app.innerHTML = '';
  app.append(h('div', { class: 'resultado' },
    h('h1', {}, fim.titulo),
    h('p', {}, fim.sub),
    h('div', { class: 'nota-grande' }, String(fim.nota)),
    h('div', { class: 'pilula' }, `⭐ +${fim.xp} XP`),
    fim.evento?.subiuNivel ? h('p', {}, `Você virou ${fim.evento.subiuNivel.titulo}!`) : '',
    missoes.length ? h('div', { class: 'card' },
      h('div', { class: 'nivel-titulo' }, 'Missão cumprida!'),
      ...missoes.map(m => h('div', {}, `${m.emoji} ${m.titulo}`))
    ) : '',
    badges.length ? h('div', { class: 'card' },
      h('div', { class: 'nivel-titulo' }, 'Conquista nova!'),
      ...badges.map(b => h('div', {}, `${b.emoji} ${b.nome}`))
    ) : '',
    fim.extra || '',
    fim.resumo ? h('button', { class: 'btn btn-branco', type: 'button', onclick: telaResumo }, 'RESUMO DA SEMANA') : '',
    fim.painel ? h('button', { class: 'btn btn-branco', type: 'button', onclick: telaPainel }, 'PAINEL DA FALA') : '',
    h('button', {
      class: 'btn btn-verde',
      type: 'button',
      onclick() {
        voltarTela(fim.destino || telaConversa);
      }
    }, 'CONTINUAR')
  ));
  focarTela();
}

let gravacaoUrl = null;
let gravadorAtivo = null;
let vozTimer = null;
let vozGeracao = 0;

export function cartaoComNivel(item, sub, onclick) {
  return h('button', { class: 'card revisao', type: 'button', onclick },
    h('span', { class: 'revisao-emoji' }, item.emoji || '💬'),
    h('div', { class: 'revisao-textos' },
      h('div', { class: 'revisao-titulo' }, item.titulo),
      h('div', { class: 'revisao-sub' }, sub)
    ),
    h('span', { class: 'pilula' }, item.nivel)
  );
}

export function filaAdaptada(lista, id, porId) {
  const ordenada = montarSessao(lista, estado.nivelFala, lista.length);
  if (!id) return ordenada.slice(0, 4);
  const escolhido = porId(id);
  if (!escolhido) return ordenada.slice(0, 4);
  return [escolhido, ...ordenada.filter(item => item.id !== escolhido.id)].slice(0, 4);
}

export function fecharNota(notas) {
  return notas.length ? Math.round(notas.reduce((s, n) => s + n, 0) / notas.length) : 0;
}

export function ligarTeclasDaFala() {
  if (atalhosAtivos) document.removeEventListener('keydown', atalhosAtivos);
  definirAtalhosAtivos(e => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.repeat) return;
    const tag = document.activeElement?.tagName;
    const digitando = tag === 'INPUT' || tag === 'TEXTAREA';
    if (e.key === 'Escape') {
      const voltar = document.querySelector('.topo button');
      if (voltar) {
        e.preventDefault();
        voltar.click();
      }
      return;
    }
    if (e.key === 'Enter' && !digitando) {
      const seguir = document.querySelector('#app .btn-verde:not(:disabled)');
      if (seguir) {
        e.preventDefault();
        seguir.click();
      }
      return;
    }
    if (digitando) return;
    const n = Number(e.key);
    if (n >= 1 && n <= 9) {
      const opcao = document.querySelectorAll('#app .opcoes .opcao')[n - 1];
      if (opcao) {
        e.preventDefault();
        opcao.click();
      }
    }
  });
  document.addEventListener('keydown', atalhosAtivos);
}

export function descartarVoz() {
  vozGeracao++;
  if (vozTimer) {
    clearTimeout(vozTimer);
    vozTimer = null;
  }
  const rec = gravadorAtivo;
  gravadorAtivo = null;
  if (rec) {
    try { rec.stream?.getTracks().forEach(trilha => trilha.stop()); } catch {}
    try { if (rec.state !== 'inactive') rec.stop(); } catch {}
  }
  gravacaoUrl = soltarUrl(gravacaoUrl);
}

export function finalizarGravacao() {
  const rec = gravadorAtivo;
  if (!rec || rec.state === 'inactive') return Promise.resolve();
  return new Promise(resolve => {
    rec.addEventListener('stop', () => resolve(), { once: true });
    try { rec.stop(); } catch { resolve(); }
  });
}

function tocarGravacao(status) {
  if (!gravacaoUrl) {
    status.textContent = 'Grave uma tentativa para ouvir a sua voz.';
    return;
  }
  const audio = new Audio(gravacaoUrl);
  audio.play().catch(() => {
    status.textContent = 'Não consegui tocar a gravação.';
  });
}

function pintarBotaoGravacao(botao, gravando) {
  const rotulo = gravando ? rotuloGravacao(true) : rotuloGravacao(false);
  botao.textContent = rotulo.texto;
  botao.setAttribute('aria-pressed', rotulo.pressionado);
  botao.setAttribute('aria-label', rotulo.rotulo);
  return rotulo;
}

async function comecarGravacao(botao, status) {
  if (gravadorAtivo && gravadorAtivo.state === 'recording') {
    await finalizarGravacao();
    return;
  }
  if (!podeGravar()) {
    status.textContent = 'Este navegador não grava áudio. Dá para escrever e ouvir o modelo.';
    return;
  }
  const geracao = vozGeracao;
  let stream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  } catch {
    if (geracao !== vozGeracao) return;
    status.textContent = 'O microfone não abriu. Dá para escrever e ouvir o modelo.';
    return;
  }
  if (geracao !== vozGeracao) {
    stream.getTracks().forEach(trilha => trilha.stop());
    return;
  }
  let rec;
  try {
    const mime = typeof MediaRecorder.isTypeSupported === 'function' && MediaRecorder.isTypeSupported('audio/webm')
      ? 'audio/webm'
      : '';
    rec = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
  } catch {
    stream.getTracks().forEach(trilha => trilha.stop());
    status.textContent = 'Não deu para gravar neste aparelho.';
    return;
  }
  const pedacos = [];
  rec.ondataavailable = ev => { if (ev.data?.size) pedacos.push(ev.data); };
  rec.onstop = () => {
    stream.getTracks().forEach(trilha => trilha.stop());
    if (geracao !== vozGeracao) return;
    gravadorAtivo = null;
    if (vozTimer) {
      clearTimeout(vozTimer);
      vozTimer = null;
    }
    const blob = new Blob(pedacos, { type: rec.mimeType || 'audio/webm' });
    const parado = rotuloGravacao(false);
    pintarBotaoGravacao(botao, false);
    if (!blob.size) {
      status.textContent = 'Não deu para gravar.';
      return;
    }
    gravacaoUrl = soltarUrl(gravacaoUrl);
    gravacaoUrl = urlDaGravacao(blob);
    status.textContent = parado.aviso;
  };
  gravadorAtivo = rec;
  rec.start();
  const gravando = rotuloGravacao(true);
  pintarBotaoGravacao(botao, true);
  status.textContent = gravando.aviso;
  vozTimer = setTimeout(() => {
    if (gravadorAtivo === rec && rec.state === 'recording') rec.stop();
  }, LIMITE_GRAVACAO_MS);
}

export function barraGravar(status) {
  if (!podeGravar()) {
    return h('p', { class: 'ia-aviso' }, 'Este navegador não grava áudio. Dá para escrever e ouvir o modelo depois.');
  }
  const botao = h('button', {
    class: 'btn btn-branco',
    type: 'button',
    'aria-pressed': rotuloGravacao(false).pressionado,
    'aria-label': rotuloGravacao(false).rotulo
  }, rotuloGravacao(false).texto);
  botao.addEventListener('click', () => { comecarGravacao(botao, status); });
  return h('div', {},
    h('p', { class: 'ia-aviso' }, 'Grave a tentativa para comparar com o modelo. O áudio fica só nesta tela.'),
    botao
  );
}

export function barraModelo(frase, status) {
  return h('div', { class: 'fila-botoes' },
    h('button', {
      class: 'btn btn-branco',
      type: 'button',
      disabled: !gravacaoUrl,
      onclick: () => tocarGravacao(status)
    }, 'MINHA VOZ'),
    h('button', { class: 'btn btn-branco', type: 'button', onclick: () => falar(frase) }, 'MODELO')
  );
}
