// Peças leves que a tela inicial e o perfil usam para chegar aos treinos de fala, sem baixar os treinos.

import { estado, statusDaSync, deslizesVencidos } from './game.js';
import { CENARIOS, lerIa, salvarIa, apagarIa } from './conversa.js';
import { h } from './util.js';
import { telaAtiva, semRede, diaLocalAgora, abrirTela } from './nucleo.js';
import { telaPerfil } from './telas-perfil.js';

export function botaoConversa() {
  const feitas = CENARIOS.filter(c => (estado.conversas?.[c.id]?.vezes ?? 0) > 0).length;
  const nivel = estado.nivelFala ? ` Nível de fala ${estado.nivelFala}.` : '';
  const sub = feitas
    ? `${feitas} de ${CENARIOS.length} diálogos feitos.${nivel}`
    : (estado.nivelFala
      ? `Nível de fala ${estado.nivelFala}. Cenas, perguntas e o resumo da semana.`
      : 'Cenas com caminhos, pronúncia, escuta e um painel da sua fala.');
  return h('button', { class: 'card revisao conversa-atalho', type: 'button', onclick: () => abrirTela('telaConversa') },
    h('span', { class: 'revisao-emoji' }, '💬'),
    h('div', { class: 'revisao-textos' },
      h('div', { class: 'revisao-titulo' }, 'Conversar'),
      h('div', { class: 'revisao-sub' }, sub)
    ),
    h('span', { class: 'revisao-seta' }, '🗣️')
  );
}

export function cartaoPronuncia() {
  const feitas = estado.stats.pronuncias ?? 0;
  return h('button', { class: 'card revisao pronuncia-atalho', type: 'button', onclick: () => abrirTela('telaPronuncia') },
    h('span', { class: 'revisao-emoji' }, '👅'),
    h('div', { class: 'revisao-textos' },
      h('div', { class: 'revisao-titulo' }, 'Pronúncia'),
      h('div', { class: 'revisao-sub' }, feitas
        ? `${feitas} treino${feitas > 1 ? 's' : ''}. TH, -ed, vogais e acento.`
        : 'Sons difíceis para quem fala português. Ouça o par e escolha.')
    ),
    h('span', { class: 'revisao-seta' }, '🎯')
  );
}

function formularioIa(aoSalvar) {
  const atual = lerIa();
  const status = h('div', { class: 'ia-aviso', role: 'status' }, atual.ligada
    ? 'Parceiro ligado neste aparelho.'
    : 'Parceiro desligado. Diálogos e sombra não precisam dele.');
  const chave = h('input', {
    type: 'password',
    class: 'entrada',
    autocomplete: 'off',
    spellcheck: 'false',
    placeholder: atual.chave ? 'Chave já salva. Digite outra só para trocar.' : 'Cole a chave do Google AI Studio',
    'aria-label': 'Chave da API, só neste aparelho'
  });
  const modelo = h('input', {
    class: 'entrada',
    value: atual.modelo,
    autocomplete: 'off',
    spellcheck: 'false',
    'aria-label': 'Nome do modelo'
  });
  const salvarCampos = ligada => salvarIa({
    ligada,
    chave: chave.value.trim() ? chave.value : undefined,
    modelo: modelo.value
  });
  return h('div', {},
    h('p', { class: 'ia-aviso' }, 'A chave não entra no backup nem na nuvem. O app segue inteiro sem ela.'),
    chave,
    h('div', { class: 'revisao-sub' }, 'Modelo'),
    modelo,
    status,
    h('div', { class: 'fila-botoes' },
      h('button', {
        class: 'btn ' + (atual.ligada ? 'btn-branco' : 'btn-verde'),
        type: 'button',
        onclick() {
          const salva = salvarCampos(!atual.ligada);
          if (!atual.ligada && !salva.ligada) {
            status.textContent = 'Cole uma chave com pelo menos 20 caracteres para ligar.';
            return;
          }
          aoSalvar();
        }
      }, atual.ligada ? 'DESLIGAR' : 'LIGAR'),
      h('button', {
        class: 'btn btn-branco',
        type: 'button',
        onclick() {
          salvarCampos(atual.ligada);
          status.textContent = 'Salvo neste aparelho.';
          aoSalvar();
        }
      }, 'SALVAR'),
      h('button', {
        class: 'btn btn-branco',
        type: 'button',
        onclick() {
          apagarIa();
          aoSalvar();
        }
      }, 'APAGAR CHAVE')
    )
  );
}

export function cartaoIa() {
  return h('div', { class: 'card' },
    h('div', { class: 'nivel-titulo' }, '🤖 Parceiro de conversa'),
    formularioIa(() => {
      if (telaAtiva === 'perfil') telaPerfil();
      else if (telaAtiva === 'parceiro') abrirTela('telaParceiro');
    })
  );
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

export function cartaoFala() {
  const feito = estado.falaDia === diaLocalAgora();
  return h('button', { class: 'card revisao fala-atalho', type: 'button', onclick: () => abrirTela('abrirFala') },
    h('span', { class: 'revisao-emoji' }, '⏱️'),
    h('div', { class: 'revisao-textos' },
      h('div', { class: 'revisao-titulo' }, feito ? 'Desafio de 5 minutos feito' : 'Desafio de 5 minutos'),
      h('div', { class: 'revisao-sub' }, feito
        ? 'Feito hoje. Repetir soma mais XP.'
        : 'Um diálogo, sombra e frases para se virar. Vale a sequência e XP.')
    ),
    h('span', { class: 'revisao-seta' }, feito ? '✓' : '🗣️')
  );
}

export function cartaoNivel() {
  if (estado.nivelFala) return '';
  return h('button', { class: 'card revisao nivel-atalho', type: 'button', onclick: () => abrirTela('telaNivel') },
    h('span', { class: 'revisao-emoji' }, '🎯'),
    h('div', { class: 'revisao-textos' },
      h('div', { class: 'revisao-titulo' }, 'Teste de nível'),
      h('div', { class: 'revisao-sub' }, 'Oito perguntas. O app passa a sugerir o seu ponto, de A1 a B2.')
    ),
    h('span', { class: 'revisao-seta' }, '›')
  );
}

export function cartaoPerguntaDia() {
  const feito = estado.perguntaDia === diaLocalAgora();
  return h('button', { class: 'card revisao dia-atalho', type: 'button', onclick: () => abrirTela('telaPerguntaDia') },
    h('span', { class: 'revisao-emoji' }, '☀️'),
    h('div', { class: 'revisao-textos' },
      h('div', { class: 'revisao-titulo' }, feito ? 'Pergunta do dia feita' : 'Pergunta do dia'),
      h('div', { class: 'revisao-sub' }, feito
        ? 'Feita hoje. Amanhã vem outra, com uma segunda pergunta.'
        : 'Uma pergunta de trabalho e outra em seguida.')
    ),
    h('span', { class: 'revisao-seta' }, feito ? '✓' : '›')
  );
}

export function cartaoDeslizes() {
  const n = deslizesVencidos().length;
  if (!n) return '';
  return h('button', { class: 'card revisao', type: 'button', onclick: () => abrirTela('telaDeslizes') },
    h('span', { class: 'revisao-emoji' }, '🔁'),
    h('div', { class: 'revisao-textos' },
      h('div', { class: 'revisao-titulo' }, 'Deslizes de fala'),
      h('div', { class: 'revisao-sub' }, `${n} frase${n > 1 ? 's' : ''} para repetir hoje.`)
    ),
    h('span', { class: 'revisao-seta' }, '›')
  );
}
