// Cartões do hub com a conta da semana, do balanço ao total.

import { estado, deslizesVencidos, resumoPadroes } from './game.js';
import { textoDaPalavra } from './caderno.js';
import { balancoDaSemana, textoDeHoje, textoDaSequencia, textoDaComparacao, textoDoAcerto, textoDoPico, textoDoApoio, textoDaNota, textoDosDias, textoDoRitmo, textoDaLacuna, textoDaMeta, textoDaDuracao, textoDaUltima, textoDaPrimeira, textoDoHiato, textoDoCostume, textoDaMarca, textoDoAuge, textoDoSete, textoDaSoma, textoDoPorDia, textoDaParte, textoDoFora, textoDoTotal } from './semana.js';
import { resumoDaFila } from './espaco.js';
import { TREINOS, treinoRecomendado, textoDaEstreia, textoDoGrupo, textoDaEstrela } from './hub.js';
import { h } from './util.js';
import { diaLocalAgora } from './nucleo.js';
import { filtroHub, treinosAbertos, pintarListaHub, definirFiltroHub } from './hub-treinos.js';
import { abrirTreino } from './mapa-treinos.js';

export function cartaoBalanco() {
  const b = balancoDaSemana(estado.painel, diaLocalAgora(), estado.metaMinutos);
  return h('div', {
    id: 'balanco-semana',
    class: 'card balanco',
    role: 'region',
    'aria-label': b.texto
  },
    h('div', { class: 'nivel-titulo' }, 'Esta semana'),
    h('p', {}, b.texto),
    h('div', {
      class: 'progresso',
      role: 'meter',
      'aria-valuemin': '0',
      'aria-valuemax': String(b.meta),
      'aria-valuenow': String(Math.min(b.minutos, b.meta)),
      'aria-valuetext': b.texto,
      'aria-label': b.texto
    }, h('div', { style: `width:${b.pct}%` })),
    h('button', { class: 'btn btn-branco', type: 'button', onclick: () => abrirTreino('semana') }, 'VER A SEMANA')
  );
}

export function cartaoFila() {
  const fila = resumoDaFila(estado.agendaFala, diaLocalAgora());
  const rotulo = fila.dica ? `${fila.texto} ${fila.dica}` : fila.texto;
  const miolo = [
    h('div', { class: 'nivel-titulo' }, 'Para rever'),
    h('p', {}, fila.texto)
  ];
  if (fila.dica) miolo.push(h('p', { class: 'revisao-sub' }, fila.dica));
  if (fila.n > 0) {
    miolo.push(h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('deslize')
    }, 'REVER AGORA'));
  }
  return h('div', {
    id: 'fila-fala',
    class: 'card fila-fala',
    role: 'region',
    'aria-label': rotulo
  }, ...miolo);
}

export function cartaoHoje() {
  const hoje = textoDeHoje(estado.painel, diaLocalAgora());
  const vazio = hoje.treinos === 0 && hoje.minutos === 0;
  return h('div', {
    id: 'fala-hoje',
    class: 'card fala-hoje',
    role: 'region',
    'aria-label': hoje.texto
  },
    h('div', { class: 'nivel-titulo' }, 'Hoje'),
    h('p', {}, hoje.texto),
    vazio ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick() {
        const rec = treinoRecomendado(treinosAbertos(), {
          nivel: estado.nivelFala,
          stats: estado.stats,
          padroes: resumoPadroes(8),
          deslizes: deslizesVencidos().length
        });
        if (rec?.treino) abrirTreino(rec.treino.id);
      }
    }, 'FALAR AGORA') : ''
  );
}

export function cartaoEstreia() {
  const info = textoDaEstreia(treinosAbertos(), estado.stats);
  return h('div', {
    id: 'sem-pratica',
    class: 'card sem-pratica',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'Sem prática'),
    h('p', {}, info.texto),
    info.treino ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino(info.treino.id)
    }, 'ESTREAR') : ''
  );
}

export function cartaoSequencia() {
  const info = textoDaSequencia(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-sequencia',
    class: 'card fala-sequencia',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'Sequência'),
    h('p', {}, info.texto),
    info.emRisco ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick() {
        const rec = treinoRecomendado(treinosAbertos(), {
          nivel: estado.nivelFala,
          stats: estado.stats,
          padroes: resumoPadroes(8),
          deslizes: deslizesVencidos().length
        });
        if (rec?.treino) abrirTreino(rec.treino.id);
      }
    }, 'FALAR HOJE') : ''
  );
}

export function cartaoComparacao() {
  const info = textoDaComparacao(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-comparacao',
    class: 'card fala-comparacao',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'Semana anterior'),
    h('p', {}, info.texto),
    info.atras ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick() {
        const rec = treinoRecomendado(treinosAbertos(), {
          nivel: estado.nivelFala,
          stats: estado.stats,
          padroes: resumoPadroes(8),
          deslizes: deslizesVencidos().length
        });
        if (rec?.treino) abrirTreino(rec.treino.id);
      }
    }, 'FALAR MAIS') : ''
  );
}

export function cartaoPalavra() {
  const info = textoDaPalavra(estado.errosFala);
  return h('div', {
    id: 'fala-palavra',
    class: 'card fala-palavra',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'A palavra'),
    h('p', {}, info.texto),
    info.n > 0 ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('caderno')
    }, 'REPETIR') : ''
  );
}

export function cartaoGrupo() {
  const info = textoDoGrupo(treinosAbertos(), estado.stats);
  return h('div', {
    id: 'fala-grupo',
    class: 'card fala-grupo',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'O grupo'),
    h('p', {}, info.texto),
    info.id ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick() {
        definirFiltroHub({ ...filtroHub, categoria: info.id, busca: '', estrela: false });
        pintarListaHub();
        document.getElementById('lista-hub')?.scrollIntoView({ block: 'start' });
      }
    }, 'VER O GRUPO') : ''
  );
}

export function cartaoEstrela() {
  const info = textoDaEstrela(TREINOS, estado.estrelas, estado.stats);
  return h('div', {
    id: 'fala-estrela',
    class: 'card fala-estrela',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'A estrela'),
    h('p', {}, info.texto),
    info.n > 0 ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick() {
        definirFiltroHub({ ...filtroHub, categoria: 'todos', busca: '', estrela: true });
        pintarListaHub();
        document.getElementById('lista-hub')?.scrollIntoView({ block: 'start' });
      }
    }, 'VER FAVORITOS') : ''
  );
}

export function cartaoAcerto() {
  const info = textoDoAcerto(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-acerto',
    class: 'card fala-acerto',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'O acerto'),
    h('p', {}, info.texto),
    info.respostas > 0 ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('semana')
    }, 'VER O HISTÓRICO') : ''
  );
}

export function cartaoPico() {
  const info = textoDoPico(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-pico',
    class: 'card fala-pico',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'O pico'),
    h('p', {}, info.texto),
    info.minutos > 0 ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('semana')
    }, 'VER OS DIAS') : ''
  );
}

export function cartaoApoio() {
  const info = textoDoApoio(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-apoio',
    class: 'card fala-apoio',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'O apoio'),
    h('p', {}, info.texto),
    info.n > 0 ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('mes')
    }, 'VER O MÊS') : ''
  );
}

export function cartaoNota() {
  const info = textoDaNota(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-nota',
    class: 'card fala-nota',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'A nota'),
    h('p', {}, info.texto),
    info.n > 0 ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('mes')
    }, 'VER O MÊS') : ''
  );
}

export function cartaoDias() {
  const info = textoDosDias(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-dias',
    class: 'card fala-dias',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'Os dias'),
    h('p', {}, info.texto),
    info.n > 0 ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('semana')
    }, 'VER OS DIAS') : ''
  );
}

export function cartaoRitmo() {
  const info = textoDoRitmo(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-ritmo',
    class: 'card fala-ritmo',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'O ritmo'),
    h('p', {}, info.texto),
    info.dias > 0 ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('semana')
    }, 'VER A SEMANA') : ''
  );
}

export function cartaoLacuna() {
  const info = textoDaLacuna(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-lacuna',
    class: 'card fala-lacuna',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'A lacuna'),
    h('p', {}, info.texto),
    info.n > 0 ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('semana')
    }, 'VER A SEMANA') : ''
  );
}

export function cartaoFalta() {
  const info = textoDaMeta(estado.painel, diaLocalAgora(), estado.metaMinutos);
  return h('div', {
    id: 'fala-meta',
    class: 'card fala-meta',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'A meta'),
    h('p', {}, info.texto),
    info.falta > 0 ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('semana')
    }, 'VER A SEMANA') : ''
  );
}

export function cartaoDuracao() {
  const info = textoDaDuracao(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-duracao',
    class: 'card fala-duracao',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'A duração'),
    h('p', {}, info.texto),
    info.segundos > 0 ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('semana')
    }, 'VER A SEMANA') : ''
  );
}

export function cartaoUltima() {
  const info = textoDaUltima(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-ultima',
    class: 'card fala-ultima',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'A última'),
    h('p', {}, info.texto),
    typeof info.dias === 'number' ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('semana')
    }, 'VER A SEMANA') : ''
  );
}

export function cartaoPrimeira() {
  const info = textoDaPrimeira(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-primeira',
    class: 'card fala-primeira',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'A primeira'),
    h('p', {}, info.texto),
    typeof info.dias === 'number' ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('semana')
    }, 'VER A SEMANA') : ''
  );
}

export function cartaoHiato() {
  const info = textoDoHiato(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-hiato',
    class: 'card fala-hiato',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'O hiato'),
    h('p', {}, info.texto),
    typeof info.dias === 'number' ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('semana')
    }, 'VER A SEMANA') : ''
  );
}

export function cartaoCostume() {
  const info = textoDoCostume(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-costume',
    class: 'card fala-costume',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'O costume'),
    h('p', {}, info.texto),
    typeof info.dias === 'number' ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('semana')
    }, 'VER A SEMANA') : ''
  );
}

export function cartaoMarca() {
  const info = textoDaMarca(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-marca',
    class: 'card fala-marca',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'A marca'),
    h('p', {}, info.texto),
    typeof info.dias === 'number' ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('semana')
    }, 'VER A SEMANA') : ''
  );
}

export function cartaoAuge() {
  const info = textoDoAuge(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-auge',
    class: 'card fala-auge',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'O auge'),
    h('p', {}, info.texto),
    typeof info.dias === 'number' ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('semana')
    }, 'VER A SEMANA') : ''
  );
}

export function cartaoSete() {
  const info = textoDoSete(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-sete',
    class: 'card fala-sete',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'O sete'),
    h('p', {}, info.texto),
    typeof info.dias === 'number' ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('semana')
    }, 'VER A SEMANA') : ''
  );
}

export function cartaoSoma() {
  const info = textoDaSoma(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-soma',
    class: 'card fala-soma',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'A soma'),
    h('p', {}, info.texto),
    typeof info.dias === 'number' ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('semana')
    }, 'VER A SEMANA') : ''
  );
}

export function cartaoPorDia() {
  const info = textoDoPorDia(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-pordia',
    class: 'card fala-pordia',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'Por dia'),
    h('p', {}, info.texto),
    typeof info.dias === 'number' ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('semana')
    }, 'VER A SEMANA') : ''
  );
}

export function cartaoParte() {
  const info = textoDaParte(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-parte',
    class: 'card fala-parte',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'A parte'),
    h('p', {}, info.texto),
    typeof info.dias === 'number' ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('semana')
    }, 'VER A SEMANA') : ''
  );
}

export function cartaoFora() {
  const info = textoDoFora(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-fora',
    class: 'card fala-fora',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'O fora'),
    h('p', {}, info.texto),
    typeof info.dias === 'number' ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('semana')
    }, 'VER A SEMANA') : ''
  );
}

export function cartaoTotal() {
  const info = textoDoTotal(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-total',
    class: 'card fala-total',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'O total'),
    h('p', {}, info.texto),
    typeof info.dias === 'number' ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('semana')
    }, 'VER A SEMANA') : ''
  );
}
