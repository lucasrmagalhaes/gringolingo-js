// Dicionário e trilhas de vocabulário.

import { mascote } from './mascote.js';
import { estado, definirItensExtras } from './game.js';
import { sons, falar } from './audio.js';
import { gerarExercicios } from './exercises.js';
import { h, amostra } from './util.js';
import { trilhasVocab, progressoTrilha, palavrasVocabAprendidas, temLicaoVocab } from './vocabulario.js';
import { buscar, carregarBanco, bancoCarregado, statusDoItem, totalDoCurso } from './dicionario.js';
import { ehFavorita, alternarFavorita } from './game.js';
import { app, telaAtiva, timerDeTela, limparTela, registrarRota, voltarTela, reduzirMovimento, definirTelaAtiva, definirSessao } from './nucleo.js';
import { palavrasNovas, semApresentacoes, telaExercicio } from './telas-licao.js';

export function botaoVocabulario() {
  if (!estado.stats.licoes) return '';
  const feitas = Object.keys(estado.licoes).filter(k => k.startsWith('vocab:')).length;
  return h('button', { class: 'card revisao vocab-atalho', type: 'button', onclick: () => telaVocabulario() },
    h('span', { class: 'revisao-emoji' }, '🚀'),
    h('div', { class: 'revisao-textos' },
      h('div', { class: 'revisao-titulo' }, 'Expansão de Vocabulário'),
      h('div', { class: 'revisao-sub' }, feitas
        ? `${feitas} liç${feitas === 1 ? 'ão' : 'ões'} de vocabulário feitas. Bora buscar mais?`
        : 'As 2.700+ palavras mais usadas do inglês, em lições de 7')
    ),
    h('span', { class: 'revisao-seta' }, '📚')
  );
}

export async function telaVocabulario() {
  limparTela();
  window.scrollTo(0, 0);
  definirTelaAtiva('vocabulario');
  registrarRota('vocabulario');
  app.innerHTML = '';
  const area = h('div', {});
  app.append(
    h('div', { class: 'topo' },
      h('button', { class: 'pilula btn-perfil', type: 'button', 'aria-label': 'Voltar', onclick: () => voltarTela() }, '← Voltar'),
      h('div', { class: 'espaco' }),
      h('div', { class: 'logo', role: 'heading', 'aria-level': '1' }, '🚀 Expansão')
    ),
    h('div', { class: 'card' },
      h('div', { class: 'nivel-titulo' }, 'Todo o vocabulário que importa'),
      h('div', { class: 'revisao-sub' }, 'As palavras mais frequentes do inglês além do curso, em quatro trilhas. Cada palavra nova é apresentada antes de ser cobrada, e depois entra na sua agenda de revisão como qualquer outra.')
    ),
    area
  );
  area.append(...Array.from({ length: 4 }, () => esqueleto()));
  const banco = await carregarBanco();
  if (telaAtiva !== 'vocabulario') return;
  area.innerHTML = '';
  if (!banco.length) {
    area.append(h('div', { class: 'card' },
      h('div', { class: 'nivel-titulo' }, '📡 O banco de palavras não carregou'),
      h('div', { class: 'revisao-sub' }, 'Sem conexão? As trilhas precisam do banco do dicionário na primeira vez.'),
      h('div', { class: 'vocab-botoes' }, h('button', { class: 'btn btn-azul', type: 'button', onclick: () => telaVocabulario() }, 'TENTAR DE NOVO'))
    ));
    return;
  }
  trilhasVocab(banco).forEach(t => {
    const p = progressoTrilha(t, estado.licoes);
    const pct = p.total ? Math.round(p.feitas / p.total * 100) : 0;
    area.append(h('div', { class: 'card vocab-trilha', style: `--cor-unidade:${t.cor}` },
      h('div', { class: 'vocab-cab' },
        h('span', { class: 'revisao-emoji' }, t.emoji),
        h('div', { class: 'revisao-textos' },
          h('div', { class: 'revisao-titulo' }, t.titulo),
          h('div', { class: 'revisao-sub' }, t.sub)
        )
      ),
      h('div', { class: 'progresso vocab-prog' }, h('div', { style: `width:${pct}%` })),
      h('div', { class: 'vocab-resumo' },
        h('span', {}, `${p.palavras} de ${t.palavras.length} palavras`),
        h('span', {}, `${p.feitas}/${p.total} lições`)
      ),
      h('div', { class: 'vocab-botoes' },
        p.proxima ? h('button', {
          class: 'btn btn-verde',
          type: 'button',
          onclick: () => iniciarLicaoVocab(p.proxima, t.palavras)
        }, p.feitas ? 'CONTINUAR' : 'COMEÇAR') : h('span', { class: 'dic-tag' }, '🏆 Trilha completa!'),
        p.ultimaFeita ? h('button', {
          class: 'btn btn-branco',
          type: 'button',
          onclick: () => iniciarLicaoVocab(p.ultimaFeita, t.palavras)
        }, 'REVER') : '',
        p.proxima ? h('span', { class: 'vocab-proxima', lang: 'en' }, p.proxima.titulo) : ''
      )
    ));
  });
}

export function iniciarLicaoVocab(licao, poolTrilha) {
  const pool = [...licao.itens, ...amostra(poolTrilha, 30)];
  const fila = gerarExercicios(licao.itens, pool, Math.max(8, Math.ceil(licao.itens.length * 1.2)), palavrasNovas(licao.itens));
  definirSessao({
    tipo: 'licao', vocabLicao: licao, vocabPool: poolTrilha, licao, pool, fila, itens: licao.itens,
    idx: 0, planejados: semApresentacoes(fila), acertos: 0, respostas: 0,
    xp: 0, combo: 0, comboMax: 0, erros: [], resultados: new Map()
  });
  telaExercicio();
}

export function atualizarItensExtras() {
  if (!temLicaoVocab(estado.licoes)) {
    definirItensExtras([]);
    return;
  }
  carregarBanco().then(banco => definirItensExtras(palavrasVocabAprendidas(banco, estado.licoes)));
}

export function botaoDicionario() {
  const extra = bancoCarregado()?.length;
  return h('button', { class: 'card dicionario-atalho', type: 'button', onclick: () => telaDicionario() },
    h('span', { class: 'revisao-emoji' }, '📖'),
    h('div', { class: 'revisao-textos' },
      h('div', { class: 'revisao-titulo' }, 'Dicionário'),
      h('div', { class: 'revisao-sub' }, extra
        ? `Busque em inglês ou português entre ${totalDoCurso() + extra} palavras`
        : 'Busque qualquer palavra em inglês ou português')
    ),
    h('span', { class: 'revisao-seta' }, '🔎')
  );
}

export function telaDicionario() {
  limparTela();
  window.scrollTo(0, 0);
  definirTelaAtiva('dicionario');
  registrarRota('dicionario');
  app.innerHTML = '';
  const busca = h('input', {
    class: 'entrada busca-dic',
    type: 'search',
    placeholder: 'Buscar em inglês ou português…',
    autocomplete: 'off',
    autocapitalize: 'off',
    spellcheck: 'false',
    'aria-label': 'Buscar palavra'
  });
  const limparBusca = h('button', {
    class: 'dic-limpar oculta',
    type: 'button',
    'aria-label': 'Limpar a busca do dicionário',
    onclick() {
      busca.value = '';
      this.classList.add('oculta');
      this.parentElement?.classList.remove('com-limpar');
      desenhar();
      busca.focus();
    }
  }, 'Limpar');
  const lista = h('div', { class: 'dic-lista', role: 'list' });
  const contador = h('div', { class: 'dic-contador', role: 'status', 'aria-live': 'polite' });
  const aviso = h('div', { role: 'status' });
  const filtros = ['todas', 'curso', 'aprendidas', 'revisar'];
  const nomes = { todas: 'Todas', curso: 'Do curso', aprendidas: 'Aprendidas', revisar: 'Revisar' };
  let filtro = 'todas';
  const chips = h('div', { class: 'metas dic-filtros', role: 'group', 'aria-label': 'Filtrar palavras' },
    filtros.map(f => {
      const b = h('button', {
        class: 'meta-opcao' + (f === filtro ? ' ativa' : ''),
        type: 'button',
        'aria-pressed': f === filtro ? 'true' : 'false',
        onclick() {
          filtro = f;
          [...chips.children].forEach(c => {
            const ativo = c.textContent === nomes[f];
            c.classList.toggle('ativa', ativo);
            c.setAttribute('aria-pressed', ativo ? 'true' : 'false');
          });
          desenhar();
        }
      }, nomes[f]);
      return b;
    })
  );
  function desenhar() {
    const achados = buscar(busca.value, filtro);
    lista.innerHTML = '';
    contador.classList.remove('estado-carregando');
    contador.textContent = achados.length
      ? `${achados.length}${achados.length === 60 ? '+' : ''} resultado${achados.length > 1 ? 's' : ''}`
      : '';
    if (!achados.length) {
      lista.append(vazio(busca.value, filtro, () => {
        busca.value = '';
        limparBusca.classList.add('oculta');
        limparBusca.parentElement?.classList.remove('com-limpar');
        desenhar();
        busca.focus();
      }));
      return;
    }
    achados.forEach((v, i) => {
      const el = verbete(v);
      if (i < 10 && !reduzirMovimento()) el.style.animationDelay = i * 0.03 + 's';
      lista.append(el);
    });
  }
  let timerBusca = null;
  busca.addEventListener('input', () => {
    const tem = Boolean(busca.value);
    limparBusca.classList.toggle('oculta', !tem);
    limparBusca.parentElement?.classList.toggle('com-limpar', tem);
    clearTimeout(timerBusca);
    timerBusca = timerDeTela(desenhar, 120);
  });
  app.append(
    h('div', { class: 'topo' },
      h('button', { class: 'pilula btn-perfil', type: 'button', 'aria-label': 'Voltar', onclick: () => voltarTela() }, '← Voltar'),
      h('div', { class: 'espaco' }),
      h('div', { class: 'logo', role: 'heading', 'aria-level': '1' }, '📖 Dicionário')
    ),
    h('div', { class: 'campo-busca' },
      h('span', { class: 'campo-busca-icone', 'aria-hidden': 'true' }, '🔎'),
      busca,
      limparBusca
    ),
    chips,
    contador,
    aviso,
    lista
  );
  function carregar() {
    aviso.replaceChildren();
    contador.classList.add('estado-carregando');
    contador.replaceChildren(
      h('span', { class: 'carregando-anel', 'aria-hidden': 'true' }),
      h('span', {}, 'Carregando o banco de palavras…')
    );
    lista.replaceChildren(...Array.from({ length: 6 }, () => esqueleto()));
    carregarBanco().then(() => {
      if (telaAtiva !== 'dicionario') return;
      desenhar();
      if (!bancoCarregado()) aviso.replaceChildren(avisoSemBanco(carregar));
    });
  }
  if (bancoCarregado()) desenhar();
  else carregar();
  busca.focus({ preventScroll: true });
}

function avisoSemBanco(tentar) {
  return h('div', { class: 'card' },
    h('div', { class: 'nivel-titulo' }, '📡 O banco de palavras não carregou'),
    h('div', { class: 'revisao-sub' }, 'Por enquanto, a busca mostra só as palavras do curso. Confira a internet e tente de novo.'),
    h('div', { class: 'vocab-botoes' }, h('button', { class: 'btn btn-azul', type: 'button', onclick: tentar }, 'TENTAR DE NOVO'))
  );
}

function esqueleto() {
  return h('div', { class: 'dic-item esqueleto', 'aria-hidden': 'true' },
    h('div', { class: 'esq-bloco esq-som' }),
    h('div', { class: 'dic-corpo' },
      h('div', { class: 'esq-bloco esq-linha1' }),
      h('div', { class: 'esq-bloco esq-linha2' })
    ),
    h('div', { class: 'esq-bloco esq-tag' })
  );
}

const VAZIOS = {
  aprendidas: { emoji: '🌱', titulo: 'Nenhuma palavra aprendida ainda', sub: 'Complete uma lição e elas aparecem aqui com o status da sua memória.' },
  revisar: { emoji: '🎉', titulo: 'Nada para revisar!', sub: 'Sua memória está em dia. Volte amanhã ou avance na trilha.' },
  curso: { emoji: '🔎', titulo: 'Nada no curso com esse termo', sub: 'Tente o filtro "Todas" para procurar no dicionário completo.' },
  todas: { emoji: '🤔', titulo: 'Nada encontrado', sub: 'Confira a grafia ou tente outra palavra. A busca aceita português e inglês.' }
};

function vazio(termo, filtro, aoLimpar) {
  const conf = termo ? (filtro === 'curso' ? VAZIOS.curso : VAZIOS.todas) : VAZIOS[filtro] ?? VAZIOS.todas;
  return h('div', { class: 'estado-vazio' },
    h('div', { class: 'vazio-emoji' }, mascote(termo ? 'pensando' : 'dormindo', 84)),
    h('div', { class: 'vazio-emoji-pequeno' }, conf.emoji),
    h('div', { class: 'vazio-titulo' }, conf.titulo),
    h('div', { class: 'vazio-sub' }, conf.sub),
    termo ? h('button', { class: 'btn btn-branco', type: 'button', onclick: aoLimpar }, 'LIMPAR BUSCA') : ''
  );
}

const CLASSES = { verbo: 'verbo', subst: 'substantivo', adj: 'adjetivo', adv: 'advérbio', prep: 'preposição', pron: 'pronome', conj: 'conjunção', num: 'número', interj: 'interjeição' };

function verbete(v) {
  const st = v.doCurso || estado.itens[v.en] ? statusDoItem(v.en) : null;
  const fav = h('button', {
    class: 'dic-fav' + (ehFavorita(v.en) ? ' ativa' : ''),
    type: 'button',
    'aria-label': (ehFavorita(v.en) ? 'Tirar' : 'Adicionar') + ' ' + v.en + ' da Minha Lista',
    'aria-pressed': ehFavorita(v.en) ? 'true' : 'false',
    title: 'Minha Lista',
    onclick(e) {
      e.stopPropagation();
      const agora = alternarFavorita({ en: v.en, pt: v.pt, classe: v.classe });
      fav.classList.toggle('ativa', agora);
      fav.setAttribute('aria-pressed', agora ? 'true' : 'false');
      sons.toque();
    }
  }, '⭐');
  return h('div', { class: 'dic-item', role: 'listitem' },
    h('button', {
      class: 'btn-som dic-som',
      type: 'button',
      'aria-label': 'Ouvir ' + v.en,
      onclick: () => falar(v.en)
    }, '🔊'),
    h('div', { class: 'dic-corpo' },
      h('div', { class: 'dic-en', lang: 'en' }, v.en),
      h('div', { class: 'dic-pt' }, v.pt.join(' · ')),
      v.nota ? h('div', { class: 'dic-nota' }, '💡 ' + v.nota) : ''
    ),
    h('div', { class: 'dic-tags' },
      v.classe ? h('span', { class: 'dic-tag' }, CLASSES[v.classe] ?? v.classe) : '',
      v.doCurso ? h('span', { class: 'dic-tag dic-unidade', style: `--cor-unidade:${v.cor}` }, v.unidadeEmoji + ' ' + v.unidade) : '',
      st ? h('span', { class: 'dic-tag dic-status ' + st.id, title: st.texto }, st.emoji + ' ' + st.texto) : ''
    ),
    fav
  );
}
