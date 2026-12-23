import { POOL_TILES, UNIDADES } from './data.js';
import { temTts, falar, sons } from './audio.js';
import { bancoCarregado } from './dicionario.js';
import { diagnosticar } from './dicas.js';
import { h, embaralhar, amostra, aleatorio } from './util.js';

const CONTRACOES = new Map([
  ["i'm", 'i am'],
  ["it's", 'it is'],
  ["what's", 'what is'],
  ["that's", 'that is'],
  ["there's", 'there is'],
  ["let's", 'let us'],
  ["don't", 'do not'],
  ["doesn't", 'does not'],
  ["didn't", 'did not'],
  ["isn't", 'is not'],
  ["aren't", 'are not'],
  ["wasn't", 'was not'],
  ["won't", 'will not'],
  ["can't", 'cannot'],
  ["i'll", 'i will'],
  ["you'll", 'you will'],
  ["we'll", 'we will'],
  ["i've", 'i have'],
  ["you're", 'you are'],
  ["she's", 'she is'],
  ["he's", 'he is'],
  ["we're", 'we are'],
  ["they're", 'they are']
]);

function normalizarBase(s) {
  return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9\s']/g, '').replace(/\s+/g, ' ').trim();
}

// Contrações expandem token a token: "don't" vira "do not", mas o 's de um
// possessivo ("Ana's") fica intacto.
function normalizar(s) {
  return normalizarBase(s)
    .split(' ')
    .map(p => CONTRACOES.get(p) ?? p)
    .join(' ');
}

// Palavras reais do curso (e do dicionário, quando já carregado): a tolerância
// de digitação não pode aceitar "house" como acerto de "mouse".
let palavrasDoCurso = null;
let palavrasDoBanco = null;

function ehPalavraConhecida(p) {
  if (!palavrasDoCurso) {
    palavrasDoCurso = new Set();
    UNIDADES.forEach(u => u.licoes.forEach(l => l.itens.forEach(i => {
      if (!i.en.includes(' ')) palavrasDoCurso.add(normalizarBase(i.en));
    })));
  }
  if (palavrasDoCurso.has(p)) return true;
  const banco = bancoCarregado();
  if (banco && !palavrasDoBanco) {
    palavrasDoBanco = new Set(banco.filter(v => !v.en.includes(' ')).map(v => normalizarBase(v.en)));
  }
  return !!palavrasDoBanco?.has(p);
}

function tutorDaResposta(texto, item, extra = {}) {
  return diagnosticar({
    dada: texto,
    certa: extra.certa ?? item?.en ?? '',
    alternativas: extra.alt ?? item?.alt,
    nota: extra.nota ?? item?.nota,
    opcao: !!extra.opcao,
    palavraReal: ehPalavraConhecida,
    contexto: extra.contexto ?? item?.en
  });
}

export function diffPalavras(dadaTexto, certaTexto) {
  const dada = dadaTexto.trim().split(/\s+/).filter(Boolean);
  const certa = certaTexto.trim().split(/\s+/).filter(Boolean);
  const dn = dada.map(normalizarBase);
  const cn = certa.map(normalizarBase);
  const m = Array.from({ length: dn.length + 1 }, () => new Array(cn.length + 1).fill(0));
  for (let i = dn.length - 1; i >= 0; i--) {
    for (let j = cn.length - 1; j >= 0; j--) {
      m[i][j] = dn[i] === cn[j] ? m[i + 1][j + 1] + 1 : Math.max(m[i + 1][j], m[i][j + 1]);
    }
  }
  const casadasDada = new Set();
  const casadasCerta = new Set();
  let i = 0;
  let j = 0;
  while (i < dn.length && j < cn.length) {
    if (dn[i] === cn[j]) {
      casadasDada.add(i);
      casadasCerta.add(j);
      i++;
      j++;
    } else if (m[i + 1][j] >= m[i][j + 1]) {
      i++;
    } else {
      j++;
    }
  }
  return {
    certa: certa.map((palavra, idx) => ({ palavra, falta: !casadasCerta.has(idx) })),
    dada: dada.map((palavra, idx) => ({ palavra, sobra: !casadasDada.has(idx) }))
  };
}

function ehFrase(item) {
  return item.en.includes(' ');
}

function distratores(item, pool, n, campo) {
  const alvoEn = normalizar(item.en);
  const alvoCampo = normalizar(String(item[campo]));
  const altsAlvo = (item.alt ?? []).map(normalizar);
  const outros = pool.filter(o => {
    if (o.en === item.en || o[campo] === item[campo]) return false;
    // Sinônimos declarados no conteúdo (hello/hi) nunca viram alternativa errada.
    if (item.evitar?.includes(o.en) || o.evitar?.includes(item.en)) return false;
    // Nem palavras com a mesma tradução: as duas opções estariam certas.
    if (normalizar(String(o.pt ?? '')) === normalizar(String(item.pt ?? ''))) return false;
    const outroEn = normalizar(o.en);
    if (outroEn.includes(alvoEn) || alvoEn.includes(outroEn)) return false;
    const outroCampo = normalizar(String(o[campo]));
    if (outroCampo.includes(alvoCampo) || alvoCampo.includes(outroCampo)) return false;
    if (altsAlvo.includes(outroEn) || altsAlvo.includes(outroCampo)) return false;
    return true;
  });
  return [...new Set(amostra(outros, n).map(o => o[campo]))];
}

function montarDados(tipo, item, pool) {
  if (tipo === 'escolhaEnPt') return { tipo, item, opcoes: embaralhar([item.pt, ...distratores(item, pool, 3, 'pt')]) };
  if (tipo === 'escolhaPtEn') return { tipo, item, opcoes: embaralhar([item.en, ...distratores(item, pool, 3, 'en')]) };
  if (tipo === 'ouvir') return { tipo, item, opcoes: embaralhar([item.en, ...distratores(item, pool, 3, 'en')]) };
  if (tipo === 'ouvirPt') return { tipo, item, opcoes: embaralhar([item.pt, ...distratores(item, pool, 3, 'pt')]) };
  if (tipo === 'digitar' || tipo === 'falar') return { tipo, item };
  if (tipo === 'lacuna') {
    const palavras = item.en.replace(/[.,!?]/g, '').split(' ');
    const candidatas = palavras.filter(p => !POOL_TILES.includes(p.toLowerCase()) && p.length > 2);
    const alvo = aleatorio(candidatas.length ? candidatas : palavras);
    const outras = [...new Set(pool.flatMap(o => o.en.replace(/[.,!?]/g, '').split(' '))
      .filter(p => p.toLowerCase() !== alvo.toLowerCase() && p.length > 2 && !POOL_TILES.includes(p.toLowerCase())))];
    return { tipo, item, alvo, palavras, opcoes: embaralhar([alvo, ...amostra(outras, 3)]) };
  }
  const palavras = item.en.replace(/[.,!?]/g, '').split(' ');
  const baixas = palavras.map(p => p.toLowerCase());
  const extras = amostra(POOL_TILES.filter(t => !baixas.includes(t.toLowerCase())), 3);
  return { tipo: tipo === 'ditado' ? 'ditado' : 'montar', item, tiles: embaralhar([...palavras, ...extras]) };
}

export const temFala = typeof window !== 'undefined' && !!(window.SpeechRecognition || window.webkitSpeechRecognition);

function criar(item, pool) {
  const tipos = [];
  if (ehFrase(item)) {
    tipos.push('montar', 'montar', 'escolhaEnPt', 'escolhaPtEn', 'digitar', 'lacuna');
    if (temTts) tipos.push('ditado');
  } else {
    tipos.push('escolhaEnPt', 'escolhaPtEn', 'digitar');
    if (temTts) tipos.push('ouvir', 'ouvirPt');
  }
  if (temFala) tipos.push('falar');
  return montarDados(tipos[Math.floor(Math.random() * tipos.length)], item, pool);
}

export function gerarVerbos(verbos, sujeitos, qtd = 10) {
  const itens = [];
  const usados = new Set();
  let tentativas = 0;
  while (itens.length < qtd && tentativas < qtd * 20) {
    tentativas++;
    const v = aleatorio(verbos);
    const s = aleatorio(sujeitos);
    const chave = v.en + '|' + s.en;
    if (usados.has(chave)) continue;
    usados.add(chave);
    const forma = s.terceira ? v.en3 : v.en;
    const ptForma = s.terceira ? v.pt3 : conjugarPt(v, s);
    // sujeito e forma viajam como campos próprios: reparsear a frase com
    // split(' ') quebrava com sujeitos de duas palavras ("my mother opens").
    itens.push({
      en: `${s.en} ${forma}`,
      pt: `${s.pt} ${ptForma}`,
      base: v.en,
      terceira: s.terceira,
      sujeito: s.en,
      forma
    });
  }
  return itens.map(item => {
    const v = verbos.find(x => x.en === item.base);
    return { tipo: 'verbo', item, opcoes: embaralhar([v.en, v.en3]) };
  });
}

function conjugarPt(v, s) {
  const irregulares = {
    ir: { eu: 'vou', você: 'vai', nós: 'vamos', eles: 'vão' },
    ter: { eu: 'tenho', você: 'tem', nós: 'temos', eles: 'têm' },
    fazer: { eu: 'faço', você: 'faz', nós: 'fazemos', eles: 'fazem' },
    ler: { eu: 'leio', você: 'lê', nós: 'lemos', eles: 'leem' },
    querer: { eu: 'quero', você: 'quer', nós: 'queremos', eles: 'querem' },
    saber: { eu: 'sei', você: 'sabe', nós: 'sabemos', eles: 'sabem' },
    dormir: { eu: 'durmo', você: 'dorme', nós: 'dormimos', eles: 'dormem' },
    ouvir: { eu: 'ouço', você: 'ouve', nós: 'ouvimos', eles: 'ouvem' },
    dirigir: { eu: 'dirijo', você: 'dirige', nós: 'dirigimos', eles: 'dirigem' }
  };
  const especial = irregulares[v.pt]?.[s.pt];
  if (especial) return especial;
  const raiz = v.pt.slice(0, -2);
  const term = v.pt.slice(-2);
  // 1ª pessoa regular é sempre raiz + "o"; as irregulares moram na tabela acima
  // Verbo novo que não siga isso (servir, seguir) precisa entrar lá.
  if (s.pt === 'eu') return raiz + 'o';
  if (s.pt === 'nós') return raiz + (term === 'ar' ? 'amos' : term === 'er' ? 'emos' : 'imos');
  if (s.pt === 'eles') return raiz + (term === 'ar' ? 'am' : 'em');
  return v.pt3;
}

// Sessão de ouvido: escreve o que ouviu. A cada três rodadas, se o navegador
// tiver reconhecimento de voz, a rodada vira fala. Sem microfone, tudo é escrito.
export function gerarEscuta(itens, qtd = 6) {
  if (!itens?.length) return [];
  const fila = embaralhar(itens);
  const exs = [];
  for (let i = 0; exs.length < qtd; i++) {
    const item = fila[i % fila.length];
    const falarAgora = temFala && i % 3 === 2;
    exs.push(falarAgora
      ? { tipo: 'falar', item }
      : { tipo: 'digitar', item, soAudio: true });
  }
  return exs;
}

export function gerarDificeis(itens, pool, qtd = 12) {
  if (!itens?.length) return [];
  const fila = embaralhar(itens);
  const exs = [];
  for (let i = 0; exs.length < qtd; i++) {
    const item = fila[i % fila.length];
    const tipos = ehFrase(item) ? ['montar', 'digitar'] : ['digitar'];
    if (temTts) tipos.push(ehFrase(item) ? 'ditado' : 'ouvirDigitar');
    const tipo = tipos[Math.floor(Math.random() * tipos.length)];
    exs.push(tipo === 'ouvirDigitar' ? { tipo: 'digitar', item, soAudio: true } : montarDados(tipo, item, pool));
  }
  return exs;
}

export function exercicioFacil(item, pool) {
  const ex = montarDados(Math.random() < 0.5 ? 'escolhaEnPt' : 'escolhaPtEn', item, pool);
  // Pool pequeno demais para 3 alternativas viraria botão único de XP grátis.
  if ((ex.opcoes?.length ?? 0) < 3) return montarDados('digitar', item, pool);
  return ex;
}

// Pares só funcionam com traduções distintas: dois cartões "descobrir" viram
// moeda ao ligar. Sorteia até 4 itens com pt único.
function paresJogaveis(itens) {
  const escolhidos = [];
  const traducoes = new Set();
  for (const item of embaralhar(itens)) {
    const pt = normalizar(String(item.pt ?? ''));
    if (traducoes.has(pt)) continue;
    traducoes.add(pt);
    escolhidos.push(item);
    if (escolhidos.length === 4) return escolhidos;
  }
  return null;
}

export function gerarExercicios(itens, pool, qtd = 8, novosEn = null) {
  if (!itens?.length) return [];
  const pares = itens.length >= 4 && qtd >= 4 ? paresJogaveis(itens) : null;
  const temPares = !!pares;
  const fila = embaralhar(itens);
  const exs = [];
  // Os pares são INSERIDOS na fila (não sobrescrevem um exercício sorteado,
  // que apagaria a única aparição de um item da lição).
  for (let i = 0; exs.length < qtd - (temPares ? 1 : 0); i++) {
    exs.push(criar(fila[i % fila.length], pool));
  }
  if (temPares) {
    exs.splice(Math.min(3, exs.length), 0, { tipo: 'pares', pares });
  }
  if (!novosEn?.size) return exs;
  // Palavra que a pessoa nunca viu é APRESENTADA (grafia, som, tradução)
  // antes da primeira vez em que é cobrada. Em vez de cair de paraquedas
  // numa pergunta que ela não tem como responder.
  const porEn = new Map(itens.map(i => [i.en, i]));
  const apresentadas = new Set();
  const comApresentacao = [];
  for (const ex of exs) {
    const envolvidos = ex.tipo === 'pares' ? ex.pares : ex.item ? [ex.item] : [];
    for (const it of envolvidos) {
      if (novosEn.has(it.en) && !apresentadas.has(it.en)) {
        apresentadas.add(it.en);
        comApresentacao.push({ tipo: 'apresentacao', item: porEn.get(it.en) ?? it });
      }
    }
    comApresentacao.push(ex);
  }
  return comApresentacao;
}

function botaoSom(texto, extra = '') {
  return h('button', {
    class: 'btn-som' + (extra ? ' ' + extra : ''),
    type: 'button',
    'aria-label': 'Ouvir em inglês',
    title: 'Ouvir de novo (tecla S)',
    onclick(e) {
      e.stopPropagation();
      falar(texto);
    }
  }, '🔊');
}

function botaoLento(texto) {
  return h('button', {
    class: 'btn-som btn-lento',
    type: 'button',
    'aria-label': 'Ouvir devagar',
    onclick(e) {
      e.stopPropagation();
      falar(texto, 0.6);
    }
  }, '🐢');
}

function montarEscolha(ex, cb) {
  let sel = null;
  let trancado = false;
  // Opções em inglês são marcadas com lang="en" para o leitor de tela não as
  // pronunciar com fonética portuguesa.
  const opcoesEmIngles = ex.tipo === 'escolhaPtEn' || ex.tipo === 'ouvir' || ex.tipo === 'lacuna';
  const botoes = ex.opcoes.map(op => {
    const b = h('button', { class: 'opcao', type: 'button', 'aria-pressed': 'false', ...(opcoesEmIngles ? { lang: 'en' } : {}) }, op);
    b.addEventListener('click', () => {
      if (trancado) return;
      sel = op;
      botoes.forEach(x => {
        x.classList.remove('sel');
        x.setAttribute('aria-pressed', 'false');
      });
      b.classList.add('sel');
      b.setAttribute('aria-pressed', 'true');
      sons.toque();
      cb.aoMudar(true);
    });
    return b;
  });
  const enunciados = {
    escolhaEnPt: 'Como se diz em português?',
    escolhaPtEn: 'Como se diz em inglês?',
    ouvir: 'O que você ouviu? 👂',
    ouvirPt: 'O que isso significa? 👂',
    lacuna: 'Complete a frase 🧩'
  };
  const filhos = [h('div', { class: 'enunciado' }, enunciados[ex.tipo])];
  if (ex.tipo === 'escolhaEnPt') filhos.push(h('div', { class: 'prompt-card' }, botaoSom(ex.item.en), h('span', { lang: 'en' }, ex.item.en)));
  if (ex.tipo === 'escolhaPtEn') filhos.push(h('div', { class: 'prompt-card' }, h('span', {}, ex.item.pt)));
  if (ex.tipo === 'ouvir' || ex.tipo === 'ouvirPt') {
    filhos.push(h('div', { class: 'sons-linha' }, botaoSom(ex.item.en, 'grande'), botaoLento(ex.item.en)));
    setTimeout(() => falar(ex.item.en), 350);
  }
  if (ex.tipo === 'lacuna') {
    const frase = ex.palavras.map(p => (p === ex.alvo ? '____' : p)).join(' ');
    filhos.push(h('div', { class: 'prompt-card' }, botaoSom(ex.item.en), h('span', { lang: 'en' }, frase)));
    filhos.push(h('div', { class: 'prompt-apoio' }, ex.item.pt));
  }
  filhos.push(h('div', { class: 'opcoes' }, botoes));
  const alvo = ex.tipo === 'escolhaEnPt' || ex.tipo === 'ouvirPt' ? ex.item.pt : ex.tipo === 'lacuna' ? ex.alvo : ex.item.en;
  return {
    el: h('div', {}, filhos),
    temVerificar: true,
    corrigir() {
      trancado = true;
      const ok = sel === alvo;
      botoes.forEach(b => {
        if (b.textContent === alvo) b.classList.add('certa');
        else if (b.textContent === sel && !ok) b.classList.add('errada');
      });
      const tutor = ok ? null : tutorDaResposta(sel ?? '', ex.item, {
        certa: alvo,
        opcao: true,
        contexto: ex.tipo === 'lacuna' ? ex.item.en : alvo
      });
      return { correto: ok, certa: alvo, tutor };
    }
  };
}

// O preventDefault impede que o mesmo Enter também acione o CONTINUAR que
// aparece (e ganha foco) assim que a resposta é corrigida.
function enviarComEnter(e, campo, cb) {
  if (e.repeat || !campo.value.trim()) return;
  e.preventDefault();
  cb.aoEnter();
}

function montarDigitar(ex, cb) {
  const input = h('input', {
    class: 'entrada',
    type: 'text',
    lang: 'en',
    autocomplete: 'off',
    autocapitalize: 'off',
    spellcheck: 'false',
    placeholder: 'Digite em inglês...'
  });
  input.addEventListener('input', () => cb.aoMudar(input.value.trim().length > 0));
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') enviarComEnter(e, input, cb);
  });
  if (ex.soAudio) setTimeout(() => falar(ex.item.en), 350);
  const el = h('div', {},
    h('div', { class: 'enunciado' }, ex.soAudio ? 'Escreva o que você ouvir 👂' : 'Escreva em inglês ✍️'),
    ex.soAudio
      ? h('div', { class: 'sons-linha' }, botaoSom(ex.item.en, 'grande'), botaoLento(ex.item.en))
      : h('div', { class: 'prompt-card' }, h('span', {}, ex.item.pt)),
    input
  );
  setTimeout(() => input.focus(), 100);
  return {
    el,
    temVerificar: true,
    corrigir() {
      input.disabled = true;
      const dada = normalizar(input.value);
      const aceitas = [ex.item.en, ...(ex.item.alt ?? [])].map(normalizar);
      const ok = aceitas.includes(dada);
      const tutor = ok ? null : tutorDaResposta(input.value, ex.item);
      const quase = !ok && !!tutor?.aceitar;
      input.classList.add(ok ? 'entrada-certa' : quase ? 'entrada-quase' : 'entrada-errada');
      return {
        correto: ok || quase,
        quase,
        certa: ex.item.en,
        diff: ok || quase ? null : diffPalavras(input.value, ex.item.en),
        tutor
      };
    }
  };
}

function montarFalar(ex, cb) {
  let ouvido = '';
  let trancado = false;
  const status = h('div', { class: 'fala-status' }, 'Toque no microfone e fale a frase');
  const eco = h('div', { class: 'fala-eco' });
  const botao = h('button', { class: 'btn-mic', type: 'button', 'aria-label': 'Falar' }, '🎤');
  const escrita = h('input', {
    class: 'entrada entrada-fala',
    type: 'text',
    lang: 'en',
    hidden: 'hidden',
    autocomplete: 'off',
    autocapitalize: 'off',
    spellcheck: 'false',
    placeholder: 'Ou escreva a frase aqui',
    'aria-label': 'Escrever a frase no lugar de falar'
  });
  const textoAtual = () => (ouvido || escrita.value || '').trim();
  escrita.addEventListener('input', () => cb.aoMudar(textoAtual().length > 0));
  escrita.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !trancado) enviarComEnter(e, escrita, cb);
  });
  const abrirEscrita = mensagem => {
    status.textContent = mensagem;
    escrita.hidden = false;
    escrita.removeAttribute('hidden');
    escrita.focus();
  };
  botao.addEventListener('click', () => {
    if (trancado) return;
    const Reconhecedor = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Reconhecedor) {
      abrirEscrita('Este navegador não escuta o microfone. Escreva a frase.');
      return;
    }
    const rec = new Reconhecedor();
    rec.lang = 'en-US';
    rec.maxAlternatives = 3;
    rec.interimResults = false;
    botao.classList.add('gravando');
    status.textContent = 'Ouvindo… fale agora 🎙️';
    rec.onresult = evento => {
      const alternativas = [...evento.results[0]].map(r => r.transcript);
      ouvido = alternativas.find(t => normalizar(t) === normalizar(ex.item.en)) ?? alternativas[0];
      eco.textContent = '“' + ouvido + '”';
      status.textContent = 'Peguei! Confira abaixo 👇';
      cb.aoMudar(true);
    };
    rec.onerror = () => {
      botao.classList.remove('gravando');
      abrirEscrita('Não consegui ouvir. Escreva a frase no lugar.');
    };
    rec.onend = () => botao.classList.remove('gravando');
    try {
      rec.start();
    } catch {
      botao.classList.remove('gravando');
      abrirEscrita('O microfone não abriu. Escreva a frase no lugar.');
    }
  });
  return {
    el: h('div', {},
      h('div', { class: 'enunciado' }, 'Fale em inglês 🗣️'),
      h('div', { class: 'prompt-card' }, botaoSom(ex.item.en), h('span', { lang: 'en' }, ex.item.en)),
      h('div', { class: 'prompt-apoio' }, ex.item.pt),
      botao, status, eco, escrita
    ),
    temVerificar: true,
    corrigir() {
      trancado = true;
      const texto = textoAtual();
      const dada = normalizar(texto);
      const aceitas = [ex.item.en, ...(ex.item.alt ?? [])].map(normalizar);
      const ok = aceitas.includes(dada);
      const tutor = ok ? null : tutorDaResposta(texto, ex.item);
      const quase = !ok && !!tutor?.aceitar;
      eco.classList.add(ok || quase ? 'fala-certa' : 'fala-errada');
      if (escrita.getAttribute('hidden') == null) {
        escrita.classList.add(ok ? 'entrada-certa' : quase ? 'entrada-quase' : 'entrada-errada');
      }
      return {
        correto: ok || quase,
        quase,
        certa: ex.item.en,
        diff: ok || quase ? null : diffPalavras(texto || '(nada)', ex.item.en),
        tutor
      };
    }
  };
}

function montarFrase(ex, cb) {
  let trancado = false;
  const area = h('div', { class: 'resposta-area', lang: 'en' });
  const banco = h('div', { class: 'banco', lang: 'en' });
  const atualiza = () => cb.aoMudar(area.children.length > 0);
  ex.tiles.forEach(t => {
    const b = h('button', { class: 'tile', type: 'button' }, t);
    b.addEventListener('click', () => {
      if (trancado || b.classList.contains('usada')) return;
      b.classList.add('usada');
      sons.toque();
      const a = h('button', { class: 'tile', type: 'button' }, t);
      a.addEventListener('click', () => {
        if (trancado) return;
        a.remove();
        b.classList.remove('usada');
        sons.toque();
        atualiza();
      });
      area.append(a);
      atualiza();
    });
    banco.append(b);
  });
  const ditado = ex.tipo === 'ditado';
  if (ditado) setTimeout(() => falar(ex.item.en), 350);
  const el = h('div', {},
    h('div', { class: 'enunciado' }, ditado ? 'Escreva o que você ouvir 👂' : 'Monte a frase em inglês 🧩'),
    ditado
      ? h('div', { class: 'sons-linha' }, botaoSom(ex.item.en, 'grande'), botaoLento(ex.item.en))
      : h('div', { class: 'prompt-card' }, h('span', {}, ex.item.pt)),
    area,
    banco
  );
  return {
    el,
    temVerificar: true,
    corrigir() {
      trancado = true;
      const dada = [...area.children].map(c => c.textContent).join(' ');
      const ok = normalizar(dada) === normalizar(ex.item.en);
      const tutor = ok ? null : tutorDaResposta(dada, ex.item);
      area.classList.add(ok ? 'area-certa' : 'area-errada');
      return { correto: ok, certa: ex.item.en, diff: ok ? null : diffPalavras(dada, ex.item.en), tutor };
    }
  };
}

function montarPares(ex, cb) {
  let selE = null;
  let selD = null;
  let feitos = 0;
  let erros = 0;
  let trava = false;
  // Quem errou é registrado por par: um clique errado não pode rebaixar a
  // caixa de Leitner dos quatro itens do exercício.
  const errados = new Set();
  function clicar(b, lado) {
    if (trava || b.classList.contains('ok')) return;
    sons.clique();
    if (lado === 'e') {
      selE?.classList.remove('sel');
      selE = b;
    } else {
      selD?.classList.remove('sel');
      selD = b;
    }
    b.classList.add('sel');
    if (!selE || !selD) return;
    trava = true;
    if (selE.dataset.en === selD.dataset.en) {
      selE.classList.add('ok');
      selD.classList.add('ok');
      selE.classList.remove('sel');
      selD.classList.remove('sel');
      feitos++;
      sons.acerto();
      selE = selD = null;
      trava = false;
      if (feitos === ex.pares.length) cb.aoAuto({ correto: erros === 0, certa: null, paresErrados: [...errados] });
    } else {
      erros++;
      errados.add(selE.dataset.en);
      errados.add(selD.dataset.en);
      sons.erro();
      const e = selE;
      const d = selD;
      e.classList.add('tremendo');
      d.classList.add('tremendo');
      selE = selD = null;
      setTimeout(() => {
        e.classList.remove('tremendo', 'sel');
        d.classList.remove('tremendo', 'sel');
        trava = false;
      }, 400);
    }
  }
  const colE = h('div', { class: 'par-col', lang: 'en' }, embaralhar(ex.pares).map(p => {
    const b = h('button', { class: 'opcao par-btn', type: 'button', 'data-en': p.en }, p.en);
    b.addEventListener('click', () => clicar(b, 'e'));
    return b;
  }));
  const colD = h('div', { class: 'par-col' }, embaralhar(ex.pares).map(p => {
    const b = h('button', { class: 'opcao par-btn', type: 'button', 'data-en': p.en }, p.pt);
    b.addEventListener('click', () => clicar(b, 'd'));
    return b;
  }));
  return {
    el: h('div', {},
      h('div', { class: 'enunciado' }, 'Ligue os pares 🔗'),
      h('div', { class: 'pares' }, colE, colD)
    ),
    temVerificar: false,
    corrigir() {
      return { correto: erros === 0, certa: null, paresErrados: [...errados] };
    }
  };
}

function montarVerbo(ex, cb) {
  let sel = null;
  let trancado = false;
  const alvo = ex.item.forma;
  const sujeito = ex.item.sujeito;
  const botoes = ex.opcoes.map(op => {
    const b = h('button', { class: 'opcao', type: 'button', 'aria-pressed': 'false' }, op);
    b.addEventListener('click', () => {
      if (trancado) return;
      sel = op;
      botoes.forEach(x => {
        x.classList.remove('sel');
        x.setAttribute('aria-pressed', 'false');
      });
      b.classList.add('sel');
      b.setAttribute('aria-pressed', 'true');
      sons.toque();
      cb.aoMudar(true);
    });
    return b;
  });
  return {
    el: h('div', {},
      h('div', { class: 'enunciado' }, 'Qual forma do verbo? 🔤'),
      h('div', { class: 'prompt-card verbo-frase', lang: 'en' },
        h('span', { class: 'verbo-sujeito' }, sujeito),
        h('span', { class: 'verbo-lacuna' }, '____')
      ),
      h('div', { class: 'prompt-apoio' }, ex.item.pt),
      h('div', { class: 'opcoes' }, botoes)
    ),
    temVerificar: true,
    corrigir() {
      trancado = true;
      const ok = sel === alvo;
      botoes.forEach(b => {
        if (b.textContent === alvo) b.classList.add('certa');
        else if (b.textContent === sel && !ok) b.classList.add('errada');
      });
      const nota = ex.item.terceira
        ? 'Com he, she e it o verbo ganha -s (ou -es): ' + alvo
        : 'Com I, you, we e they o verbo fica na forma base: ' + alvo;
      const tutor = ok ? null : tutorDaResposta(sel ?? '', ex.item, { certa: alvo, nota, opcao: true });
      return { correto: ok, certa: ex.item.en, nota: ok ? null : nota, tutor };
    }
  };
}

const NOMES_CLASSE = { verbo: 'verbo', subst: 'substantivo', adj: 'adjetivo', adv: 'advérbio', prep: 'preposição', pron: 'pronome', conj: 'conjunção', num: 'número', interj: 'interjeição' };

function montarApresentacao(ex, cb) {
  const traducoes = ex.item.traducoes ?? [ex.item.pt];
  const btn = h('button', { class: 'btn btn-verde apresentacao-continuar', type: 'button', onclick: () => cb.aoContinuar() }, 'ENTENDI');
  setTimeout(() => falar(ex.item.en), 350);
  return {
    el: h('div', { class: 'apresentacao' },
      h('div', { class: 'enunciado' }, 'Palavra nova! ✨'),
      h('div', { class: 'prompt-card apresentacao-card' },
        h('div', { class: 'apresentacao-topo' },
          botaoSom(ex.item.en, 'grande'),
          botaoLento(ex.item.en)
        ),
        h('div', { class: 'apresentacao-en', lang: 'en' }, ex.item.en),
        ex.item.classe ? h('div', { class: 'dic-tag apresentacao-classe' }, NOMES_CLASSE[ex.item.classe] ?? ex.item.classe) : '',
        h('div', { class: 'apresentacao-pt' }, traducoes.join(' · ')),
        ex.item.nota ? h('div', { class: 'feedback-nota' }, '💡 ' + ex.item.nota) : ''
      ),
      h('div', { class: 'apresentacao-acao' }, btn)
    ),
    temVerificar: false,
    apresentacao: true,
    focoInicial: btn,
    corrigir() {
      return { correto: true, certa: null };
    }
  };
}

export function montarExercicio(ex, cb) {
  if (ex.tipo === 'apresentacao') return montarApresentacao(ex, cb);
  if (ex.tipo === 'verbo') return montarVerbo(ex, cb);
  if (ex.tipo === 'pares') return montarPares(ex, cb);
  if (ex.tipo === 'digitar') return montarDigitar(ex, cb);
  if (ex.tipo === 'falar') return montarFalar(ex, cb);
  if (ex.tipo === 'montar' || ex.tipo === 'ditado') return montarFrase(ex, cb);
  return montarEscolha(ex, cb);
}
