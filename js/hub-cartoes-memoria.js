// Cartões do hub que pedem uma prática, da ausência ao idioma.

import { VERBOS, SUJEITOS } from './data.js';
import { estado, itensAprendidos } from './game.js';
import { FRASES_SOMBRA } from './conversa.js';
import { SONS, CLIPS } from './pronuncia.js';
import { REDUCOES, FRASAIS } from './fluencia.js';
import { IDIOMAS, perguntaDoDia } from './tecnico.js';
import { NUMEROS } from './ensaio.js';
import { textoDaAusencia, textoDaPratica, textoDoReforco, textoDoRecado, textoDaVez, textoDoRetorno, textoDaFicha, textoDoBaralho, textoDaSombraDia, textoDaPergunta, textoDaEscuta, textoDoSom, textoDoVerbo, textoDoNumero, textoDaReducao, textoDaExpressao, textoDoIdioma } from './semana.js';
import { TREINOS } from './hub.js';
import { FRASES } from './frases.js';
import { h } from './util.js';
import { diaLocalAgora } from './nucleo.js';
import { abrirReducao, abrirFrasal } from './treinos-fluencia.js';
import { abrirPronuncia, abrirOuvido } from './telas-ouvir.js';
import { abrirNumero } from './treinos-escuta.js';
import { abrirIdioma, telaPerguntaDia } from './treinos-tecnico.js';
import { pintarSombra, telaFrases, abrirPratica, definirSombraSessao } from './telas-frases.js';
import { iniciarRevisao } from './telas-licao.js';
import { iniciarVerbos } from './telas-revisao.js';
import { filtroHub, treinosAbertos, pintarListaHub, definirFiltroHub } from './hub-treinos.js';
import { abrirTreino } from './mapa-treinos.js';

export function cartaoAusencia() {
  const info = textoDaAusencia(estado.painel, diaLocalAgora());
  const verGrupo = info.id ? h('button', {
    class: 'btn btn-branco',
    type: 'button',
    onclick() {
      definirFiltroHub({ ...filtroHub, categoria: info.id, busca: '', estrela: false });
      pintarListaHub();
      document.getElementById('lista-hub')?.scrollIntoView({ block: 'start' });
    }
  }, 'VER O GRUPO') : '';
  const verSemana = !info.id && typeof info.dias === 'number' ? h('button', {
    class: 'btn btn-branco',
    type: 'button',
    onclick: () => abrirTreino('semana')
  }, 'VER A SEMANA') : '';
  return h('div', {
    id: 'fala-ausencia',
    class: 'card fala-ausencia',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'A ausência'),
    h('p', {}, info.texto),
    verGrupo,
    verSemana
  );
}

export function cartaoPratica() {
  const info = textoDaPratica(estado.painel, diaLocalAgora(), treinosAbertos(), estado.stats);
  const comecar = info.id ? h('button', {
    class: 'btn btn-branco',
    type: 'button',
    onclick: () => abrirTreino(info.id)
  }, 'COMEÇAR') : '';
  const verSemana = !info.id && typeof info.dias === 'number' ? h('button', {
    class: 'btn btn-branco',
    type: 'button',
    onclick: () => abrirTreino('semana')
  }, 'VER A SEMANA') : '';
  return h('div', {
    id: 'fala-pratica',
    class: 'card fala-pratica',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'A prática'),
    h('p', {}, info.texto),
    comecar,
    verSemana
  );
}

export function cartaoReforco() {
  const info = textoDoReforco(estado.painel, diaLocalAgora(), treinosAbertos(), estado.stats);
  const comecar = info.id ? h('button', {
    class: 'btn btn-branco',
    type: 'button',
    onclick: () => abrirTreino(info.id)
  }, 'COMEÇAR') : '';
  const verSemana = !info.id && typeof info.dias === 'number' ? h('button', {
    class: 'btn btn-branco',
    type: 'button',
    onclick: () => abrirTreino('semana')
  }, 'VER A SEMANA') : '';
  return h('div', {
    id: 'fala-reforco',
    class: 'card fala-reforco',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'O reforço'),
    h('p', {}, info.texto),
    comecar,
    verSemana
  );
}

export function cartaoRecado() {
  const info = textoDoRecado(estado.painel, diaLocalAgora(), treinosAbertos(), estado.stats);
  const comecar = info.id ? h('button', {
    class: 'btn btn-branco',
    type: 'button',
    onclick: () => abrirTreino(info.id)
  }, 'COMEÇAR') : '';
  const verSemana = !info.id && typeof info.dias === 'number' ? h('button', {
    class: 'btn btn-branco',
    type: 'button',
    onclick: () => abrirTreino('semana')
  }, 'VER A SEMANA') : '';
  return h('div', {
    id: 'fala-recado',
    class: 'card fala-recado',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'O recado'),
    h('p', {}, info.texto),
    comecar,
    verSemana
  );
}

export function cartaoVez() {
  const info = textoDaVez(TREINOS, estado.estrelas, estado.stats);
  const comecar = info.id ? h('button', {
    class: 'btn btn-branco',
    type: 'button',
    onclick: () => abrirTreino(info.id)
  }, 'COMEÇAR') : '';
  return h('div', {
    id: 'fala-vez',
    class: 'card fala-vez',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'A vez'),
    h('p', {}, info.texto),
    comecar
  );
}

export function cartaoRetorno() {
  const info = textoDoRetorno(estado.agendaFala, diaLocalAgora(), estado.errosFala);
  const comecar = info.id ? h('button', {
    class: 'btn btn-branco',
    type: 'button',
    onclick: () => abrirTreino(info.id)
  }, 'COMEÇAR') : '';
  return h('div', {
    id: 'fala-retorno',
    class: 'card fala-retorno',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'O retorno'),
    h('p', {}, info.texto),
    comecar
  );
}

export function cartaoFicha() {
  const info = textoDaFicha(fichasDaMemoria(), diaLocalAgora());
  const comecar = info.en ? h('button', {
    class: 'btn btn-branco',
    type: 'button',
    onclick: () => iniciarRevisao()
  }, 'COMEÇAR') : '';
  return h('div', {
    id: 'fala-ficha',
    class: 'card fala-ficha',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'A ficha'),
    h('p', {}, info.texto),
    comecar
  );
}

function fichasDaMemoria() {
  return itensAprendidos().map(item => {
    const agenda = item && estado.itens[item.en];
    return {
      en: item && item.en,
      pt: item && typeof item.pt === 'string' ? item.pt : '',
      proxima: agenda && typeof agenda.proxima === 'string' ? agenda.proxima : '',
      caixa: agenda ? Number(agenda.caixa) || 0 : 0
    };
  });
}

export function cartaoBaralho() {
  const info = textoDoBaralho(FRASES, estado.itens, diaLocalAgora());
  const comecar = info.en ? h('button', {
    class: 'btn btn-branco',
    type: 'button',
    onclick() {
      const frase = FRASES.find(f => f.en === info.en);
      if (frase) abrirPratica([frase], 'frases');
      else telaFrases();
    }
  }, 'COMEÇAR') : '';
  return h('div', {
    id: 'fala-baralho',
    class: 'card fala-baralho',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'O baralho'),
    h('p', {}, info.texto),
    comecar
  );
}

export function cartaoSombra() {
  const info = textoDaSombraDia(FRASES_SOMBRA, diaLocalAgora());
  const ouvir = info.en ? h('button', {
    class: 'btn btn-branco',
    type: 'button',
    onclick() {
      definirSombraSessao({
        frases: [{ en: info.en, pt: info.pt }],
        i: 0,
        notas: [],
        erros: [],
        feedback: null,
        revelado: false,
        concluido: false,
        fim: null,
        origem: 'sombra'
      });
      pintarSombra();
    }
  }, 'OUVIR') : '';
  return h('div', {
    id: 'fala-sombra',
    class: 'card fala-sombra',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'A sombra'),
    h('p', {}, info.texto),
    ouvir
  );
}

export function cartaoPergunta() {
  const info = textoDaPergunta(perguntaDoDia(diaLocalAgora()));
  const responder = info.en ? h('button', {
    class: 'btn btn-branco',
    type: 'button',
    onclick: () => telaPerguntaDia()
  }, 'RESPONDER') : '';
  return h('div', {
    id: 'fala-pergunta',
    class: 'card fala-pergunta',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'A pergunta'),
    h('p', {}, info.texto),
    responder
  );
}

export function cartaoEscuta() {
  const info = textoDaEscuta(CLIPS, diaLocalAgora());
  const ouvir = info.id ? h('button', {
    class: 'btn btn-branco',
    type: 'button',
    onclick: () => abrirOuvido([info.id])
  }, 'OUVIR') : '';
  return h('div', {
    id: 'fala-escuta',
    class: 'card fala-escuta',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'A escuta'),
    h('p', {}, info.texto),
    ouvir
  );
}

export function cartaoSom() {
  const info = textoDoSom(SONS, diaLocalAgora());
  const treinar = info.id ? h('button', {
    class: 'btn btn-branco',
    type: 'button',
    onclick: () => abrirPronuncia(info.id)
  }, 'TREINAR') : '';
  return h('div', {
    id: 'fala-som',
    class: 'card fala-som',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'O som'),
    h('p', {}, info.texto),
    treinar
  );
}

export function cartaoVerbo() {
  const info = textoDoVerbo(VERBOS, SUJEITOS, diaLocalAgora());
  const conjugar = info.en ? h('button', {
    class: 'btn btn-branco',
    type: 'button',
    onclick: () => iniciarVerbos()
  }, 'CONJUGAR') : '';
  return h('div', {
    id: 'fala-verbo',
    class: 'card fala-verbo',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'O verbo'),
    h('p', {}, info.texto),
    conjugar
  );
}

export function cartaoNumero() {
  const info = textoDoNumero(NUMEROS, diaLocalAgora());
  const escolher = info.id ? h('button', {
    class: 'btn btn-branco',
    type: 'button',
    onclick: () => abrirNumero(info.id)
  }, 'ESCOLHER') : '';
  return h('div', {
    id: 'fala-numero',
    class: 'card fala-numero',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'O número'),
    h('p', {}, info.texto),
    escolher
  );
}

export function cartaoReducao() {
  const info = textoDaReducao(REDUCOES, diaLocalAgora());
  const expandir = info.id ? h('button', {
    class: 'btn btn-branco',
    type: 'button',
    onclick: () => abrirReducao(info.id)
  }, 'EXPANDIR') : '';
  return h('div', {
    id: 'fala-reducao',
    class: 'card fala-reducao',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'A redução'),
    h('p', {}, info.texto),
    expandir
  );
}

export function cartaoExpressao() {
  const info = textoDaExpressao(FRASAIS, diaLocalAgora());
  const dizer = info.id ? h('button', {
    class: 'btn btn-branco',
    type: 'button',
    onclick: () => abrirFrasal(info.id)
  }, 'DIZER') : '';
  return h('div', {
    id: 'fala-expressao',
    class: 'card fala-expressao',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'A expressão'),
    h('p', {}, info.texto),
    dizer
  );
}

export function cartaoIdioma() {
  const info = textoDoIdioma(IDIOMAS, diaLocalAgora());
  const dizer = info.id ? h('button', {
    class: 'btn btn-branco',
    type: 'button',
    'aria-label': `Dizer ${info.titulo}`,
    onclick: () => abrirIdioma(info.id)
  }, 'DIZER') : '';
  return h('div', {
    id: 'fala-idioma',
    class: 'card fala-idioma',
    role: 'region',
    'aria-label': info.texto
  },
    h('div', { class: 'nivel-titulo' }, 'O idiom'),
    h('p', {}, info.texto),
    dizer
  );
}
