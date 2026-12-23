// A lição: dica, exercício, história da unidade, chefão e a Revisão Turbo.

import { UNIDADES, MASCOTE } from './data.js';
import { mascote } from './mascote.js';
import { estado, itensAprendidos, itensVencidos, palavrasFracas } from './game.js';
import { sons, falar } from './audio.js';
import { gerarExercicios, gerarDificeis, exercicioFacil, montarExercicio, temFala } from './exercises.js';
import { dicaContextual } from './dicas.js';
import { h, aleatorio } from './util.js';
import { app, sessao, telaAtiva, atalhosAtivos, limparTela, registrarRota, voltarTela, pedirSaidaDaLicao, avancando, transicao, focarTela, definirSessao, definirTelaAtiva, definirAtalhosAtivos, definirAvancando } from './nucleo.js';
import { finalizar } from './telas-resultado.js';

export function iniciarHistoria(u, historia) {
  const falasDoJogador = historia.falas.filter(f => f.de === 'voce');
  const pool = UNIDADES.slice(0, UNIDADES.indexOf(u) + 1).flatMap(x => x.licoes.flatMap(l => l.itens));
  definirSessao({
    tipo: 'licao', historia, unidade: u,
    licao: { id: 'historia:' + u.id, titulo: historia.titulo },
    pool, itens: falasDoJogador, fila: [], idxFala: 0,
    idx: 0, planejados: falasDoJogador.length, acertos: 0, respostas: 0,
    xp: 0, combo: 0, comboMax: 0, erros: [], resultados: new Map()
  });
  telaHistoria();
}

function telaHistoria() {
  limparTela();
  window.scrollTo(0, 0);
  definirTelaAtiva('licao');
  registrarRota('licao');
  const s = sessao;
  const historia = s.historia;
  app.innerHTML = '';
  const chat = h('div', { class: 'chat' });
  const area = h('div', { class: 'chat-resposta' });
  app.append(
    h('div', { class: 'licao-topo' },
      h('button', {
        class: 'fechar', type: 'button', 'aria-label': 'Sair',
        onclick: () => pedirSaidaDaLicao(() => voltarTela())
      }, '✖'),
      h('div', { class: 'chat-cenario' }, historia.cenario),
      h('div', { class: 'combo' }, '')
    ),
    chat,
    area
  );
  historia.falas.slice(0, s.idxFala).forEach(f => chat.append(bolha(f, true)));
  avancarHistoria(chat, area);
}

function bolha(fala, revelada) {
  const doLouro = fala.de === 'louro';
  const caixa = h('div', { class: 'bolha' + (doLouro ? ' do-louro' : ' do-voce') });
  if (doLouro) caixa.append(h('div', { class: 'bolha-avatar' }, mascote('neutro', 40)));
  caixa.append(h('div', { class: 'bolha-corpo' },
    h('div', { class: 'bolha-en', lang: 'en' }, revelada ? fala.en : '···'),
    revelada ? h('div', { class: 'bolha-pt' }, fala.pt) : ''
  ));
  if (doLouro && revelada) {
    caixa.append(h('button', {
      class: 'btn-som bolha-som',
      type: 'button',
      'aria-label': `Ouvir: ${fala.en}`,
      onclick: () => falar(fala.en)
    }, '🔊'));
  }
  return caixa;
}

function avancarHistoria(chat, area) {
  const s = sessao;
  area.innerHTML = '';
  while (s.idxFala < s.historia.falas.length && s.historia.falas[s.idxFala].de === 'louro') {
    const fala = s.historia.falas[s.idxFala];
    chat.append(bolha(fala, true));
    falar(fala.en);
    s.idxFala++;
  }
  chat.scrollTop = chat.scrollHeight;
  if (s.idxFala >= s.historia.falas.length) {
    finalizar();
    return;
  }
  const fala = s.historia.falas[s.idxFala];
  const item = s.pool.find(i => i.en === fala.en) ?? { en: fala.en, pt: fala.pt };
  const ex = gerarDificeis([item], s.pool, 1)[0];
  const btn = h('button', { class: 'btn btn-verde', type: 'button' }, 'RESPONDER');
  btn.disabled = true;
  const ctrl = montarExercicio(ex, {
    aoMudar: v => { btn.disabled = !v; },
    aoAuto() {},
    aoEnter: () => { if (!btn.disabled) btn.click(); },
    aoPular() {}
  });
  const feedback = h('div', { class: 'chat-feedback', role: 'status', 'aria-live': 'polite' });
  btn.addEventListener('click', () => {
    const res = ctrl.corrigir();
    s.respostas++;
    const anterior = s.resultados.get(item.en);
    s.resultados.set(item.en, { en: item.en, acertou: (anterior ? anterior.acertou : true) && res.correto });
    if (res.correto) {
      s.acertos++;
      s.combo++;
      s.comboMax = Math.max(s.comboMax, s.combo);
      s.xp += 12;
      sons.acerto();
    } else {
      s.combo = 0;
      s.erros.push(item);
      sons.erro();
    }
    feedback.className = 'chat-feedback ' + (res.correto ? 'certo' : 'errado');
    feedback.textContent = res.correto ? aleatorio(MASCOTE.acerto) : 'A fala certa era: ' + fala.en;
    btn.textContent = 'CONTINUAR';
    btn.disabled = false;
    const novo = btn.cloneNode(true);
    btn.replaceWith(novo);
    novo.addEventListener('click', () => {
      chat.append(bolha(fala, true));
      s.idxFala++;
      avancarHistoria(chat, area);
    });
    novo.focus({ preventScroll: true });
  });
  area.append(ctrl.el, feedback, h('div', { class: 'chat-acao' }, btn));
}

export function iniciarChefao(u) {
  const itens = u.licoes.flatMap(l => l.itens);
  const fila = gerarDificeis(itens, itens, 12);
  definirSessao({
    tipo: 'licao', chefao: true, unidade: u, licao: { id: 'chefao:' + u.id, titulo: 'Chefão ' + u.titulo },
    pool: itens, fila, itens, vidas: 3,
    idx: 0, planejados: fila.length, acertos: 0, respostas: 0,
    xp: 0, combo: 0, comboMax: 0, erros: [], resultados: new Map()
  });
  telaExercicio();
}

export function iniciarLicao(u, l) {
  if (l.dica && !estado.licoes[l.id]) {
    telaDica(u, l);
    return;
  }
  comecarLicao(u, l);
}

function telaDica(u, l) {
  limparTela();
  window.scrollTo(0, 0);
  definirTelaAtiva('dica');
  registrarRota('licao');
  app.innerHTML = '';
  const botao = h('button', { class: 'btn btn-verde', type: 'button', onclick: () => comecarLicao(u, l) }, 'ENTENDI, BORA!');
  app.append(
    h('div', { class: 'dica-tela' },
      h('div', { class: 'dica-emoji' }, '💡'),
      h('h1', {}, l.dica.titulo),
      h('div', { class: 'card dica-corpo' }, l.dica.corpo),
      botao
    )
  );
  botao.focus({ preventScroll: true });
}

export function palavrasNovas(itens) {
  return new Set(itens.filter(i => !estado.itens[i.en]).map(i => i.en));
}

export function semApresentacoes(fila) {
  return fila.filter(e => e.tipo !== 'apresentacao').length;
}

function comecarLicao(u, l) {
  const pool = u.licoes.flatMap(x => x.itens);
  const fila = gerarExercicios(l.itens, pool, Math.max(8, Math.ceil(l.itens.length * 1.2)), palavrasNovas(l.itens));
  definirSessao({
    tipo: 'licao', unidade: u, licao: l, pool, fila, itens: l.itens,
    idx: 0, planejados: semApresentacoes(fila), acertos: 0, respostas: 0,
    xp: 0, combo: 0, comboMax: 0, erros: [], resultados: new Map()
  });
  telaExercicio();
}

export function iniciarRevisao() {
  const aprendidos = itensAprendidos();
  const saldo = new Map(palavrasFracas(aprendidos).map(f => [f.item.en, f.saldo]));
  const porSaldo = (a, b) => (saldo.get(b.en) ?? 0) - (saldo.get(a.en) ?? 0);
  const itens = itensVencidos().sort(porSaldo).slice(0, 8);
  palavrasFracas(aprendidos).forEach(f => {
    if (itens.length >= 8) return;
    if (!itens.some(x => x.en === f.item.en)) itens.push(f.item);
  });
  let tentativas = 0;
  while (itens.length < 8 && tentativas < 60) {
    tentativas++;
    const c = aleatorio(aprendidos);
    if (!itens.some(x => x.en === c.en)) itens.push(c);
  }
  const fila = gerarExercicios(itens, aprendidos, Math.min(8, itens.length * 2));
  definirSessao({
    tipo: 'revisao', pool: aprendidos, fila, itens,
    idx: 0, planejados: fila.length, acertos: 0, respostas: 0,
    xp: 0, combo: 0, comboMax: 0, erros: [], resultados: new Map()
  });
  telaExercicio();
}

export function palcoDoExercicio(ex) {
  const escuta = ex?.tipo === 'ouvir' || ex?.tipo === 'ouvirPt' || ex?.tipo === 'falar';
  const nova = ex?.tipo === 'apresentacao';
  const blocos = ex?.item ? dicaContextual(ex.item, sessao?.licao) : [];
  const dica = blocos[0];
  return h('div', { class: 'palco' },
    h('div', { class: 'palco-mascote', 'aria-hidden': 'true' }, mascote(nova ? 'fala' : 'neutro', 64)),
    h('span', { class: 'palco-pill' }, nova ? 'Nova' : (escuta ? 'Escuta' : 'Pratica')),
    dica ? h('div', { class: 'dica-faixa' },
      h('strong', {}, dica.titulo),
      h('p', {}, dica.corpo)
    ) : ''
  );
}

export function classeDoPalco(ex) {
  if (ex?.tipo === 'apresentacao') return 'palco-nova';
  if (ex?.tipo === 'ouvir' || ex?.tipo === 'ouvirPt' || ex?.tipo === 'falar') return 'palco-escuta';
  return 'palco-pratica';
}

function progressoDaLicao() {
  if (!sessao) return { feitos: 0, total: 0, pct: 0, texto: '0 de 0' };
  const total = sessao.fila.filter(item => item.tipo !== 'apresentacao').length;
  const feitos = Math.min(sessao.respostas, total);
  const pct = total ? Math.round(feitos / total * 100) : 0;
  return { feitos, total, pct, texto: `${feitos} de ${total}` };
}

function atualizarBarraLicao() {
  const info = progressoDaLicao();
  const barra = document.querySelector('.licao-topo .barra-licao');
  if (!barra) return info;
  barra.setAttribute('aria-valuemax', String(info.total));
  barra.setAttribute('aria-valuenow', String(info.feitos));
  barra.setAttribute('aria-valuetext', info.texto);
  const fill = barra.querySelector(':scope > div');
  if (fill) fill.style.width = info.pct + '%';
  const conta = document.querySelector('.licao-topo .barra-conta');
  if (conta) conta.textContent = info.texto;
  return info;
}

function brilharAcertoNaBarra() {
  const fill = document.querySelector('.licao-topo .barra-licao > div');
  if (!fill) return;
  fill.classList.remove('brilho-acerto');
  void fill.offsetWidth;
  fill.classList.add('brilho-acerto');
}

function dicaDoExercicio(ex) {
  if (ex.tipo === 'digitar') return 'Escreva a resposta';
  if (ex.tipo === 'falar') return 'Fale ou escreva a frase';
  if (ex.tipo === 'montar' || ex.tipo === 'ditado') return 'Monte a frase';
  if (ex.tipo === 'verbo') return 'Escolha a forma';
  if (ex.tipo === 'pares') return 'Ligue os pares';
  return 'Escolha uma opção';
}

export function telaExercicio() {
  limparTela();
  window.scrollTo(0, 0);
  definirTelaAtiva('licao');
  registrarRota('licao');
  const ex = sessao.fila[sessao.idx];
  const info = progressoDaLicao();
  const barra = h('div', {
    class: 'progresso barra-licao',
    role: 'progressbar',
    'aria-valuemin': '0',
    'aria-valuemax': String(info.total),
    'aria-valuenow': String(info.feitos),
    'aria-valuetext': info.texto,
    'aria-label': 'Progresso da lição'
  }, h('div', { style: `width:${info.pct}%` }));
  const conta = h('span', { class: 'barra-conta', 'aria-hidden': 'true' }, info.texto);
  const comboEl = sessao.chefao
    ? h('div', { class: 'combo vidas', title: 'Vidas restantes' }, '❤️'.repeat(Math.max(sessao.vidas, 0)))
    : h('div', { class: 'combo' + (sessao.combo >= 2 ? ' pop' : '') }, sessao.combo >= 2 ? `⚡x${sessao.combo}` : '');
  const ehFalar = ex.tipo === 'falar';
  const btnVerificar = h('button', {
    class: 'btn btn-verde',
    type: 'button',
    'aria-disabled': 'true',
    'aria-describedby': 'dica-verificar'
  }, 'VERIFICAR');
  btnVerificar.disabled = true;
  const btnNaoSei = h('button', {
    class: 'btn btn-branco btn-nao-sei',
    type: 'button'
  }, ehFalar ? 'PULAR' : 'NÃO SEI');
  if (!ehFalar) btnNaoSei.setAttribute('aria-describedby', 'dica-nao-sei');
  const btnDica = h('button', {
    class: 'btn-dica',
    type: 'button',
    'aria-label': 'Dica da questão',
    'aria-expanded': 'false',
    'aria-keyshortcuts': 'D',
    title: 'Dica (tecla D)'
  }, '💡');
  const dicaVerificar = h('p', { class: 'rodape-dica', id: 'dica-verificar' }, dicaDoExercicio(ex));
  const notaNaoSei = ehFalar ? null : h('p', { class: 'rodape-nota', id: 'dica-nao-sei' }, 'Conta como erro e volta depois');
  const rodape = h('div', { class: 'rodape' }, h('div', { class: 'rodape-conteudo' }, btnNaoSei, btnVerificar, notaNaoSei, dicaVerificar));
  const feedback = h('div', { class: 'feedback', role: 'status', 'aria-live': 'polite' });
  const areaEx = h('div', { class: 'area-exercicio ' + classeDoPalco(ex) });
  areaEx.append(palcoDoExercicio(ex));
  app.innerHTML = '';
  app.append(
    h('div', { class: 'licao-topo' },
      h('button', {
        class: 'fechar', type: 'button', 'aria-label': 'Sair',
        onclick: () => pedirSaidaDaLicao(() => voltarTela())
      }, '✖'),
      h('div', { class: 'barra-grupo' }, barra, conta),
      comboEl,
      btnDica
    ),
    areaEx, rodape, feedback
  );
  const alternarDica = () => {
    const aberto = areaEx.querySelector('.dica-painel');
    if (aberto) {
      aberto.remove();
      btnDica.setAttribute('aria-expanded', 'false');
      return;
    }
    const blocos = dicaContextual(ex.item, sessao.licao);
    const painel = h('div', { class: 'card dica-painel', role: 'region', 'aria-label': 'Dica' },
      h('div', { class: 'dica-dia-topo' },
        h('div', { class: 'nivel-titulo' }, '💡 Dica'),
        h('button', {
          class: 'fechar',
          type: 'button',
          'aria-label': 'Fechar dica',
          onclick() {
            painel.remove();
            btnDica.setAttribute('aria-expanded', 'false');
          }
        }, '✖')
      ),
      ...blocos.map(b => h('div', { class: 'dica-bloco' },
        h('div', { class: 'dica-painel-titulo' }, b.titulo),
        h('p', {}, b.corpo)
      )),
      h('div', { class: 'revisao-sub' }, 'Tecla D abre e fecha.')
    );
    btnDica.setAttribute('aria-expanded', 'true');
    areaEx.prepend(painel);
    painel.querySelector('.fechar').focus();
  };
  btnDica.addEventListener('click', alternarDica);
  const sincronizarVerificar = ligado => {
    btnVerificar.disabled = !ligado;
    btnVerificar.setAttribute('aria-disabled', ligado ? 'false' : 'true');
    dicaVerificar.hidden = !!ligado;
    if (ligado) btnVerificar.removeAttribute('aria-describedby');
    else btnVerificar.setAttribute('aria-describedby', 'dica-verificar');
  };
  const pularExercicio = () => {
    sessao.fila.splice(sessao.idx, 1);
    sessao.planejados = Math.max(1, sessao.planejados - 1);
    if (sessao.idx >= sessao.fila.length) finalizar();
    else telaExercicio();
  };
  const ctrl = montarExercicio(ex, {
    aoMudar: sincronizarVerificar,
    aoAuto: res => processar(ex, res, feedback, btnVerificar),
    aoEnter: () => { if (!btnVerificar.disabled) btnVerificar.click(); },
    aoContinuar: () => continuar(),
    aoPular: pularExercicio
  });
  if (sessao.tipo === 'escuta' && !temFala) {
    areaEx.append(h('p', { class: 'aviso-fala' }, 'Sem microfone neste navegador. Ouça e escreva a frase.'));
  }
  areaEx.append(ctrl.el);
  if (!ctrl.temVerificar) rodape.style.display = 'none';
  ligarAtalhos(areaEx, btnVerificar, feedback, alternarDica, () => {
    if (ex.item?.en) falar(ex.item.en);
  });
  if (ctrl.focoInicial) ctrl.focoInicial.focus({ preventScroll: true });
  else focarTela();
  let corrigido = false;
  btnVerificar.addEventListener('click', () => {
    if (btnVerificar.disabled || corrigido) return;
    corrigido = true;
    btnNaoSei.disabled = true;
    btnVerificar.setAttribute('aria-disabled', 'true');
    dicaVerificar.hidden = true;
    const res = ctrl.corrigir();
    processar(ex, res, feedback, btnVerificar);
  });
  btnNaoSei.addEventListener('click', () => {
    if (corrigido) return;
    corrigido = true;
    btnNaoSei.disabled = true;
    if (ehFalar) {
      pularExercicio();
      return;
    }
    const res = ctrl.corrigir();
    processar(ex, { ...res, correto: false, quase: false, naoSei: true }, feedback, btnVerificar);
  });
}

function ligarAtalhos(areaEx, btnVerificar, feedback, aoDica, aoOuvir) {
  if (atalhosAtivos) document.removeEventListener('keydown', atalhosAtivos);
  definirAtalhosAtivos(e => {
    if (telaAtiva !== 'licao') return;
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.repeat) {
      if (e.key === 'Enter') e.preventDefault();
      return;
    }
    const digitando = document.activeElement?.classList.contains('entrada');
    const btnFeedback = feedback.querySelector('.btn');
    if ((e.key === 's' || e.key === 'S') && !digitando && !btnFeedback) {
      e.preventDefault();
      aoOuvir?.();
      return;
    }
    if ((e.key === 'd' || e.key === 'D' || e.key === '?') && !digitando && !btnFeedback) {
      e.preventDefault();
      aoDica?.();
      return;
    }
    if (e.key === 'Enter') {
      if (btnFeedback) {
        e.preventDefault();
        btnFeedback.click();
      } else if (!digitando && !btnVerificar.disabled) {
        e.preventDefault();
        btnVerificar.click();
      }
      return;
    }
    if (e.key === 'Escape') {
      e.preventDefault();
      pedirSaidaDaLicao(() => voltarTela());
      return;
    }
    if (digitando || btnFeedback) return;
    const n = Number(e.key);
    if (n >= 1 && n <= 4) {
      const opcoes = areaEx.querySelectorAll('.opcoes .opcao');
      if (opcoes[n - 1]) {
        e.preventDefault();
        opcoes[n - 1].click();
      }
    }
  });
  document.addEventListener('keydown', atalhosAtivos);
}

export function anotarDeslize(alvoSessao, item, res) {
  if (!item || res.naoSei || !res.tutor) return;
  if (res.correto && !res.quase) return;
  if (!alvoSessao.deslizes) alvoSessao.deslizes = [];
  alvoSessao.deslizes.push({
    tipo: res.tutor.tipo,
    chave: res.tutor.chave,
    en: item.en,
    pt: item.pt ?? ''
  });
}

function marcasDoTutor(lista, letras) {
  return lista.map(p => {
    const classe = p.marca === 'ok' ? ''
      : p.marca === 'sobra' ? 'diff-sobra'
        : p.marca === 'fora' ? 'diff-fora'
          : 'diff-falta';
    const texto = p.t === ' ' ? ' ' : letras ? p.t : p.t + ' ';
    return h('span', { class: classe }, texto);
  });
}

function blocoTutor(tutor) {
  const partes = [];
  if (tutor.letras) {
    partes.push(h('div', { class: 'feedback-diff', 'aria-hidden': 'true' },
      h('div', { class: 'feedback-frase' },
        h('span', { class: 'diff-rotulo' }, 'Você: '),
        h('span', { lang: 'en', class: 'diff-letras' }, marcasDoTutor(tutor.letras.dada, true))
      ),
      h('div', { class: 'feedback-frase' },
        h('span', { class: 'diff-rotulo' }, 'Certo: '),
        h('span', { lang: 'en', class: 'diff-letras' }, marcasDoTutor(tutor.letras.certa, true))
      )
    ));
  } else if (tutor.palavras) {
    partes.push(h('div', { class: 'feedback-diff', 'aria-hidden': 'true' },
      h('div', { class: 'feedback-frase' },
        h('span', { class: 'diff-rotulo' }, 'Você: '),
        h('span', { lang: 'en' }, marcasDoTutor(tutor.palavras.dada, false))
      ),
      h('div', { class: 'feedback-frase' },
        h('span', { class: 'diff-rotulo' }, 'Certo: '),
        h('span', { lang: 'en' }, marcasDoTutor(tutor.palavras.certa, false))
      )
    ));
  }
  if (tutor.porque) partes.push(h('div', { class: 'feedback-frase' }, tutor.porque));
  if (tutor.dica) partes.push(h('div', { class: 'feedback-nota' }, '💡 ' + tutor.dica));
  return partes;
}

function processar(ex, res, feedback, btnVerificar) {
  btnVerificar.disabled = true;
  sessao.respostas++;
  const alvos = ex.tipo === 'pares' ? ex.pares : ex.item ? [ex.item] : [];
  const paresErrados = ex.tipo === 'pares' ? new Set(res.paresErrados ?? []) : null;
  alvos.forEach(it => {
    const acertouEste = paresErrados ? !paresErrados.has(it.en) : res.correto;
    const anterior = sessao.resultados.get(it.en);
    sessao.resultados.set(it.en, { en: it.en, acertou: (anterior ? anterior.acertou : true) && acertouEste });
    if (paresErrados && !acertouEste) sessao.erros.push(it);
  });
  if (res.correto) {
    if (ex.repescagem) {
      sessao.xp += 5;
      sons.acerto();
    } else {
      sessao.combo++;
      sessao.comboMax = Math.max(sessao.comboMax, sessao.combo);
      sessao.acertos++;
      sessao.xp += 10 + Math.min(sessao.combo - 1, 5) * 2;
      if (sessao.combo >= 3) sons.combo(sessao.combo);
      else sons.acerto();
    }
  } else {
    sessao.combo = 0;
    if (res.naoSei) sons.toque();
    else sons.erro();
    if (sessao.chefao) sessao.vidas--;
    if (ex.item) {
      sessao.erros.push(ex.item);
      if (!ex.repescagem && !sessao.chefao) {
        const rep = exercicioFacil(ex.item, sessao.pool);
        rep.repescagem = true;
        sessao.fila.push(rep);
      }
    }
  }
  if (ex.item) anotarDeslize(sessao, ex.item, res);
  atualizarBarraLicao();
  if (res.correto && !res.quase) brilharAcertoNaBarra();
  if (ex.item && ['escolhaPtEn', 'digitar', 'montar', 'ditado', 'lacuna', 'ouvirPt'].includes(ex.tipo)) falar(ex.item.en);
  const frase = res.naoSei ? 'Agora você sabe. Ela volta já já pra você acertar 💪' : aleatorio(res.correto ? (res.quase ? MASCOTE.quase : MASCOTE.acerto) : MASCOTE.erro);
  const linhas = [];
  if (res.naoSei) {
    if (res.certa) linhas.push(h('div', { class: 'feedback-frase' }, 'Resposta certa: ', h('span', { lang: 'en' }, res.certa)));
    const dica = res.tutor?.dica || res.nota || ex.item?.nota;
    if (dica) linhas.push(h('div', { class: 'feedback-nota' }, '💡 ' + dica));
  } else if (res.tutor && (!res.correto || res.quase)) {
    linhas.push(...blocoTutor(res.tutor));
  } else if (!res.correto && res.diff) {
    linhas.push(linhaDiff(res.diff));
  } else if (!res.correto && res.certa) {
    linhas.push(h('div', { class: 'feedback-frase' }, 'Resposta certa: ', h('span', { lang: 'en' }, res.certa)));
  }
  if (!res.naoSei && !res.tutor && !res.correto && (res.nota || ex.item?.nota)) {
    linhas.push(h('div', { class: 'feedback-nota' }, '💡 ' + (res.nota ?? ex.item.nota)));
  }
  linhas.push(h('div', { class: 'feedback-frase suave' }, frase));
  const tom = res.correto ? (res.quase ? 'quase' : 'certo') : 'errado';
  feedback.className = 'feedback ' + tom;
  feedback.innerHTML = '';
  const palco = document.querySelector('.area-exercicio');
  if (palco) {
    palco.classList.toggle('palco-acerto', !!res.correto);
    palco.querySelector('.palco-mascote')?.replaceChildren(mascote(res.correto ? 'acerto' : 'erro', 64));
    const pill = palco.querySelector('.palco-pill');
    if (pill) pill.textContent = res.correto ? 'Acerto' : 'De novo';
  }
  const btnContinuar = h('button', { class: 'btn ' + (res.correto ? 'btn-verde' : 'btn-vermelho'), type: 'button', onclick: continuar }, 'CONTINUAR');
  const titulo = res.naoSei
    ? 'Fica a dica! 📝'
    : res.correto
      ? (res.quase ? (res.tutor?.titulo ?? 'Quase! Só uma letrinha') : 'Muito bem!')
      : (res.tutor?.titulo ?? 'Ops!');
  feedback.append(
    h('div', { class: 'feedback-conteudo' },
      h('div', { class: 'feedback-mascote', 'aria-hidden': 'true' }, mascote(res.correto ? 'acerto' : 'erro', 64)),
      h('div', { class: 'feedback-textos' },
        h('div', { class: 'feedback-titulo' }, titulo),
        linhas
      ),
      btnContinuar
    )
  );
  requestAnimationFrame(() => feedback.classList.add('aberta'));
  btnContinuar.focus({ preventScroll: true });
}

function linhaDiff(diff) {
  const temSobra = diff.dada.some(p => p.sobra);
  return h('div', { class: 'feedback-diff' },
    h('div', { class: 'feedback-frase' },
      h('span', { class: 'diff-rotulo' }, 'Certo: '),
      h('span', { lang: 'en' }, diff.certa.map(p => h('span', { class: p.falta ? 'diff-falta' : '' }, p.palavra + ' ')))
    ),
    temSobra ? h('div', { class: 'feedback-frase suave' },
      h('span', { class: 'diff-rotulo' }, 'Você: '),
      h('span', { lang: 'en' }, diff.dada.map(p => h('span', { class: p.sobra ? 'diff-sobra' : '' }, p.palavra + ' ')))
    ) : ''
  );
}

function continuar() {
  if (avancando) return;
  definirAvancando(true);
  sessao.idx++;
  if (sessao.chefao && sessao.vidas <= 0) {
    finalizar(true);
    return;
  }
  if (sessao.idx >= sessao.fila.length) finalizar();
  else transicao(telaExercicio, 'avancar');
}
