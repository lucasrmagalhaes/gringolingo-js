// Cartões do hub com o ritmo da fala, do saldo ao fecho.

import { estado } from './game.js';
import { textoDoLote, textoDoSaldo, textoDoPasso, textoDoMaior, textoDoMenor, textoDaDiferenca, textoDoMeio, textoDaVariedade, textoDaModa, textoDaRepeticao, textoDaExtensao, textoDoVao, textoDaProporcao, textoDaCobertura, textoDoIntervalo, textoDaCadencia, textoDaDensidade, textoDoPeso, textoDaSobra, textoDoResto, textoDoGrao, textoDoCurto, textoDoLongo, textoDoSalto, textoDaMediana, textoDoMosaico, textoDoTurno, textoDaVirada, textoDaFaixa, textoDaAbertura, textoDaEstacao, textoDoFecho } from './semana.js';
import { h } from './util.js';
import { diaLocalAgora } from './nucleo.js';
import { abrirTreino } from './mapa-treinos.js';

export function cartaoLote() {
  const info = textoDoLote(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-lote',
    class: 'card fala-lote',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'O lote'),
    h('p', {}, info.texto),
    typeof info.dias === 'number' ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('semana')
    }, 'VER A SEMANA') : ''
  );
}

export function cartaoSaldo() {
  const info = textoDoSaldo(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-saldo',
    class: 'card fala-saldo',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'O saldo'),
    h('p', {}, info.texto),
    typeof info.dias === 'number' ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('semana')
    }, 'VER A SEMANA') : ''
  );
}

export function cartaoPasso() {
  const info = textoDoPasso(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-passo',
    class: 'card fala-passo',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'O passo'),
    h('p', {}, info.texto),
    typeof info.dias === 'number' ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('semana')
    }, 'VER A SEMANA') : ''
  );
}

export function cartaoMaior() {
  const info = textoDoMaior(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-maior',
    class: 'card fala-maior',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'O maior'),
    h('p', {}, info.texto),
    typeof info.dias === 'number' ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('semana')
    }, 'VER A SEMANA') : ''
  );
}

export function cartaoMenor() {
  const info = textoDoMenor(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-menor',
    class: 'card fala-menor',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'O menor'),
    h('p', {}, info.texto),
    typeof info.dias === 'number' ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('semana')
    }, 'VER A SEMANA') : ''
  );
}

export function cartaoDiferenca() {
  const info = textoDaDiferenca(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-diferenca',
    class: 'card fala-diferenca',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'A diferença'),
    h('p', {}, info.texto),
    typeof info.dias === 'number' ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('semana')
    }, 'VER A SEMANA') : ''
  );
}

export function cartaoMeio() {
  const info = textoDoMeio(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-meio',
    class: 'card fala-meio',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'O meio'),
    h('p', {}, info.texto),
    typeof info.dias === 'number' ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('semana')
    }, 'VER A SEMANA') : ''
  );
}

export function cartaoVariedade() {
  const info = textoDaVariedade(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-variedade',
    class: 'card fala-variedade',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'A variedade'),
    h('p', {}, info.texto),
    typeof info.dias === 'number' ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('semana')
    }, 'VER A SEMANA') : ''
  );
}

export function cartaoModa() {
  const info = textoDaModa(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-moda',
    class: 'card fala-moda',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'A moda'),
    h('p', {}, info.texto),
    typeof info.dias === 'number' ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('semana')
    }, 'VER A SEMANA') : ''
  );
}

export function cartaoRepeticao() {
  const info = textoDaRepeticao(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-repeticao',
    class: 'card fala-repeticao',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'A repetição'),
    h('p', {}, info.texto),
    typeof info.dias === 'number' ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('semana')
    }, 'VER A SEMANA') : ''
  );
}

export function cartaoExtensao() {
  const info = textoDaExtensao(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-extensao',
    class: 'card fala-extensao',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'A extensão'),
    h('p', {}, info.texto),
    typeof info.dias === 'number' ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('semana')
    }, 'VER A SEMANA') : ''
  );
}

export function cartaoVao() {
  const info = textoDoVao(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-vao',
    class: 'card fala-vao',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'O vão'),
    h('p', {}, info.texto),
    typeof info.dias === 'number' ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('semana')
    }, 'VER A SEMANA') : ''
  );
}

export function cartaoProporcao() {
  const info = textoDaProporcao(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-proporcao',
    class: 'card fala-proporcao',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'A proporção'),
    h('p', {}, info.texto),
    typeof info.dias === 'number' ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('semana')
    }, 'VER A SEMANA') : ''
  );
}

export function cartaoCobertura() {
  const info = textoDaCobertura(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-cobertura',
    class: 'card fala-cobertura',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'A cobertura'),
    h('p', {}, info.texto),
    typeof info.dias === 'number' ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('semana')
    }, 'VER A SEMANA') : ''
  );
}

export function cartaoIntervalo() {
  const info = textoDoIntervalo(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-intervalo',
    class: 'card fala-intervalo',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'O intervalo'),
    h('p', {}, info.texto),
    typeof info.dias === 'number' ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('semana')
    }, 'VER A SEMANA') : ''
  );
}

export function cartaoCadencia() {
  const info = textoDaCadencia(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-cadencia',
    class: 'card fala-cadencia',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'A cadência'),
    h('p', {}, info.texto),
    typeof info.dias === 'number' ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('semana')
    }, 'VER A SEMANA') : ''
  );
}

export function cartaoDensidade() {
  const info = textoDaDensidade(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-densidade',
    class: 'card fala-densidade',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'A densidade'),
    h('p', {}, info.texto),
    typeof info.dias === 'number' ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('semana')
    }, 'VER A SEMANA') : ''
  );
}

export function cartaoPeso() {
  const info = textoDoPeso(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-peso',
    class: 'card fala-peso',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'O peso'),
    h('p', {}, info.texto),
    typeof info.dias === 'number' ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('semana')
    }, 'VER A SEMANA') : ''
  );
}

export function cartaoSobra() {
  const info = textoDaSobra(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-sobra',
    class: 'card fala-sobra',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'A sobra'),
    h('p', {}, info.texto),
    typeof info.dias === 'number' ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('semana')
    }, 'VER A SEMANA') : ''
  );
}

export function cartaoResto() {
  const info = textoDoResto(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-resto',
    class: 'card fala-resto',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'O resto'),
    h('p', {}, info.texto),
    typeof info.dias === 'number' ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('semana')
    }, 'VER A SEMANA') : ''
  );
}

export function cartaoGrao() {
  const info = textoDoGrao(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-grao',
    class: 'card fala-grao',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'O grão'),
    h('p', {}, info.texto),
    typeof info.dias === 'number' ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('semana')
    }, 'VER A SEMANA') : ''
  );
}

export function cartaoCurto() {
  const info = textoDoCurto(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-curto',
    class: 'card fala-curto',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'O curto'),
    h('p', {}, info.texto),
    typeof info.dias === 'number' ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('semana')
    }, 'VER A SEMANA') : ''
  );
}

export function cartaoLongo() {
  const info = textoDoLongo(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-longo',
    class: 'card fala-longo',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'O longo'),
    h('p', {}, info.texto),
    typeof info.dias === 'number' ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('semana')
    }, 'VER A SEMANA') : ''
  );
}

export function cartaoSalto() {
  const info = textoDoSalto(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-salto',
    class: 'card fala-salto',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'O salto'),
    h('p', {}, info.texto),
    typeof info.dias === 'number' ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('semana')
    }, 'VER A SEMANA') : ''
  );
}

export function cartaoMediana() {
  const info = textoDaMediana(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-mediana',
    class: 'card fala-mediana',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'A mediana'),
    h('p', {}, info.texto),
    typeof info.dias === 'number' ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('semana')
    }, 'VER A SEMANA') : ''
  );
}

export function cartaoMosaico() {
  const info = textoDoMosaico(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-mosaico',
    class: 'card fala-mosaico',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'O mosaico'),
    h('p', {}, info.texto),
    typeof info.dias === 'number' ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('semana')
    }, 'VER A SEMANA') : ''
  );
}

export function cartaoTurno() {
  const info = textoDoTurno(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-turno',
    class: 'card fala-turno',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'O turno'),
    h('p', {}, info.texto),
    typeof info.dias === 'number' ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('semana')
    }, 'VER A SEMANA') : ''
  );
}

export function cartaoVirada() {
  const info = textoDaVirada(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-virada',
    class: 'card fala-virada',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'A virada'),
    h('p', {}, info.texto),
    typeof info.dias === 'number' ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('semana')
    }, 'VER A SEMANA') : ''
  );
}

export function cartaoFaixa() {
  const info = textoDaFaixa(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-faixa',
    class: 'card fala-faixa',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'A faixa'),
    h('p', {}, info.texto),
    typeof info.dias === 'number' ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('semana')
    }, 'VER A SEMANA') : ''
  );
}

export function cartaoAbertura() {
  const info = textoDaAbertura(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-abertura',
    class: 'card fala-abertura',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'A abertura'),
    h('p', {}, info.texto),
    typeof info.dias === 'number' ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('semana')
    }, 'VER A SEMANA') : ''
  );
}

export function cartaoEstacao() {
  const info = textoDaEstacao(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-estacao',
    class: 'card fala-estacao',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'A estação'),
    h('p', {}, info.texto),
    typeof info.dias === 'number' ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('semana')
    }, 'VER A SEMANA') : ''
  );
}

export function cartaoFecho() {
  const info = textoDoFecho(estado.painel, diaLocalAgora());
  return h('div', {
    id: 'fala-fecho',
    class: 'card fala-fecho',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'O fecho'),
    h('p', {}, info.texto),
    typeof info.dias === 'number' ? h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick: () => abrirTreino('semana')
    }, 'VER A SEMANA') : ''
  );
}
