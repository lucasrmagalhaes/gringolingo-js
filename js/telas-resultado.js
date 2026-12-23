// Fim da lição, chefão perdido, subida de nível, confete e o desafio por link.

import { UNIDADES, MASCOTE, HISTORIAS } from './data.js';
import { mascote } from './mascote.js';
import { registrarEvento } from './metricas.js';
import { estado, registrarLicao, registrarRevisao, registrarEscuta } from './game.js';
import { sons } from './audio.js';
import { ROTULOS } from './dicas.js';
import { h, aleatorio } from './util.js';
import { app, sessao, desafioAtivo, CHAVE_DESAFIO, timerDeTela, limparTela, registrarRota, reduzirMovimento, definirMostrarResultado, definirTelaAtiva, definirDesafioAtivo } from './nucleo.js';
import { iniciarLicaoVocab, atualizarItensExtras } from './telas-dicionario.js';
import { iniciarHistoria, iniciarChefao, iniciarLicao } from './telas-licao.js';
import { telaInicial } from './telas-inicio.js';

export function finalizar(derrotado) {
  const s = sessao;
  if (s.chefao && derrotado) {
    telaChefaoPerdido(s);
    return;
  }
  const precisao = s.planejados ? Math.round(s.acertos / s.planejados * 100) : 100;
  const perfeita = s.acertos === s.planejados;
  const falhas = Math.max(0, s.planejados - s.acertos);
  const estrelas = falhas === 0 ? 3 : falhas <= 2 ? 2 : 1;
  s.xp += 20 + (perfeita ? 15 : 0);
  if (s.chefao) s.xp += 60;
  const agendamentos = s.verbos ? [] : [...s.resultados.values()];
  if (s.tipo === 'licao' && !s.chefao && !s.historia) {
    s.itens.forEach(i => {
      if (!s.resultados.has(i.en) && !estado.itens[i.en]) agendamentos.push({ en: i.en, acertou: true });
    });
  }
  let evento;
  if (s.tipo === 'escuta') {
    const errosEn = new Set(s.erros.map(e => e.en));
    evento = registrarEscuta({
      xp: s.xp, comboMax: s.comboMax, perfeita,
      acertos: s.acertos, respostas: s.planejados, agendamentos,
      acertadosEn: s.itens.filter(i => !errosEn.has(i.en)).map(i => i.en),
      deslizes: s.deslizes ?? []
    });
  } else if (s.tipo === 'licao') {
    evento = registrarLicao(s.licao.id, {
      estrelas, xp: s.xp, comboMax: s.comboMax, errosItens: s.erros,
      perfeita, acertos: s.acertos, respostas: s.planejados, agendamentos,
      deslizes: s.deslizes ?? []
    });
  } else {
    const errosEn = new Set(s.erros.map(e => e.en));
    evento = registrarRevisao({
      xp: s.xp, comboMax: s.comboMax, perfeita,
      acertos: s.acertos, respostas: s.planejados, agendamentos,
      acertadosEn: s.itens.filter(i => !errosEn.has(i.en)).map(i => i.en),
      deslizes: s.deslizes ?? []
    });
  }
  s.xp += evento.bonusMissoes;
  if (s.vocabLicao) atualizarItensExtras();
  registrarEvento('licao');
  telaResultado(estrelas, precisao, evento);
}

function repetirSessao(s) {
  if (s.vocabLicao) iniciarLicaoVocab(s.vocabLicao, s.vocabPool);
  else if (s.chefao) iniciarChefao(s.unidade);
  else if (s.historia) iniciarHistoria(s.unidade, s.historia);
  else iniciarLicao(s.unidade, s.licao);
}

function telaResultado(estrelas, precisao, evento, s = sessao, deVolta = false) {
  definirMostrarResultado(() => telaResultado(estrelas, precisao, evento, s, true));
  limparTela();
  window.scrollTo(0, 0);
  definirTelaAtiva('resultado');
  registrarRota('resultado');
  const novasBadges = evento.badges;
  app.innerHTML = '';
  const pilulaXp = h('div', { class: 'pilula' }, `⭐ +0 XP`);
  contarAte(pilulaXp, s.xp, valor => `⭐ +${valor} XP`);
  const stars = h('div', { class: 'estrelas-grandes' }, [1, 2, 3].map(n => {
    const sp = h('span', { class: 'anima' + (n <= estrelas ? ' ganha' : ''), style: `animation-delay:${0.3 + n * 0.25}s` }, '★');
    return sp;
  }));
  app.append(
    h('div', { class: 'resultado' },
      h('div', { class: 'emojao mascote-festa' }, mascote(estrelas === 3 ? 'coroa' : 'feliz', 132)),
      h('h1', {}, s.tipo === 'escuta' ? 'Escuta concluída!' : s.tipo === 'revisao' ? 'Revisão concluída!' : 'Lição concluída!'),
      h('div', { class: 'resultado-frase' }, aleatorio(MASCOTE.resultado[estrelas])),
      stars,
      h('div', { class: 'pilulas-stats' },
        pilulaXp,
        h('div', { class: 'pilula' }, `🎯 ${precisao}% de precisão`),
        h('div', { class: 'pilula' }, `⚡ combo x${s.comboMax}`),
        evento.streakNovo ? h('div', { class: 'pilula pop destaque' }, `🔥 ${evento.streakNovo} dias seguidos!`) : '',
        evento.bateuMeta ? h('div', { class: 'pilula pop destaque' }, '🎯 Meta do dia batida!') : '',
        evento.usouProtetor ? h('div', { class: 'pilula destaque' }, '🧊 Protetor salvou seu fogo!') : ''
      ),
      evento.missoes?.length ? h('div', { class: 'missoes-cumpridas' },
        h('div', { class: 'secao-titulo' }, '🎯 Missão cumprida!'),
        ...evento.missoes.map(m => h('div', { class: 'pilula' }, `${m.emoji} ${m.titulo} +${m.xp} XP`))
      ) : '',
      novasBadges.length ? h('div', { class: 'novas-badges' },
        h('div', { class: 'secao-titulo' }, '🏅 Conquista nova!'),
        h('div', { class: 'badges-grid centrada' },
          novasBadges.map(b => h('div', { class: 'badge-card nova' },
            h('div', { class: 'badge-emoji' }, b.emoji),
            h('div', { class: 'badge-nome' }, b.nome),
            h('div', { class: 'badge-desc' }, b.desc)
          ))
        )
      ) : '',
      cartaoPadroesSessao(s.deslizes),
      h('div', { class: 'resultado-botoes' },
        s.tipo === 'licao' && !s.chefao && !s.vocabLicao ? botaoDesafiar(s, estrelas) : '',
        estrelas < 3 && s.tipo === 'licao'
          ? h('button', {
            class: 'btn btn-branco',
            type: 'button',
            onclick: () => repetirSessao(s)
          }, 'TENTAR DE NOVO')
          : '',
        h('button', { class: 'btn btn-verde', type: 'button', onclick: telaInicial }, 'CONTINUAR')
      )
    )
  );
  if (!deVolta) coreografiaResultado(estrelas, evento);
}

function coreografiaResultado(estrelas, evento) {
  if (reduzirMovimento()) {
    sons.fanfarra();
    if (estrelas >= 2 || evento.subiuNivel) confete();
    if (evento.subiuNivel) overlayNivel(evento.subiuNivel);
    return;
  }
  const passos = [];
  for (let n = 1; n <= estrelas; n++) passos.push({ ms: 300 + n * 260, fn: () => sons.estrela(n) });
  passos.push({ ms: 300 + estrelas * 260 + 120, fn: () => { sons.fanfarra(); if (estrelas >= 2 || evento.subiuNivel) confete(); } });
  if (evento.subiuNivel) passos.push({ ms: 300 + estrelas * 260 + 900, fn: () => overlayNivel(evento.subiuNivel) });
  passos.forEach(p => timerDeTela(p.fn, p.ms));
}

function cartaoPadroesSessao(deslizes) {
  const erros = (deslizes ?? []).filter(d => d && !d.ok);
  if (!erros.length) return '';
  const cont = new Map();
  erros.forEach(d => {
    const atual = cont.get(d.tipo) ?? { tipo: d.tipo, n: 0 };
    atual.n += 1;
    cont.set(d.tipo, atual);
  });
  const top = [...cont.values()].sort((a, b) => b.n - a.n)[0];
  const nome = ROTULOS[top.tipo] ?? 'esse padrão';
  return h('div', { class: 'card resultado-dica' },
    h('div', { class: 'nivel-titulo' }, '🧭 Onde você tropeçou'),
    h('p', { class: 'dica-dia-corpo' }, `O padrão mais comum nesta rodada foi ${nome} (${top.n}). A revisão vai cobrar isso de novo.`)
  );
}

function botaoDesafiar(s, estrelas) {
  const botao = h('button', { class: 'btn btn-branco', type: 'button' }, '🎯 DESAFIAR');
  const avisar = texto => {
    botao.textContent = texto;
    timerDeTela(() => {
      botao.textContent = '🎯 DESAFIAR';
    }, 2500);
  };
  botao.addEventListener('click', async () => {
    const url = linkDoDesafio(s, estrelas);
    const texto = `Acertei ${s.acertos} de ${s.planejados} em "${s.licao.titulo}" no GringoLingo 🦜 Consegue bater?`;
    try {
      if (navigator.share) await navigator.share({ text: texto, url });
      else {
        await navigator.clipboard.writeText(texto + ' ' + url);
        avisar('✅ LINK COPIADO');
      }
    } catch (e) {
      if (e?.name !== 'AbortError') avisar('❌ NÃO ROLOU. TENTA DE NOVO');
    }
  });
  return botao;
}

function telaChefaoPerdido(s, deVolta = false) {
  definirMostrarResultado(() => telaChefaoPerdido(s, true));
  limparTela();
  window.scrollTo(0, 0);
  definirTelaAtiva('resultado');
  registrarRota('resultado');
  app.innerHTML = '';
  if (!deVolta) sons.erro();
  app.append(
    h('div', { class: 'resultado' },
      h('div', { class: 'emojao' }, '💥'),
      h('h1', {}, 'O Chefão venceu dessa vez'),
      h('div', { class: 'resultado-frase' }, 'Suas 3 vidas acabaram, mas nada foi perdido. Revise e volta pra revanche! 👑'),
      h('div', { class: 'pilulas-stats' },
        h('div', { class: 'pilula' }, `🎯 ${s.acertos} acerto${s.acertos === 1 ? '' : 's'}`),
        h('div', { class: 'pilula' }, `💔 ${s.erros.length} erro${s.erros.length === 1 ? '' : 's'}`)
      ),
      h('div', { class: 'resultado-botoes' },
        h('button', { class: 'btn btn-branco', type: 'button', onclick: () => iniciarChefao(s.unidade) }, 'TENTAR DE NOVO'),
        h('button', { class: 'btn btn-verde', type: 'button', onclick: () => telaInicial() }, 'VOLTAR')
      )
    )
  );
}

function contarAte(el, alvo, formato) {
  if (reduzirMovimento() || alvo <= 0) {
    el.textContent = formato(alvo);
    return;
  }
  const inicio = performance.now();
  const passo = agora => {
    const t = Math.min(1, (agora - inicio) / 700);
    el.textContent = formato(Math.round(alvo * (1 - Math.pow(1 - t, 3))));
    if (t < 1) requestAnimationFrame(passo);
  };
  requestAnimationFrame(passo);
}

export function overlayNivel(nv) {
  const focoAnterior = document.activeElement;
  const fechar = () => {
    caixa.remove();
    app.removeAttribute('inert');
    document.removeEventListener('keydown', aoTeclar);
    focoAnterior?.focus?.({ preventScroll: true });
  };
  const aoTeclar = e => {
    if (e.key === 'Escape' || e.key === 'Enter') fechar();
    if (e.key === 'Tab') {
      e.preventDefault();
      botao.focus();
    }
  };
  const botao = h('button', { class: 'btn btn-verde', type: 'button', onclick: fechar }, 'BORA!');
  const caixa = h('div', { class: 'overlay-nivel', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'overlay-nivel-titulo' },
    h('div', { class: 'overlay-caixa' },
      h('div', { class: 'overlay-emoji' }, nv.emoji),
      h('div', { class: 'overlay-titulo', id: 'overlay-nivel-titulo' }, 'Nível ' + nv.numero),
      h('div', { class: 'overlay-nome' }, 'Você virou ' + nv.titulo + '!'),
      botao
    )
  );
  document.addEventListener('keydown', aoTeclar);
  app.setAttribute('inert', '');
  document.body.append(caixa);
  botao.focus();
  sons.nivel();
}

function decodificarDesafio(d) {
  const unidade = UNIDADES.find(u => u.id === d?.u);
  const historia = d?.l === 'historia:' + unidade?.id ? HISTORIAS.find(x => x.unidade === unidade.id) : null;
  const licao = historia ? { id: d.l, titulo: historia.titulo } : unidade?.licoes.find(l => l.id === d?.l);
  if (!licao || typeof d.a !== 'number' || typeof d.t !== 'number') return null;
  return { unidade, licao, historia, acertos: Math.max(0, Math.min(d.a, 99)), total: Math.max(1, Math.min(d.t, 99)) };
}

export function lerDesafio() {
  const p = new URLSearchParams(location.search);
  const bruto = p.get('desafio');
  try {
    if (bruto) {
      history.replaceState(null, '', location.pathname);
      const json = decodeURIComponent(escape(atob(bruto.replace(/-/g, '+').replace(/_/g, '/'))));
      const d = decodificarDesafio(JSON.parse(json));
      if (d) localStorage.setItem(CHAVE_DESAFIO, JSON.stringify({ u: d.unidade.id, l: d.licao.id, a: d.acertos, t: d.total }));
      return d;
    }
    const salvo = localStorage.getItem(CHAVE_DESAFIO);
    return salvo ? decodificarDesafio(JSON.parse(salvo)) : null;
  } catch {
    return null;
  }
}

function esquecerDesafio() {
  definirDesafioAtivo(null);
  localStorage.removeItem(CHAVE_DESAFIO);
}

function linkDoDesafio(s, estrelas) {
  const dados = { u: s.unidade.id, l: s.licao.id, a: s.acertos, t: s.planejados };
  const json = JSON.stringify(dados);
  const b64 = btoa(unescape(encodeURIComponent(json))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  return `${location.origin}${location.pathname}?desafio=${b64}`;
}

export function bannerDesafio() {
  if (!desafioAtivo) return '';
  const d = desafioAtivo;
  const banner = h('div', { class: 'card banner-desafio' },
    h('span', { class: 'revisao-emoji' }, '🎯'),
    h('div', { class: 'revisao-textos' },
      h('div', { class: 'revisao-titulo' }, 'Você foi desafiado!'),
      h('div', { class: 'revisao-sub' }, `Alguém acertou ${d.acertos} de ${d.total} em "${d.licao.titulo}". Consegue bater?`)
    ),
    h('button', {
      class: 'btn btn-verde',
      type: 'button',
      onclick() {
        const alvo = d;
        esquecerDesafio();
        repetirSessao(alvo);
      }
    }, 'ACEITAR'),
    h('button', {
      class: 'fechar banner-fechar',
      type: 'button',
      'aria-label': 'Dispensar o desafio',
      onclick() {
        esquecerDesafio();
        banner.remove();
      }
    }, '✖')
  );
  return banner;
}

export function confete() {
  if (reduzirMovimento()) return;
  const cv = document.getElementById('confetti');
  const cx = cv.getContext('2d');
  cv.width = innerWidth;
  cv.height = innerHeight;
  const cores = ['#58CC02', '#1CB0F6', '#FF9600', '#CE82FF', '#FF4B4B', '#FFC800'];
  const parts = Array.from({ length: 140 }, () => ({
    x: Math.random() * cv.width,
    y: -20 - Math.random() * cv.height * 0.5,
    vx: (Math.random() - 0.5) * 3,
    vy: 2 + Math.random() * 4,
    r: 4 + Math.random() * 5,
    cor: cores[Math.floor(Math.random() * cores.length)],
    rot: Math.random() * Math.PI,
    vr: (Math.random() - 0.5) * 0.3
  }));
  const t0 = performance.now();
  function tick(t) {
    cx.clearRect(0, 0, cv.width, cv.height);
    parts.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      cx.save();
      cx.translate(p.x, p.y);
      cx.rotate(p.rot);
      cx.fillStyle = p.cor;
      cx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r);
      cx.restore();
    });
    if (t - t0 < 3200) requestAnimationFrame(tick);
    else cx.clearRect(0, 0, cv.width, cv.height);
  }
  requestAnimationFrame(tick);
}
