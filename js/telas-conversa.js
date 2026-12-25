// Conversa, diálogos guiados e o parceiro de IA.

import { estado, streakAtual, nivelInfo, registrarDialogo } from './game.js';
import { sons, falar } from './audio.js';
import { CENARIOS, cenarioPorId, rodadasDo, avaliarResposta, avaliarEscolha, noDaCena, lerIa, salvarIa, apagarIa, iaPronta, lerPapo, salvarPapo, apagarPapo, conversaDoPapo, pedirParceiro, mensagemDeErroIa } from './conversa.js';
import { noAppAndroid } from './android.js';
import { h } from './util.js';
import { app, telaAtiva, timerDeTela, limparTela, registrarRota, voltarTela, diaLocalAgora, focarTela, calar, definirTelaAtiva } from './nucleo.js';
import { chipSync, topoVoltar, campoResposta, cartaoTutor, pintarFim, descartarVoz } from './fala-comum.js';
import { telaPronuncia, telaOuvido } from './telas-ouvir.js';
import { abrirSombra, telaFrases, abrirFala } from './telas-frases.js';
import { telaPainel } from './telas-painel.js';
import { telaPerfil } from './telas-perfil.js';
import { pintarListaHub, blocoFluencia } from './hub-treinos.js';
import { botaoPerfil } from './telas-inicio.js';

export let dialogo = null;

export function botaoConversa() {
  const feitas = CENARIOS.filter(c => (estado.conversas?.[c.id]?.vezes ?? 0) > 0).length;
  const nivel = estado.nivelFala ? ` Nível de fala ${estado.nivelFala}.` : '';
  const sub = feitas
    ? `${feitas} de ${CENARIOS.length} diálogos feitos.${nivel}`
    : (estado.nivelFala
      ? `Nível de fala ${estado.nivelFala}. Cenas, perguntas e o resumo da semana.`
      : 'Cenas com caminhos, pronúncia, escuta e um painel da sua fala.');
  return h('button', { class: 'card revisao conversa-atalho', type: 'button', onclick: telaConversa },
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
  return h('button', { class: 'card revisao pronuncia-atalho', type: 'button', onclick: telaPronuncia },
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
      else if (telaAtiva === 'parceiro') telaParceiro();
    })
  );
}

export function telaConversa() {
  calar();
  limparTela();
  descartarVoz();
  window.scrollTo(0, 0);
  definirTelaAtiva('conversa');
  registrarRota('conversa');
  const recorde = estado.stats.recordeSombra ?? 0;
  app.innerHTML = '';
  app.append(
    h('div', { class: 'topo topo-hub topo-vivo' },
      h('button', { class: 'logo logo-vivo', type: 'button', role: 'heading', 'aria-level': '1', onclick: () => voltarTela() }, 'GringoLingo'),
      h('div', { class: 'espaco' }),
      h('span', { class: 'xp-pill' }, estado.xp + ' XP'),
      streakAtual() > 0 ? h('span', { class: 'streak-pill' }, '🔥 ' + streakAtual()) : '',
      chipSync(),
      botaoPerfil()
    ),
    ...blocoFluencia(),
    h('div', { class: 'rotulo', role: 'heading', 'aria-level': '2' }, 'DIÁLOGOS'),
    ...CENARIOS.map(c => {
      const prog = estado.conversas?.[c.id];
      const sub = prog?.vezes
        ? `${prog.vezes} vez${prog.vezes > 1 ? 'es' : ''} · melhor ${prog.melhor}`
        : (c.ramo ? `Dois caminhos. ${c.onde}` : c.onde);
      return h('button', { class: 'card revisao', type: 'button', onclick: () => abrirDialogo(c.id) },
        h('span', { class: 'revisao-emoji' }, c.emoji),
        h('div', { class: 'revisao-textos' },
          h('div', { class: 'revisao-titulo' }, c.titulo),
          h('div', { class: 'revisao-sub' }, sub)
        ),
        h('span', { class: 'revisao-seta' }, '›')
      );
    }),
    h('div', { class: 'rotulo', role: 'heading', 'aria-level': '2' }, 'TREINO'),
    h('button', { class: 'card revisao', type: 'button', onclick: telaFrases },
      h('span', { class: 'revisao-emoji' }, '💬'),
      h('div', { class: 'revisao-textos' },
        h('div', { class: 'revisao-titulo' }, 'Frases de sobrevivência'),
        h('div', { class: 'revisao-sub' }, 'Repetir, ganhar tempo, concordar e interromper. Praticou, entra na revisão.')
      ),
      h('span', { class: 'revisao-seta' }, '›')
    ),
    h('button', { class: 'card revisao', type: 'button', onclick: () => abrirSombra() },
      h('span', { class: 'revisao-emoji' }, '🗣️'),
      h('div', { class: 'revisao-textos' },
        h('div', { class: 'revisao-titulo' }, 'Sombra'),
        h('div', { class: 'revisao-sub' }, recorde ? `Ouça, repita e veja a nota. Recorde: ${recorde}.` : 'Ouça, repita e veja quais palavras faltaram.')
      ),
      h('span', { class: 'revisao-seta' }, '›')
    ),
    noAppAndroid ? '' : h('button', { class: 'card revisao', type: 'button', onclick: telaParceiro },
      h('span', { class: 'revisao-emoji' }, '🤖'),
      h('div', { class: 'revisao-textos' },
        h('div', { class: 'revisao-titulo' }, 'Parceiro'),
        h('div', { class: 'revisao-sub' }, iaPronta()
          ? 'Conversa livre no seu nível. A chave está só neste aparelho.'
          : 'Desligado. Sem chave, nenhuma conversa sai do aparelho.')
      ),
      h('span', { class: 'revisao-seta' }, '›')
    ),
    h('button', { class: 'card revisao', type: 'button', onclick: telaPronuncia },
      h('span', { class: 'revisao-emoji' }, '👅'),
      h('div', { class: 'revisao-textos' },
        h('div', { class: 'revisao-titulo' }, 'Pronúncia'),
        h('div', { class: 'revisao-sub' }, 'TH, -ed, vogal curta e longa, acento da palavra.')
      ),
      h('span', { class: 'revisao-seta' }, '›')
    ),
    h('button', { class: 'card revisao', type: 'button', onclick: telaOuvido },
      h('span', { class: 'revisao-emoji' }, '👂'),
      h('div', { class: 'revisao-textos' },
        h('div', { class: 'revisao-titulo' }, 'Ouvir uma cena'),
        h('div', { class: 'revisao-sub' }, 'A voz do aparelho, normal ou devagar. Depois, o que foi dito.')
      ),
      h('span', { class: 'revisao-seta' }, '›')
    ),
    h('button', { class: 'card revisao', type: 'button', onclick: telaPainel },
      h('span', { class: 'revisao-emoji' }, '📊'),
      h('div', { class: 'revisao-textos' },
        h('div', { class: 'revisao-titulo' }, 'Painel da fala'),
        h('div', { class: 'revisao-sub' }, 'A nota da semana e os erros que mais voltam.')
      ),
      h('span', { class: 'revisao-seta' }, '›')
    )
  );
  pintarListaHub();
  focarTela();
}

function abrirDialogo(id) {
  const cenario = cenarioPorId(id);
  if (!cenario) return telaConversa();
  if (cenario.ramo) {
    dialogo = {
      cenario,
      ramo: true,
      noId: cenario.inicio,
      escolha: null,
      acertos: 0,
      respostas: 0,
      notas: [],
      erros: [],
      feedback: null,
      concluido: false,
      fim: null
    };
    pintarRamo();
    return;
  }
  dialogo = {
    cenario,
    rodadas: rodadasDo(cenario),
    i: 0,
    acertos: 0,
    respostas: 0,
    notas: [],
    erros: [],
    feedback: null,
    concluido: false,
    fim: null
  };
  pintarDialogo();
}

export function pintarDialogo() {
  if (!dialogo) return telaConversa();
  if (dialogo.ramo) return pintarRamo();
  if (dialogo.concluido) return pintarFim(dialogo.fim);
  calar();
  limparTela();
  window.scrollTo(0, 0);
  definirTelaAtiva('dialogo');
  registrarRota('dialogo');
  const rodada = dialogo.rodadas[dialogo.i];
  const npc = rodada.npc[rodada.npc.length - 1];
  const campo = campoResposta('Escreva em inglês...');
  const ouvir = () => falar(npc.en);
  app.innerHTML = '';
  const miolo = [
    topoVoltar(dialogo.cenario.emoji + ' ' + dialogo.cenario.titulo, () => voltarTela()),
    h('div', { class: 'revisao-sub' }, `Rodada ${dialogo.i + 1} de ${dialogo.rodadas.length} · ${dialogo.cenario.onde}`),
    h('div', { class: 'fala fala-npc' },
      h('div', { class: 'fala-en', lang: 'en' }, npc.en),
      h('div', { class: 'fala-pt' }, npc.pt)
    ),
    h('button', { class: 'btn btn-branco', type: 'button', onclick: ouvir }, 'OUVIR DE NOVO')
  ];
  if (dialogo.feedback) {
    miolo.push(cartaoTutor(dialogo.feedback));
    miolo.push(h('button', {
      class: 'btn btn-verde',
      type: 'button',
      onclick() {
        if (dialogo.i + 1 >= dialogo.rodadas.length) concluirDialogo();
        else {
          dialogo.i++;
          dialogo.feedback = null;
          pintarDialogo();
        }
      }
    }, dialogo.i + 1 >= dialogo.rodadas.length ? 'CONCLUIR' : 'CONTINUAR'));
  } else {
    miolo.push(h('p', { class: 'ia-aviso' }, rodada.voce.pt));
    miolo.push(campo.status, campo.mic, campo.entrada);
    const verificar = h('button', { class: 'btn btn-verde', type: 'button', disabled: true }, 'VERIFICAR');
    campo.entrada.addEventListener('input', () => {
      verificar.disabled = !campo.entrada.value.trim();
    });
    const enviar = () => {
      if (!campo.entrada.value.trim() || dialogo.feedback) return;
      const aval = avaliarResposta(rodada.voce, campo.entrada.value);
      dialogo.respostas++;
      dialogo.notas.push(aval.nota);
      if (aval.ok) {
        dialogo.acertos++;
        sons.acerto();
      } else {
        sons.erro();
        dialogo.erros.push({ en: aval.melhor, pt: rodada.voce.pt });
      }
      dialogo.feedback = aval;
      pintarDialogo();
    };
    campo.entrada.addEventListener('keydown', e => {
      if (e.key === 'Enter') enviar();
    });
    verificar.addEventListener('click', enviar);
    miolo.push(verificar);
    timerDeTela(ouvir, 280);
  }
  app.append(h('div', {}, miolo));
  focarTela();
  if (!dialogo.feedback) campo.entrada.focus();
}

function concluirDialogo() {
  if (!dialogo || dialogo.concluido) return pintarFim(dialogo?.fim);
  const total = dialogo.ramo ? dialogo.notas.length : dialogo.rodadas.length;
  const nota = total ? Math.round(dialogo.notas.reduce((s, n) => s + n, 0) / total) : 0;
  const perfeita = dialogo.acertos === total && total > 0;
  const xp = 10 + dialogo.acertos * 8 + (perfeita ? 15 : 0);
  const evento = registrarDialogo({
    id: dialogo.cenario.id,
    ramo: !!dialogo.ramo,
    xp,
    acertos: dialogo.acertos,
    respostas: dialogo.respostas,
    nota,
    perfeita,
    comboMax: 0,
    errosFala: dialogo.erros || []
  });
  dialogo.concluido = true;
  dialogo.fim = {
    titulo: 'Diálogo concluído!',
    sub: dialogo.cenario.titulo,
    nota,
    xp: xp + evento.bonusMissoes,
    evento,
    painel: true
  };
  pintarFim(dialogo.fim);
}

export function pintarRamo() {
  if (!dialogo?.ramo) return dialogo ? pintarDialogo() : telaConversa();
  if (dialogo.concluido) return pintarFim(dialogo.fim);
  calar();
  limparTela();
  window.scrollTo(0, 0);
  definirTelaAtiva('dialogo');
  registrarRota('dialogo');
  const no = noDaCena(dialogo.cenario, dialogo.noId);
  if (!no) return concluirDialogo();
  const npc = no.npc[no.npc.length - 1];
  const opcoes = no.opcoes || [];
  if (!dialogo.escolha && opcoes.length === 1) dialogo.escolha = opcoes[0];
  const turno = dialogo.notas.length + (dialogo.feedback ? 0 : 1);
  const ouvir = () => falar(npc.en);
  app.innerHTML = '';
  const miolo = [
    topoVoltar(dialogo.cenario.emoji + ' ' + dialogo.cenario.titulo, () => voltarTela()),
    h('div', { class: 'revisao-sub' }, `Turno ${turno} · ${dialogo.cenario.onde}`),
    h('div', { class: 'fala fala-npc' },
      h('div', { class: 'fala-en', lang: 'en' }, npc.en),
      h('div', { class: 'fala-pt' }, npc.pt)
    ),
    h('button', { class: 'btn btn-branco', type: 'button', onclick: ouvir }, 'OUVIR DE NOVO')
  ];
  if (dialogo.feedback) {
    const segue = dialogo.feedback.segue;
    const podeSeguir = !!(segue && dialogo.respostas < 8 && noDaCena(dialogo.cenario, segue));
    miolo.push(cartaoTutor(dialogo.feedback));
    miolo.push(h('button', {
      class: 'btn btn-verde',
      type: 'button',
      onclick() {
        if (podeSeguir) {
          dialogo.noId = segue;
          dialogo.escolha = null;
          dialogo.feedback = null;
          pintarRamo();
        } else concluirDialogo();
      }
    }, podeSeguir ? 'CONTINUAR' : 'CONCLUIR'));
  } else if (!dialogo.escolha) {
    miolo.push(h('p', { class: 'ia-aviso' }, no.pt || 'Escolha o que você quer dizer.'));
    miolo.push(h('div', { class: 'opcoes' }, opcoes.map(op => h('button', {
      class: 'opcao',
      type: 'button',
      onclick() {
        dialogo.escolha = op;
        pintarRamo();
      }
    }, op.rotulo))));
    timerDeTela(ouvir, 280);
  } else {
    const opcao = dialogo.escolha;
    const campo = campoResposta('Escreva em inglês...');
    miolo.push(h('p', { class: 'ia-aviso' }, opcao.rotulo));
    miolo.push(campo.status, campo.mic, campo.entrada);
    const verificar = h('button', { class: 'btn btn-verde', type: 'button', disabled: true }, 'VERIFICAR');
    campo.entrada.addEventListener('input', () => {
      verificar.disabled = !campo.entrada.value.trim();
    });
    const enviar = () => {
      if (!campo.entrada.value.trim() || dialogo.feedback) return;
      const aval = avaliarEscolha(opcao, campo.entrada.value);
      dialogo.respostas++;
      dialogo.notas.push(aval.nota);
      if (aval.ok) {
        dialogo.acertos++;
        sons.acerto();
      } else {
        sons.erro();
        dialogo.erros.push({ en: opcao.melhor, pt: opcao.rotulo });
      }
      dialogo.feedback = aval;
      pintarRamo();
    };
    campo.entrada.addEventListener('keydown', e => {
      if (e.key === 'Enter') enviar();
    });
    verificar.addEventListener('click', enviar);
    miolo.push(verificar);
    timerDeTela(ouvir, 280);
    app.append(h('div', {}, miolo));
    focarTela();
    campo.entrada.focus();
    return;
  }
  app.append(h('div', {}, miolo));
  focarTela();
}

export function telaParceiro() {
  if (noAppAndroid) return telaConversa();
  calar();
  limparTela();
  window.scrollTo(0, 0);
  definirTelaAtiva('parceiro');
  registrarRota('parceiro');
  if (!iaPronta()) {
    app.innerHTML = '';
    app.append(
      topoVoltar('🤖 Parceiro', () => voltarTela()),
      h('div', { class: 'card' },
        h('div', { class: 'nivel-titulo' }, 'Desligado'),
        h('p', {}, 'O parceiro só fala se você ligar e colar uma chave. Sem isso, nenhuma frase sua sai do aparelho. Diálogos e sombra continuam offline.')
      ),
      cartaoIa()
    );
    focarTela();
    return;
  }
  const mensagens = lerPapo();
  const lista = h('div', {});
  const desenhar = () => {
    lista.innerHTML = '';
    if (!mensagens.length) {
      lista.append(h('p', { class: 'ia-aviso' }, 'Manda uma frase em inglês. O Louro responde no seu nível e corrige em seguida.'));
    }
    mensagens.forEach(m => {
      lista.append(h('div', { class: 'fala ' + (m.papel === 'voce' ? 'fala-voce' : 'fala-npc') },
        h('div', { class: 'fala-en', lang: 'en' }, m.texto),
        m.correcao ? h('p', {}, m.correcao) : '',
        m.melhor ? h('p', {}, 'Melhor jeito: ', h('strong', { lang: 'en' }, m.melhor)) : ''
      ));
    });
  };
  desenhar();
  const campo = campoResposta('Escreva em inglês...');
  const enviarBtn = h('button', { class: 'btn btn-verde', type: 'button', disabled: true }, 'ENVIAR');
  campo.entrada.addEventListener('input', () => {
    enviarBtn.disabled = !campo.entrada.value.trim() || esperandoPapo();
  });
  const enviar = async () => {
    const texto = campo.entrada.value.trim();
    if (!texto || esperandoPapo()) return;
    const conversa = conversaDoPapo();
    papoEsperando = conversa;
    enviarBtn.disabled = true;
    campo.entrada.value = '';
    mensagens.push({ papel: 'voce', texto, correcao: '', melhor: '' });
    salvarPapo(mensagens);
    campo.status.textContent = 'O Louro está pensando...';
    desenhar();
    const cfg = lerIa();
    const nv = nivelInfo();
    try {
      const resp = await pedirParceiro({
        chave: cfg.chave,
        modelo: cfg.modelo,
        nivel: nv.numero,
        titulo: nv.titulo,
        historico: mensagens.slice(0, -1),
        mensagem: texto
      });
      if (conversa !== conversaDoPapo()) return;
      mensagens.push({
        papel: 'louro',
        texto: resp.fala || '...',
        correcao: resp.correcao,
        melhor: resp.melhor
      });
      salvarPapo(mensagens);
      if (resp.fala) falar(resp.fala);
      campo.status.textContent = 'Toque em Falar ou escreva a resposta.';
    } catch (e) {
      if (conversa !== conversaDoPapo()) return;
      campo.status.textContent = mensagemDeErroIa(e?.status);
    }
    papoEsperando = null;
    enviarBtn.disabled = !campo.entrada.value.trim();
    desenhar();
  };
  campo.entrada.addEventListener('keydown', e => {
    if (e.key === 'Enter') enviar();
  });
  enviarBtn.addEventListener('click', () => { enviar(); });
  app.innerHTML = '';
  app.append(
    topoVoltar('🤖 Parceiro', () => voltarTela()),
    h('p', { class: 'ia-aviso' }, `Nível ${nivelInfo().numero} · ${nivelInfo().titulo}. O que você envia vai para o Gemini, do Google. O histórico fica só neste aparelho.`),
    lista,
    campo.status,
    ...(campo.mic ? [campo.mic] : []),
    campo.entrada,
    h('div', { class: 'fila-botoes' },
      enviarBtn,
      h('button', {
        class: 'btn btn-branco',
        type: 'button',
        onclick() {
          apagarPapo();
          telaParceiro();
        }
      }, 'LIMPAR')
    )
  );
  focarTela();
}

export function cartaoFala() {
  const feito = estado.falaDia === diaLocalAgora();
  return h('button', { class: 'card revisao fala-atalho', type: 'button', onclick: abrirFala },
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

let papoEsperando = null;
const esperandoPapo = () => papoEsperando === conversaDoPapo();
