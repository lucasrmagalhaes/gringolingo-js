// Revisões curtas: pontos fracos, minha lista, escuta, verbos e o relâmpago.

import { VERBOS, SUJEITOS } from './data.js';
import { mascote } from './mascote.js';
import { estado, itensAprendidos, itensVencidos, registrarRelampago, itensNaCaixa, palavrasFracas, resumoPadroes } from './game.js';
import { sons, temTts } from './audio.js';
import { gerarExercicios, gerarEscuta, gerarVerbos, exercicioFacil, montarExercicio, temFala } from './exercises.js';
import { h, aleatorio } from './util.js';
import { itensFavoritos } from './game.js';
import { app, sessao, intervaloRelampago, timerDeTela, limparTela, registrarRota, voltarTela, pedirSaidaDaLicao, focarTela, definirSessao, definirTelaAtiva, definirIntervaloRelampago, definirMostrarResultado } from './nucleo.js';
import { palavrasNovas, semApresentacoes, iniciarRevisao, palcoDoExercicio, classeDoPalco, telaExercicio, anotarDeslize } from './telas-licao.js';
import { overlayNivel, confete } from './telas-resultado.js';
import { telaPontosFracos } from './telas-perfil.js';
import { telaInicial } from './telas-inicio.js';

export function botaoPontosFracos() {
  const fracos = palavrasFracas(itensAprendidos());
  const padroes = resumoPadroes(1);
  if (!fracos.length && !padroes.length) return '';
  const topo = fracos[0];
  const sub = topo
    ? `${fracos.length} palavra${fracos.length > 1 ? 's' : ''} para reforçar. A que mais volta: ${topo.item.en}.`
    : 'Padrões de erro que mais voltam, cada um com um treino.';
  return h('button', { class: 'card revisao pontos-fracos', type: 'button', onclick: telaPontosFracos },
    h('span', { class: 'revisao-emoji' }, '🧭'),
    h('div', { class: 'revisao-textos' },
      h('div', { class: 'revisao-titulo' }, 'Pontos fracos'),
      h('div', { class: 'revisao-sub' }, sub)
    ),
    h('span', { class: 'revisao-seta' }, '›')
  );
}

export function iniciarPontosFracos() {
  const aprendidos = itensAprendidos();
  const fracos = palavrasFracas(aprendidos);
  const itens = fracos.slice(0, 8).map(f => f.item);
  if (!itens.length) return;
  const fila = gerarExercicios(itens, aprendidos, Math.min(8, Math.max(4, itens.length * 2)));
  definirSessao({
    tipo: 'revisao', pool: aprendidos, fila, itens,
    idx: 0, planejados: fila.length, acertos: 0, respostas: 0,
    xp: 0, combo: 0, comboMax: 0, erros: [], resultados: new Map(), deslizes: []
  });
  telaExercicio();
}

export function botaoMinhaLista() {
  const favoritas = itensFavoritos();
  if (!favoritas.length) return '';
  return h('button', { class: 'card revisao minha-lista', type: 'button', onclick: iniciarMinhaLista },
    h('span', { class: 'revisao-emoji' }, '⭐'),
    h('div', { class: 'revisao-textos' },
      h('div', { class: 'revisao-titulo' }, 'Minha Lista'),
      h('div', { class: 'revisao-sub' }, `${favoritas.length} palavra${favoritas.length > 1 ? 's' : ''} que você separou. Bora treinar?`)
    ),
    h('span', { class: 'revisao-seta' }, '⚡')
  );
}

function iniciarMinhaLista() {
  const favoritas = itensFavoritos();
  if (!favoritas.length) return;
  const pool = [...favoritas, ...itensAprendidos()];
  const alvo = favoritas.slice().sort((a, b) => {
    const ax = estado.itens[a.en]?.proxima ?? '';
    const bx = estado.itens[b.en]?.proxima ?? '';
    return ax < bx ? -1 : ax > bx ? 1 : 0;
  }).slice(0, 8);
  const fila = gerarExercicios(alvo, pool, Math.min(8, alvo.length * 2), palavrasNovas(alvo));
  definirSessao({
    tipo: 'revisao', pool, fila, itens: alvo,
    idx: 0, planejados: semApresentacoes(fila), acertos: 0, respostas: 0,
    xp: 0, combo: 0, comboMax: 0, erros: [], resultados: new Map()
  });
  telaExercicio();
}

export function botaoEscuta() {
  if (itensAprendidos().length < 4) return '';
  if (!temTts) {
    return h('div', { class: 'card revisao escuta-off' },
      h('span', { class: 'revisao-emoji' }, '👂'),
      h('div', { class: 'revisao-textos' },
        h('div', { class: 'revisao-titulo' }, 'Escuta'),
        h('div', { class: 'revisao-sub' }, 'Este aparelho não tem voz em inglês. A escuta volta quando a voz existir.')
      )
    );
  }
  const recorde = estado.stats.recordeEscuta ?? 0;
  const sub = temFala
    ? 'Ouça a frase e escreva, ou repita no microfone.'
    : 'Ouça a frase e escreva. Sem microfone neste navegador.';
  return h('button', { class: 'card revisao escuta-atalho', type: 'button', onclick: iniciarEscuta },
    h('span', { class: 'revisao-emoji' }, '👂'),
    h('div', { class: 'revisao-textos' },
      h('div', { class: 'revisao-titulo' }, 'Escuta'),
      h('div', { class: 'revisao-sub' }, recorde ? `${sub} Recorde: ${recorde} acertos.` : sub)
    ),
    h('span', { class: 'revisao-seta' }, '🔊')
  );
}

function iniciarEscuta() {
  if (!temTts) return;
  const aprendidos = itensAprendidos();
  if (aprendidos.length < 4) return;
  const saldo = new Map(palavrasFracas(aprendidos).map(f => [f.item.en, f.saldo]));
  const vencidos = new Set(itensVencidos().map(i => i.en));
  const ordenados = [...aprendidos].sort((a, b) => {
    const vence = (vencidos.has(b.en) ? 1 : 0) - (vencidos.has(a.en) ? 1 : 0);
    if (vence) return vence;
    return (saldo.get(b.en) ?? 0) - (saldo.get(a.en) ?? 0);
  });
  const itens = ordenados.slice(0, 6);
  const fila = gerarEscuta(itens, Math.min(6, Math.max(4, itens.length)));
  definirSessao({
    tipo: 'escuta', pool: aprendidos, fila, itens,
    idx: 0, planejados: fila.length, acertos: 0, respostas: 0,
    xp: 0, combo: 0, comboMax: 0, erros: [], resultados: new Map(), deslizes: []
  });
  telaExercicio();
}

export function iniciarCaixa(indice) {
  const itens = itensNaCaixa(indice).slice(0, 8);
  if (!itens.length) return;
  const pool = itensAprendidos();
  const fila = gerarExercicios(itens, pool, Math.min(8, Math.max(4, itens.length)));
  definirSessao({
    tipo: 'revisao', pool, fila, itens,
    idx: 0, planejados: fila.length, acertos: 0, respostas: 0,
    xp: 0, combo: 0, comboMax: 0, erros: [], resultados: new Map(), deslizes: []
  });
  telaExercicio();
}

export function botaoRelampago() {
  if (itensAprendidos().length < 8) return '';
  const recorde = estado.stats.recordeRelampago ?? 0;
  return h('button', { class: 'card revisao relampago-atalho', type: 'button', onclick: iniciarRelampago },
    h('span', { class: 'revisao-emoji' }, '⚡'),
    h('div', { class: 'revisao-textos' },
      h('div', { class: 'revisao-titulo' }, 'Relâmpago'),
      h('div', { class: 'revisao-sub' }, recorde
        ? `60 segundos de respostas rápidas. Seu recorde é ${recorde}`
        : '60 segundos de respostas rápidas. Quantas você acerta?')
    ),
    h('span', { class: 'revisao-seta' }, '⏱️')
  );
}

export function botaoVerbos() {
  if (!estado.licoes.b1) return '';
  return h('button', { class: 'card revisao verbos-atalho', type: 'button', onclick: iniciarVerbos },
    h('span', { class: 'revisao-emoji' }, '🔤'),
    h('div', { class: 'revisao-textos' },
      h('div', { class: 'revisao-titulo' }, 'Oficina de Verbos'),
      h('div', { class: 'revisao-sub' }, 'Treine o -s da terceira pessoa: he works, she studies…')
    ),
    h('span', { class: 'revisao-seta' }, '⚡')
  );
}

export function iniciarVerbos() {
  const fila = gerarVerbos(VERBOS, SUJEITOS, 10);
  definirSessao({
    tipo: 'revisao', verbos: true, pool: fila.map(f => f.item), fila, itens: [],
    idx: 0, planejados: fila.length, acertos: 0, respostas: 0,
    xp: 0, combo: 0, comboMax: 0, erros: [], resultados: new Map()
  });
  telaExercicio();
}

function iniciarRelampago() {
  const aprendidos = itensAprendidos();
  definirSessao({
    tipo: 'relampago', pool: aprendidos, itens: aprendidos,
    fila: [], idx: 0, planejados: 0, acertos: 0, respostas: 0,
    xp: 0, combo: 0, comboMax: 0, erros: [], resultados: new Map(),
    fim: Date.now() + 60000
  });
  telaRelampago();
}

function telaRelampago() {
  limparTela();
  window.scrollTo(0, 0);
  definirTelaAtiva('licao');
  registrarRota('licao');
  const s = sessao;
  const item = aleatorio(s.pool);
  const ex = exercicioFacil(item, s.pool);
  const barra = h('div', { class: 'progresso barra-licao barra-tempo' }, h('div', { style: 'width:100%' }));
  const placar = h('div', { class: 'combo' }, '⚡ ' + s.acertos);
  const areaEx = h('div', { class: 'area-exercicio ' + classeDoPalco(ex) });
  areaEx.append(palcoDoExercicio(ex));
  app.innerHTML = '';
  app.append(
    h('div', { class: 'licao-topo' },
      h('button', {
        class: 'fechar', type: 'button', 'aria-label': 'Sair',
        onclick: () => pedirSaidaDaLicao(() => voltarTela())
      }, '✖'),
      barra,
      placar
    ),
    areaEx
  );
  const ctrl = montarExercicio(ex, {
    aoMudar() {},
    aoAuto() {},
    aoEnter() {}
  });
  areaEx.append(ctrl.el);
  const responder = (botao) => {
    if (s.encerrado) return;
    const res = ctrl.corrigir();
    s.respostas++;
    const anterior = s.resultados.get(item.en);
    s.resultados.set(item.en, { en: item.en, acertou: (anterior ? anterior.acertou : true) && res.correto });
    if (res.correto) {
      s.acertos++;
      s.combo++;
      s.comboMax = Math.max(s.comboMax, s.combo);
      if (s.combo % 5 === 0) s.fim += 5000;
      sons.acerto();
    } else {
      s.combo = 0;
      sons.erro();
    }
    anotarDeslize(s, item, res);
    if (res.tutor && (!res.correto || res.quase)) {
      areaEx.append(h('div', { class: 'feedback-nota relampago-dica', role: 'status' },
        h('strong', {}, res.tutor.titulo + '. '),
        res.tutor.porque
      ));
    }
    const pausa = res.correto && !res.quase ? 260 : 1800;
    timerDeTela(() => {
      if (!s.encerrado) telaRelampago();
    }, pausa);
  };
  areaEx.querySelectorAll('.opcao').forEach(botao => {
    botao.addEventListener('click', () => responder(botao), { once: true });
  });
  const entrada = areaEx.querySelector('.entrada');
  if (entrada) {
    entrada.addEventListener('keydown', e => {
      if (e.key === 'Enter' && entrada.value.trim() && !entrada.disabled) responder();
    });
  }
  definirIntervaloRelampago(setInterval(() => {
    const restante = Math.max(0, s.fim - Date.now());
    barra.firstElementChild.style.width = Math.min(100, restante / 60000 * 100) + '%';
    if (restante <= 0) {
      clearInterval(intervaloRelampago);
      definirIntervaloRelampago(null);
      s.encerrado = true;
      finalizarRelampago();
    }
  }, 100));
}

function finalizarRelampago() {
  const s = sessao;
  const recordeAntes = estado.stats.recordeRelampago ?? 0;
  const novoRecorde = s.acertos > recordeAntes;
  s.xp = Math.min(25, s.acertos * 2);
  const evento = registrarRelampago({
    acertos: s.acertos, respostas: s.respostas, comboMax: s.comboMax, xp: s.xp,
    agendamentos: [...s.resultados.values()],
    deslizes: s.deslizes ?? []
  });
  telaFimRelampago(s, evento, recordeAntes, novoRecorde);
}

function telaFimRelampago(s, evento, recordeAntes, novoRecorde, deVolta = false) {
  definirMostrarResultado(() => telaFimRelampago(s, evento, recordeAntes, novoRecorde, true));
  limparTela();
  definirTelaAtiva('resultado');
  registrarRota('resultado');
  app.innerHTML = '';
  app.append(
    h('div', { class: 'resultado' },
      h('div', { class: 'emojao mascote-festa' }, mascote(novoRecorde ? 'coroa' : 'feliz', 132)),
      h('h1', {}, novoRecorde ? 'Novo recorde!' : 'Tempo esgotado!'),
      h('div', { class: 'resultado-frase' }, novoRecorde
        ? `Você bateu seu recorde anterior de ${recordeAntes} acertos`
        : `Seu recorde continua sendo ${Math.max(recordeAntes, s.acertos)}`),
      h('div', { class: 'pilulas-stats' },
        h('div', { class: 'pilula' }, `⚡ ${s.acertos} acertos`),
        h('div', { class: 'pilula' }, `🎯 ${s.respostas ? Math.round(s.acertos / s.respostas * 100) : 0}%`),
        h('div', { class: 'pilula' }, `⭐ +${s.xp} XP`),
        evento.streakNovo ? h('div', { class: 'pilula pop destaque' }, `🔥 ${evento.streakNovo} dias seguidos!`) : '',
        evento.bateuMeta ? h('div', { class: 'pilula pop destaque' }, '🎯 Meta do dia batida!') : ''
      ),
      evento.badges?.length ? h('div', { class: 'novas-badges' },
        h('div', { class: 'secao-titulo' }, '🏅 Conquista nova!'),
        h('div', { class: 'badges-grid centrada' }, evento.badges.map(b => h('div', { class: 'badge-card nova' },
          h('div', { class: 'badge-emoji' }, b.emoji),
          h('div', { class: 'badge-nome' }, b.nome)
        )))
      ) : '',
      h('div', { class: 'resultado-botoes' },
        h('button', { class: 'btn btn-branco', type: 'button', onclick: iniciarRelampago }, 'DE NOVO'),
        h('button', { class: 'btn btn-verde', type: 'button', onclick: () => telaInicial() }, 'CONTINUAR')
      )
    )
  );
  if (!deVolta) {
    if (novoRecorde) confete();
    sons.fanfarra();
    if (evento.subiuNivel) timerDeTela(() => overlayNivel(evento.subiuNivel), 900);
  }
  focarTela();
}

export function botaoRevisao() {
  if (itensAprendidos().length === 0) return '';
  const vencidas = itensVencidos().length;
  return h('button', { class: 'card revisao' + (vencidas ? ' revisao-vencida' : ''), type: 'button', onclick: iniciarRevisao },
    h('span', { class: 'revisao-emoji' }, '🧠'),
    h('div', { class: 'revisao-textos' },
      h('div', { class: 'revisao-titulo' }, 'Revisão Turbo'),
      h('div', { class: 'revisao-sub' }, vencidas
        ? `${vencidas} palavra${vencidas > 1 ? 's' : ''} vencendo hoje. Hora de fixar 📅`
        : 'Tudo em dia! Treino surpresa com o que você já sabe ✅')
    ),
    h('span', { class: 'revisao-seta' }, vencidas ? '⚡' : '✨')
  );
}
