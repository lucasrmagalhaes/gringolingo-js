// O hub: unidades, busca, favoritos, guia e a trilha de 30 dias.

import { mascote } from './mascote.js';
import { estado, streakAtual, nivelInfo, resumoSurpresa, alternarEstrela, estrelaLigada, deslizesVencidos, salvar, resumoPadroes } from './game.js';
import { ROTULO_NIVEL } from './fluencia.js';
import { diaDaTrilha, textoDoDia, contaNaTrilha, treinoFeito, passoDaTrilha } from './trilha.js';
import { termosDaFala } from './caderno.js';
import { montarJunta, textoDaJunta } from './grafico.js';
import { montarAbertas, textoDasAbertas } from './pista.js';
import { montarMes, textoDoMes } from './visto.js';
import { textoDaSurpresa } from './facil.js';
import { somarSemana, lembreteMinutos } from './semana.js';
import { filaEspacada } from './espaco.js';
import { CATEGORIAS as GRUPOS_HUB, TREINOS, TRILHAS, treinosDaTrilha, filtrarTreinos, treinoRecomendado, ordenarTreinos, filtrarEstrelas, treinoContinuar, textoDoContinuar, estadoDoNo, estrelaVisivelNoNo } from './hub.js';
import { h } from './util.js';
import { diaLocalAgora } from './nucleo.js';
import { cartaoLote, cartaoSaldo, cartaoPasso, cartaoMaior, cartaoMenor, cartaoDiferenca, cartaoMeio, cartaoVariedade, cartaoModa, cartaoRepeticao, cartaoExtensao, cartaoVao, cartaoProporcao, cartaoCobertura, cartaoIntervalo, cartaoCadencia, cartaoDensidade, cartaoPeso, cartaoSobra, cartaoResto, cartaoGrao, cartaoCurto, cartaoLongo, cartaoSalto, cartaoMediana, cartaoMosaico, cartaoTurno, cartaoVirada, cartaoFaixa, cartaoAbertura, cartaoEstacao, cartaoFecho } from './hub-cartoes-ritmo.js';
import { cartaoBalanco, cartaoFila, cartaoHoje, cartaoEstreia, cartaoSequencia, cartaoComparacao, cartaoPalavra, cartaoGrupo, cartaoEstrela, cartaoAcerto, cartaoPico, cartaoApoio, cartaoNota, cartaoDias, cartaoRitmo, cartaoLacuna, cartaoFalta, cartaoDuracao, cartaoUltima, cartaoPrimeira, cartaoHiato, cartaoCostume, cartaoMarca, cartaoAuge, cartaoSete, cartaoSoma, cartaoPorDia, cartaoParte, cartaoFora, cartaoTotal } from './hub-cartoes-semana.js';
import { cartaoAusencia, cartaoPratica, cartaoReforco, cartaoRecado, cartaoVez, cartaoRetorno, cartaoFicha, cartaoBaralho, cartaoSombra, cartaoPergunta, cartaoEscuta, cartaoSom, cartaoVerbo, cartaoNumero, cartaoReducao, cartaoExpressao, cartaoIdioma } from './hub-cartoes-memoria.js';
import { abrirTreino } from './mapa-treinos.js';
import { telaConversa } from './telas-conversa.js';

export function planoDaJunta() {
  const soma = somarSemana(estado.painel, diaLocalAgora());
  return montarJunta({
    erros: estado.errosFala,
    agenda: estado.agendaFala,
    hoje: diaLocalAgora(),
    minutos: soma.minutos,
    meta: estado.metaMinutos
  });
}

export let filtroHub = { categoria: 'todos', busca: '', estrela: false };
let uniHub = -1;
const CHAVE_TRILHA = 'gringolingo:trilha-fala';
const CORU = { trabalho: ['#1CB0F6', '#1899D6', 'Para o trampo'], entrevista: ['#7B61FF', '#5A45D6', 'Na mesa'], cotidiano: ['#58CC02', '#3D9B00', 'No corre'], pronuncia: ['#FF9600', '#D97E00', 'Na lingua'], revisao: ['#FFC800', '#D4A600', 'De novo'] };

function botaoFluencia(emoji, titulo, sub, onclick) {
  return h('button', { class: 'card revisao', type: 'button', onclick },
    h('span', { class: 'revisao-emoji' }, emoji),
    h('div', { class: 'revisao-textos' },
      h('div', { class: 'revisao-titulo' }, titulo),
      h('div', { class: 'revisao-sub' }, sub)
    ),
    h('span', { class: 'revisao-seta' }, '›')
  );
}

function textoContagem(n, categoria) {
  if (!n) return 'Nenhum treino com esse filtro.';
  const nome = n === 1 ? '1 treino' : `${n} treinos`;
  if (!categoria || categoria === 'todos') return nome;
  const titulo = GRUPOS_HUB.find(c => c.id === categoria)?.titulo;
  return titulo ? `${nome} em ${titulo}` : nome;
}

function subDoTreino(treino) {
  if (treino.id === 'deslize') {
    const n = deslizesVencidos().length;
    if (n) return `${n} frase${n > 1 ? 's' : ''} para repetir hoje.`;
  }
  if (treino.id === 'caderno') {
    const n = termosDaFala(estado.errosFala).length;
    if (n) return `${n} palavra${n > 1 ? 's' : ''} das falas que você errou.`;
  }
  if (treino.id === 'junta') return textoDaJunta(planoDaJunta());
  if (treino.id === 'abertas') return textoDasAbertas(montarAbertas(diaLocalAgora()));
  if (treino.id === 'mes') return textoDoMes(montarMes(estado.painel, diaLocalAgora()));
  if (treino.id === 'surpresa') {
    const info = resumoSurpresa(diaLocalAgora());
    return textoDaSurpresa(info.treino, info);
  }
  if (treino.id === 'espaco') {
    const info = filaEspacada({
      erros: estado.errosFala,
      agenda: estado.agendaFala,
      hoje: diaLocalAgora()
    });
    if (info.fila.length) {
      const n = info.fila.length;
      return `${n} frase${n > 1 ? 's' : ''} que você mais errou, para hoje.`;
    }
    if (info.esperando) {
      const n = info.esperando;
      return `${n} frase${n > 1 ? 's' : ''} com vários erros esperam outro dia.`;
    }
  }
  if (treino.id === 'dia' && estado.perguntaDia === diaLocalAgora()) {
    return 'Feita hoje. Amanhã vem outra, com uma segunda pergunta.';
  }
  if (treino.id === 'semana') {
    const soma = somarSemana(estado.painel, diaLocalAgora());
    return lembreteMinutos(soma.minutos, estado.metaMinutos, diaLocalAgora());
  }
  if (treino.id === 'nivel' && estado.nivelFala) {
    return `Seu nível de fala: ${estado.nivelFala}. ${ROTULO_NIVEL[estado.nivelFala] || ''}`;
  }
  return treino.sub;
}

// A escolha fica só neste aparelho. Sem escolha, vale o inglês do dia a dia.
export function trilhaAberta() {
  return localStorage.getItem(CHAVE_TRILHA) === 'tecnica' ? 'tecnica' : 'dia';
}

export function treinosAbertos() {
  return treinosDaTrilha(TREINOS, trilhaAberta());
}

function trocarTrilha(id) {
  if (id === trilhaAberta()) return;
  localStorage.setItem(CHAVE_TRILHA, id);
  uniHub = -1;
  filtroHub = { categoria: 'todos', busca: '', estrela: false };
  telaConversa();
  document.querySelector(`[data-trilha="${id}"]`)?.focus({ preventScroll: true });
}

function seletorDeTrilha() {
  const aberta = trilhaAberta();
  return h('div', { class: 'trilhas', role: 'group', 'aria-label': 'Escolher trilha' },
    TRILHAS.map(t => h('button', {
      type: 'button',
      class: 'trilhas-opcao',
      'data-trilha': t.id,
      'aria-pressed': t.id === aberta ? 'true' : 'false',
      onclick: () => trocarTrilha(t.id)
    }, t.titulo))
  );
}

// A busca e os favoritos olham as duas trilhas, para nenhum treino ficar escondido.
function treinosVisiveis() {
  const lista = filtroHub.busca || filtroHub.estrela ? TREINOS : treinosAbertos();
  return filtrarEstrelas(filtrarTreinos(lista, filtroHub), estado.estrelas, filtroHub.estrela);
}

function cartaoDoTreino(treino, atualId) {
  const ligado = estrelaLigada(treino.id);
  const estadoNo = estadoDoNo(treino, atualId, estado.stats, estado.nivelFala);
  const abrir = () => {
    if (contaNaTrilha(treino)) uniHub = -1;
    abrirTreino(treino.id);
  };
  const miolo = estadoNo === 'feito'
    ? h('span', { class: 'no-check', 'aria-hidden': 'true' }, '✓')
    : h('span', { class: 'no-emoji', 'aria-hidden': 'true' }, treino.emoji);
  const atual = estadoNo === 'atual';
  const estrela = estrelaVisivelNoNo(estadoNo, ligado)
    ? h('button', {
      type: 'button',
      class: 'estrela-treino',
      'data-estrela': treino.id,
      'aria-pressed': ligado ? 'true' : 'false',
      'aria-label': ligado ? `Tirar ${treino.titulo} dos favoritos` : `Favoritar ${treino.titulo}`,
      onclick() {
        alternarEstrela(treino.id);
        pintarListaHub(treino.id);
      }
    }, h('span', { 'aria-hidden': 'true' }, ligado ? '★' : '☆'))
    : '';
  return h('div', { class: 'hub-item trilha-item passo-vivo' + (atual ? ' passo-atual' : ''), role: 'listitem' },
    h('div', { class: 'passo-miolo' },
      atual ? h('div', { class: 'papagaio-no', 'aria-hidden': 'true' }, mascote('fala', 72)) : '',
      h('div', { class: 'trilha-marco' },
        h('button', {
          type: 'button',
          class: 'trilha-no',
          'data-cat': treino.categoria,
          'data-estado': estadoNo,
          'aria-label': `${treino.titulo}. ${subDoTreino(treino)}`,
          ...(atual ? { 'aria-current': 'step' } : {}),
          onclick: abrir
        }, miolo),
        estrela
      )
    ),
    atual ? h('div', { class: 'trilha-nome' }, treino.titulo) : '',
    atual ? h('div', { class: 'no-tooltip' },
      h('p', { class: 'no-tooltip-titulo' }, treino.titulo),
      h('button', { type: 'button', class: 'btn no-comecar', onclick: abrir }, 'COMEÇAR +XP')
    ) : ''
  );
}

function vazioDoHub(favorito) {
  return h('div', { class: 'estado-vazio hub-vazio' },
    h('div', { class: 'vazio-emoji', 'aria-hidden': 'true' }, mascote(favorito ? 'dormindo' : 'pensando', 96)),
    h('p', { class: 'vazio-titulo' }, favorito
      ? 'Nenhum favorito ainda. A estrela marca o treino.'
      : 'Nenhum treino com esse filtro.'),
    h('p', { class: 'vazio-sub' }, favorito
      ? 'Toque a estrela ao lado de um treino para guardar ele aqui.'
      : 'Troque a categoria ou limpe a busca para ver a lista.')
  );
}

export function pintarListaHub(focoId) {
  const lista = document.getElementById('lista-hub');
  const status = document.getElementById('hub-status');
  const visiveis = treinosVisiveis();
  const vazio = filtroHub.estrela
    ? 'Nenhum favorito ainda. A estrela marca o treino.'
    : 'Nenhum treino com esse filtro.';
  if (status) {
    const uStatus = !filtroHub.busca && !filtroHub.estrela ? unidadeAtual() : null;
    status.textContent = !visiveis.length ? vazio : uStatus ? `Unidade ${uStatus.n}. ${uStatus.c.titulo}.` : textoContagem(visiveis.length, filtroHub.categoria);
    status.classList.add('so-leitor');
  }
  document.querySelectorAll('[data-categoria-hub]').forEach(chip => {
    chip.setAttribute('aria-pressed', chip.getAttribute('data-categoria-hub') === filtroHub.categoria ? 'true' : 'false');
  });
  document.querySelectorAll('[data-ordem-hub]').forEach(chip => {
    chip.setAttribute('aria-pressed', estado.ordemHub === 'menos' ? 'true' : 'false');
  });
  document.querySelectorAll('[data-filtro-estrela]').forEach(chip => {
    chip.setAttribute('aria-pressed', filtroHub.estrela ? 'true' : 'false');
  });
  if (!lista) return;
  const passo = passoAtual();
  const atualId = passo.atual?.id || '';
  const chave = [
    filtroHub.categoria,
    filtroHub.busca,
    filtroHub.estrela ? '1' : '0',
    String(passo.unidade.n),
    atualId,
    estado.ordemHub,
    (estado.estrelas || []).join(','),
    visiveis.map(t => t.id).join(',')
  ].join('|');
  if (!focoId && lista.dataset.chave === chave && lista.childElementCount > 0) return;
  lista.dataset.chave = chave;
  const nos = [];
  if (!visiveis.length) {
    nos.push(vazioDoHub(filtroHub.estrela));
  } else if (!filtroHub.busca && !filtroHub.estrela) {
    const u = passo.unidade;
    const peso = t => treinoFeito(t, estado.stats, estado.nivelFala) ? 0 : t.id === atualId ? 1 : 2;
    const ordem = [...u.ts].sort((a, b) => peso(a) - peso(b));
    const itens = ordem.map(t => cartaoDoTreino(t, atualId));
    const iAt = itens.findIndex(el => el.classList.contains('passo-atual'));
    itens.splice(Math.min(itens.length, (iAt < 0 ? itens.length : iAt + 1) + 1), 0, marcoVivo(1));
    itens.push(marcoVivo(0));
    const ate = iAt < 0 ? 100 : Math.round(iAt / itens.length * 100);
    nos.push(h('div', { class: 'trilha-linha trilha-viva', role: 'list', 'aria-label': u.c.titulo, style: '--ate:' + ate + '%' }, itens));
  } else {
    const cats = filtroHub.categoria === 'todos'
      ? GRUPOS_HUB
      : GRUPOS_HUB.filter(c => c.id === filtroHub.categoria);
    const grupos = [
      ...cats.map(cat => ({ ...cat, ts: visiveis.filter(t => t.categoria === cat.id && t.trilha === 'dia') })),
      { id: 'tecnica', titulo: 'Trilha técnica', ts: visiveis.filter(t => t.trilha === 'tecnica') }
    ];
    for (const cat of grupos) {
      const grupo = ordenarTreinos(cat.ts, {
        modo: estado.ordemHub,
        stats: estado.stats
      });
      if (!grupo.length) continue;
      nos.push(h('section', { class: 'trilha-cat', 'data-cat': cat.id, 'aria-labelledby': `hub-cat-${cat.id}` },
        h('div', {
          id: `hub-cat-${cat.id}`,
          class: 'rotulo trilha-rotulo',
          role: 'heading',
          'aria-level': '3'
        }, cat.titulo),
        h('div', { class: 'trilha-linha', role: 'list' }, ...grupo.map(treino => cartaoDoTreino(treino, atualId)))
      ));
    }
  }
  lista.replaceChildren(...nos);
  if (!focoId) return;
  const alvo = lista.querySelector(`[data-estrela="${CSS.escape(focoId)}"]`);
  if (alvo) alvo.focus();
  else if (status) status.focus();
}

function garantirTrilha() {
  const hoje = diaLocalAgora();
  if (!estado.trilhaInicio) {
    estado.trilhaInicio = hoje;
    salvar();
  }
  return diaDaTrilha(estado.trilhaInicio, hoje);
}

function recomecarTrilha() {
  estado.trilhaInicio = diaLocalAgora();
  salvar();
  telaConversa();
}

function cartaoTrilha(info) {
  const frase = `${textoDoDia(info)} O treino de hoje é o recomendado.`;
  return h('div', {
    id: 'trilha-dia',
    class: 'card trilha-topo',
    role: 'region',
    'aria-label': `Trilha de 30 dias. ${frase}`
  },
    h('div', { class: 'nivel-titulo' }, 'Trilha de 30 dias'),
    h('p', { class: 'revisao-sub' }, frase),
    info.concluida
      ? h('button', { class: 'btn btn-branco', type: 'button', onclick: recomecarTrilha }, 'RECOMEÇAR')
      : ''
  );
}

function saudacaoDaHora() {
  const hora = new Date().getHours();
  if (hora < 12) return 'Bom dia';
  if (hora < 18) return 'Boa tarde';
  return 'Boa noite';
}

function passoAtual() {
  const us = unidadesHub();
  const cat = filtroHub.categoria;
  const doFiltro = us.filter(u => cat === 'todos' || u.c.id === cat);
  const rec = treinoRecomendado(treinosAbertos(), {
    nivel: estado.nivelFala,
    stats: estado.stats,
    padroes: resumoPadroes(8),
    deslizes: deslizesVencidos().length
  });
  return passoDaTrilha(doFiltro.length ? doFiltro : us, {
    escolhida: cat === 'todos' ? us[uniHub] : null,
    aberto: estado.treinoAberto,
    recomendado: rec?.treino?.id,
    stats: estado.stats,
    nivel: estado.nivelFala
  });
}

function blocoAgora(alvo) {
  if (!alvo) return '';
  return h('section', { class: 'agora', 'aria-label': 'Agora' },
    h('div', { class: 'rotulo', role: 'heading', 'aria-level': '2' }, 'Agora'),
    h('button', {
      class: 'card agora-card',
      type: 'button',
      'data-cat': alvo.categoria,
      onclick: () => abrirTreino(alvo.id)
    },
      h('span', { class: 'agora-emoji', 'aria-hidden': 'true' }, alvo.emoji),
      h('div', { class: 'revisao-textos' },
        h('div', { class: 'revisao-titulo' }, alvo.titulo),
        h('div', { class: 'revisao-sub' }, subDoTreino(alvo))
      )
    ),
    h('button', {
      class: 'btn btn-verde agora-comecar',
      type: 'button',
      onclick: () => abrirTreino(alvo.id)
    }, 'COMEÇAR')
  );
}

function heroDoHub(alvo) {
  const nv = nivelInfo();
  const streak = streakAtual();
  const pct = Math.round((nv.progresso || 0) * 100);
  const dia = streak === 1 ? 'dia' : 'dias';
  const selo = streak > 0
    ? h('span', {
      class: 'streak-selo',
      role: 'img',
      'aria-label': `${streak} ${dia} seguidos`
    },
      h('span', { 'aria-hidden': 'true' }, '🔥'),
      h('strong', {}, String(streak)),
      h('span', {}, dia)
    )
    : h('span', { class: 'comece-hoje' }, 'Comece hoje');
  return h('section', { class: 'hub-hero', 'aria-label': 'Sua fala de hoje' },
    h('div', { class: 'hub-hero-chip', 'aria-hidden': 'true' }, mascote('feliz', 56)),
    h('div', { class: 'hub-hero-corpo' },
      h('p', { class: 'hub-hero-ola' }, 'Bora falar hoje?'),
      h('p', { class: 'hub-hero-titulo' }, saudacaoDaHora()),
      h('div', { class: 'hub-hero-meta' },
        selo,
        h('span', {}, `Nível ${nv.numero}`),
        h('strong', {}, `${estado.xp} XP`)
      ),
      h('div', {
        class: 'progresso xp-trilha',
        role: 'progressbar',
        'aria-valuemin': '0',
        'aria-valuemax': '100',
        'aria-valuenow': String(pct),
        'aria-label': 'Progresso do nível'
      }, h('div', { style: `width:${pct}%` }))
    )
  );
}

function unidadesHub() {
  const out = [];
  for (const c of GRUPOS_HUB) {
    const ts = treinosAbertos().filter(t => t.categoria === c.id);
    for (let i = 0; i < ts.length; i += 4) out.push({ c, ts: ts.slice(i, i + 4), n: out.length + 1 });
  }
  return out;
}

function unidadeAtual() {
  return passoAtual().unidade;
}

function marcoVivo(bau) {
  return h('div', { class: 'hub-item trilha-item passo-vivo', role: 'listitem' },
    h('div', { class: bau ? 'bau-no' : 'trofeu-no', role: 'img', 'aria-label': bau ? 'Baú' : 'Troféu' }, bau ? '🎁' : '🏆'));
}

function bannerUnidade() {
  const u = unidadeAtual();
  const cor = CORU[u.c.id];
  const passos = u.ts.filter(contaNaTrilha);
  const feitos = passos.filter(t => treinoFeito(t, estado.stats, estado.nivelFala)).length;
  const total = passos.length || 1;
  const pct = Math.round(feitos / total * 100);
  return h('section', { id: 'banner-unidade', class: 'banner-unidade', style: '--bf:' + cor[0] + ';--bs:' + cor[1] },
    h('p', { class: 'banner-kicker' }, 'UNIDADE ' + u.n),
    h('h2', { class: 'banner-titulo' }, trilhaAberta() === 'tecnica' ? 'Na técnica' : cor[2]),
    h('div', { class: 'banner-passo' },
      h('span', { class: 'banner-conta' }, feitos + ' de ' + total),
      h('div', {
        class: 'banner-trilho',
        role: 'progressbar',
        'aria-valuemin': '0',
        'aria-valuemax': String(total),
        'aria-valuenow': String(feitos),
        'aria-label': 'Feitos na unidade ' + u.n
      }, h('div', { style: 'width:' + pct + '%' }))
    ),
    h('div', { class: 'banner-acoes' },
      h('button', { type: 'button', class: 'btn btn-branco', onclick: abrirGuia }, 'Guia'),
      h('button', { type: 'button', class: 'btn btn-branco', onclick: abrirUnidades }, 'Trocar unidade')
    )
  );
}

export function blocoFluencia() {
  const trilha = garantirTrilha();
  const rec = treinoRecomendado(treinosAbertos(), {
    nivel: estado.nivelFala,
    stats: estado.stats,
    padroes: resumoPadroes(8),
    deslizes: deslizesVencidos().length
  });
  const total = treinosVisiveis().length;
  const aberto = treinoContinuar(TREINOS, estado.treinoAberto);
  const continuar = aberto ? h('button', {
    class: 'card revisao',
    type: 'button',
    'data-continuar': '1',
    'aria-label': textoDoContinuar(aberto),
    onclick: () => abrirTreino(aberto.id)
  },
    h('span', { class: 'revisao-emoji' }, aberto.emoji),
    h('div', { class: 'revisao-textos' },
      h('div', { class: 'revisao-titulo' }, 'Continuar de onde parei'),
      h('div', { class: 'revisao-sub' }, aberto.titulo)
    ),
    h('span', { class: 'revisao-seta' }, '›')
  ) : '';
  const recomendado = rec ? h('button', {
    class: 'card revisao',
    type: 'button',
    'aria-label': `${textoDoDia(trilha)} Treino recomendado: ${rec.treino.titulo}. ${rec.porque}`,
    onclick: () => abrirTreino(rec.treino.id)
  },
    h('span', { class: 'revisao-emoji' }, rec.treino.emoji),
    h('div', { class: 'revisao-textos' },
      h('div', { class: 'revisao-titulo' }, 'Treino recomendado'),
      h('div', { class: 'revisao-sub' }, `${rec.treino.titulo}. ${rec.porque}`)
    ),
    h('span', { class: 'revisao-seta' }, '›')
  ) : '';
  const pecas = [
    h('div', { class: 'rotulo', role: 'heading', 'aria-level': '2' }, 'FLUÊNCIA'),
    cartaoTrilha(trilha),
    cartaoBalanco(),
    cartaoFila(),
    cartaoHoje(),
    cartaoEstreia(),
    cartaoSequencia(),
    cartaoComparacao(),
    cartaoPalavra(),
    cartaoGrupo(),
    cartaoEstrela(),
    cartaoAcerto(),
    cartaoPico(),
    cartaoApoio(),
    cartaoNota(),
    cartaoDias(),
    cartaoRitmo(),
    cartaoLacuna(),
    cartaoFalta(),
    cartaoDuracao(),
    cartaoUltima(),
    cartaoPrimeira(),
    cartaoHiato(),
    cartaoCostume(),
    cartaoMarca(),
    cartaoAuge(),
    cartaoSete(),
    cartaoSoma(),
    cartaoPorDia(),
    cartaoParte(),
    cartaoFora(),
    cartaoTotal(),
    cartaoLote(),
    cartaoSaldo(),
    cartaoPasso(),
    cartaoMaior(),
    cartaoMenor(),
    cartaoDiferenca(),
    cartaoMeio(),
    cartaoVariedade(),
    cartaoModa(),
    cartaoRepeticao(),
    cartaoExtensao(),
    cartaoVao(),
    cartaoProporcao(),
    cartaoCobertura(),
    cartaoIntervalo(),
    cartaoCadencia(),
    cartaoDensidade(),
    cartaoPeso(),
    cartaoSobra(),
    cartaoResto(),
    cartaoGrao(),
    cartaoCurto(),
    cartaoLongo(),
    cartaoSalto(),
    cartaoMediana(),
    cartaoMosaico(),
    cartaoTurno(),
    cartaoVirada(),
    cartaoFaixa(),
    cartaoAbertura(),
    cartaoEstacao(),
    cartaoFecho(),
    cartaoAusencia(),
    cartaoPratica(),
    cartaoReforco(),
    cartaoRecado(),
    cartaoVez(),
    cartaoRetorno(),
    cartaoFicha(),
    cartaoBaralho(),
    cartaoSombra(),
    cartaoPergunta(),
    cartaoEscuta(),
    cartaoSom(),
    cartaoVerbo(),
    cartaoNumero(),
    cartaoReducao(),
    cartaoExpressao(),
    cartaoIdioma(),
    recomendado,
    continuar
  ];
  const banner = bannerUnidade();
  const busca = h('div', { class: 'hub-busca' + (filtroHub.busca ? ' aberta' : '') },
      h('button', {
        type: 'button',
        class: 'pilula busca-icone',
        'aria-label': 'Buscar treino',
        'aria-expanded': filtroHub.busca ? 'true' : 'false',
        'aria-controls': 'busca-hub',
        onclick(ev) {
          const caixa = ev.currentTarget.parentElement;
          const aberta = !caixa.classList.contains('aberta');
          caixa.classList.toggle('aberta', aberta);
          ev.currentTarget.setAttribute('aria-expanded', aberta ? 'true' : 'false');
          if (aberta) document.getElementById('busca-hub')?.focus();
        }
      }, '🔎'),
      h('label', { class: 'so-leitor', for: 'busca-hub' }, 'Buscar treino'),
      h('div', { class: 'hub-busca-linha' },
        h('input', {
          id: 'busca-hub',
          class: 'entrada',
          type: 'search',
          autocomplete: 'off',
          placeholder: 'Nome ou assunto',
          'aria-label': 'Buscar treino',
          'aria-controls': 'lista-hub',
          value: filtroHub.busca,
          oninput: ev => {
            filtroHub = { ...filtroHub, busca: ev.target.value };
            document.querySelector('.busca-limpar')?.classList.toggle('oculta', !ev.target.value);
            pintarListaHub();
          }
        }),
        h('button', {
          type: 'button',
          class: 'busca-limpar' + (filtroHub.busca ? '' : ' oculta'),
          'aria-label': 'Limpar a busca',
          onclick() {
            filtroHub = { ...filtroHub, busca: '' };
            const campo = document.getElementById('busca-hub');
            if (campo) campo.value = '';
            this.classList.add('oculta');
            pintarListaHub();
            campo?.focus();
          }
        }, 'Limpar')
      )
    );
  banner.append(busca);
  return [
    seletorDeTrilha(),
    banner,
    // Filtro retirado da barra: Menos praticados
    h('p', { id: 'hub-status', class: 'revisao-sub so-leitor', role: 'status', 'aria-live': 'polite', 'aria-atomic': 'true', tabindex: '-1' }, textoContagem(total, filtroHub.categoria)),
    h('div', { id: 'lista-hub', 'aria-labelledby': 'hub-status' }),
    h('details', { class: 'hub-mais' },
      h('summary', { class: 'hub-mais-sum' }, 'Ver mais'),
      ...pecas
    )
  ];
}

function abrirGuia() {
  const u = unidadeAtual();
  const folha = h('div', { class: 'sheet-fundo', onclick(ev) { if (ev.target === folha) folha.remove(); } },
    h('div', { class: 'sheet', role: 'dialog', 'aria-label': 'Guia da unidade' },
      h('h2', {}, 'UNIDADE ' + u.n),
      h('p', {}, u.c.titulo + '. Fale cada nó. O verde é o feito. O anel azul é o de agora.'),
      h('button', { type: 'button', class: 'btn btn-verde', onclick() { folha.remove(); } }, 'FECHAR')
    )
  );
  document.body.append(folha);
}

function abrirUnidades() {
  const us = unidadesHub();
  const atual = unidadeAtual();
  const folha = h('div', { class: 'sheet-fundo', onclick(ev) { if (ev.target === folha) folha.remove(); } },
    h('div', { class: 'sheet', role: 'dialog', 'aria-label': 'Trocar unidade' },
      h('h2', {}, 'Trocar unidade'),
      h('div', { class: 'unidades-grade' }, us.map((u, i) => h('button', {
        type: 'button',
        class: 'unidade-tile',
        'data-cat': u.c.id,
        style: '--uf:' + CORU[u.c.id][0],
        'aria-pressed': u.n === atual.n ? 'true' : 'false',
        onclick() {
          uniHub = i;
          filtroHub = { ...filtroHub, categoria: 'todos', busca: '', estrela: false };
          folha.remove();
          telaConversa();
        },
        onkeydown(ev) {
          if (ev.key !== 'ArrowRight' && ev.key !== 'ArrowLeft') return;
          ev.preventDefault();
          const b = [...ev.currentTarget.parentElement.children];
          const i0 = b.indexOf(ev.currentTarget);
          b[(i0 + (ev.key === 'ArrowRight' ? 1 : -1) + b.length) % b.length].focus();
        }
      }, 'UNIDADE ' + u.n + ' ' + (trilhaAberta() === 'tecnica' ? u.c.titulo : CORU[u.c.id][2])))),
      h('button', {
        type: 'button',
        class: 'btn btn-branco',
        'data-filtro-estrela': '1',
        'aria-pressed': filtroHub.estrela ? 'true' : 'false',
        'aria-controls': 'lista-hub',
        onclick() {
          filtroHub = { ...filtroHub, estrela: !filtroHub.estrela, busca: '' };
          folha.remove();
          telaConversa();
        }
      }, 'Favoritos'),
      h('button', { type: 'button', class: 'btn btn-verde', onclick() { folha.remove(); } }, 'FECHAR')
    )
  );
  document.body.append(folha);
}

export function definirFiltroHub(valor) {
  filtroHub = valor;
}
