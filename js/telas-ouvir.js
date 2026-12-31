// Pronúncia e a escuta de uma cena.

import { registrarPronuncia, registrarOuvido } from './game.js';
import { sons, falar, falarSequencia, temTts } from './audio.js';
import { SONS, CLIPS, somPorId, clipPorId, montarItem, corrigirClip, TAXA_NORMAL, TAXA_DEVAGAR } from './pronuncia.js';
import { h, embaralhar } from './util.js';
import { app, timerDeTela, limparTela, registrarRota, voltarTela, focarTela, calar, definirTelaAtiva } from './nucleo.js';
import { pintarFim, ligarTeclasDaFala } from './fala-comum.js';
import { telaPainel } from './telas-painel.js';
import { telaConversa } from './telas-conversa.js';
import { topoVoltar } from './telas-atalhos.js';

export let pronunciaSessao = null;
export let ouvidoSessao = null;

export function telaPronuncia() {
  calar();
  limparTela();
  window.scrollTo(0, 0);
  definirTelaAtiva('pronuncia');
  registrarRota('pronuncia');
  pronunciaSessao = null;
  app.innerHTML = '';
  app.append(
    topoVoltar('👅 Pronúncia', () => voltarTela(telaConversa)),
    h('p', { class: 'ia-aviso' }, temTts
      ? 'A voz é a do aparelho. Ouça e toque no que você ouviu. Devagar repete mais lento.'
      : 'Este aparelho não tem voz. A frase aparece escrita para você comparar.'),
    ...SONS.map(s => h('button', { class: 'card revisao', type: 'button', onclick: () => abrirPronuncia(s.id) },
      h('span', { class: 'revisao-emoji' }, s.emoji),
      h('div', { class: 'revisao-textos' },
        h('div', { class: 'revisao-titulo' }, s.titulo),
        h('div', { class: 'revisao-sub' }, s.dica)
      ),
      h('span', { class: 'revisao-seta' }, '›')
    )),
    h('button', { class: 'btn btn-branco', type: 'button', onclick: telaPainel }, 'VER O PAINEL DA FALA')
  );
  focarTela();
}

export function abrirPronuncia(id) {
  const som = somPorId(id);
  if (!som) return telaPronuncia();
  const fila = embaralhar(som.pares).map(par => montarItem(par, Math.random() < 0.5 ? 'b' : 'a'));
  pronunciaSessao = {
    som,
    fila,
    i: 0,
    acertos: 0,
    notas: [],
    erros: [],
    feedback: null,
    concluido: false,
    fim: null
  };
  pintarPronuncia();
}

export function pintarPronuncia() {
  if (!pronunciaSessao) return telaPronuncia();
  if (pronunciaSessao.concluido) return pintarFim(pronunciaSessao.fim);
  calar();
  limparTela();
  window.scrollTo(0, 0);
  definirTelaAtiva('pronuncia');
  registrarRota('pronuncia');
  const item = pronunciaSessao.fila[pronunciaSessao.i];
  const ouvir = taxa => falar(item.fala, taxa);
  app.innerHTML = '';
  const miolo = [
    topoVoltar(pronunciaSessao.som.emoji + ' ' + pronunciaSessao.som.titulo, () => telaPronuncia()),
    h('div', { class: 'revisao-sub' }, `Par ${pronunciaSessao.i + 1} de ${pronunciaSessao.fila.length}`),
    h('p', { class: 'ia-aviso' }, pronunciaSessao.som.dica)
  ];
  if (!temTts) {
    miolo.push(h('p', { class: 'sombra-frase', lang: 'en' }, item.fala));
    miolo.push(h('p', { class: 'ia-aviso' }, 'Sem voz neste aparelho. Leia e escolha.'));
  } else {
    miolo.push(h('div', { class: 'fila-botoes' },
      h('button', { class: 'btn btn-branco', type: 'button', onclick: () => ouvir(TAXA_NORMAL) }, 'OUVIR'),
      h('button', { class: 'btn btn-branco', type: 'button', onclick: () => ouvir(TAXA_DEVAGAR) }, 'DEVAGAR')
    ));
  }
  if (pronunciaSessao.feedback) {
    miolo.push(h('div', { class: 'card' },
      h('div', { class: 'nivel-titulo' }, pronunciaSessao.feedback.ok ? 'Isso.' : 'Era o outro.'),
      h('p', {}, item.dica),
      h('p', { lang: 'en' }, 'Você ouviu: ', h('strong', {}, item.fala))
    ));
    miolo.push(h('button', {
      class: 'btn btn-verde',
      type: 'button',
      onclick() {
        if (pronunciaSessao.i + 1 >= pronunciaSessao.fila.length) concluirPronuncia();
        else {
          pronunciaSessao.i++;
          pronunciaSessao.feedback = null;
          pintarPronuncia();
        }
      }
    }, pronunciaSessao.i + 1 >= pronunciaSessao.fila.length ? 'CONCLUIR' : 'PRÓXIMO'));
  } else {
    const escolher = lado => {
      if (pronunciaSessao.feedback) return;
      const ok = lado === item.certo;
      pronunciaSessao.notas.push(ok ? 100 : 0);
      if (ok) {
        pronunciaSessao.acertos++;
        sons.acerto();
      } else {
        sons.erro();
        const rotulo = item.certo === 'b' ? item.rotuloB : item.rotuloA;
        pronunciaSessao.erros.push({ en: item.fala, pt: rotulo });
      }
      pronunciaSessao.feedback = { ok };
      pintarPronuncia();
    };
    miolo.push(h('p', { class: 'ia-aviso' }, 'Qual você ouviu?'));
    miolo.push(h('div', { class: 'opcoes' },
      h('button', { class: 'opcao', type: 'button', lang: 'en', onclick: () => escolher('a') }, item.rotuloA),
      h('button', { class: 'opcao', type: 'button', lang: 'en', onclick: () => escolher('b') }, item.rotuloB)
    ));
    if (temTts) timerDeTela(() => ouvir(TAXA_NORMAL), 280);
  }
  app.append(h('div', {}, miolo));
  ligarTeclasDaFala();
  focarTela();
}

function concluirPronuncia() {
  if (!pronunciaSessao || pronunciaSessao.concluido) return pintarFim(pronunciaSessao?.fim);
  const total = pronunciaSessao.fila.length;
  const nota = total ? Math.round(pronunciaSessao.notas.reduce((s, n) => s + n, 0) / total) : 0;
  const xp = 8 + pronunciaSessao.acertos * 6;
  const evento = registrarPronuncia({
    xp,
    acertos: pronunciaSessao.acertos,
    respostas: total,
    nota,
    errosFala: pronunciaSessao.erros,
    perfeita: false,
    comboMax: 0
  });
  pronunciaSessao.concluido = true;
  pronunciaSessao.fim = {
    titulo: 'Pronúncia concluída!',
    sub: pronunciaSessao.som.titulo,
    nota,
    xp: xp + (evento.bonusMissoes ?? 0),
    evento,
    destino: telaPronuncia,
    painel: true
  };
  pintarFim(pronunciaSessao.fim);
}

export function telaOuvido() {
  calar();
  limparTela();
  window.scrollTo(0, 0);
  definirTelaAtiva('ouvido');
  registrarRota('ouvido');
  ouvidoSessao = null;
  app.innerHTML = '';
  app.append(
    topoVoltar('👂 Ouvir', () => voltarTela(telaConversa)),
    h('p', { class: 'ia-aviso' }, temTts
      ? 'A voz é a do aparelho, na velocidade natural. Devagar deixa mais lento. Sem arquivo de áudio.'
      : 'Sem voz neste aparelho. O texto em inglês aparece para você ler e responder.'),
    h('button', { class: 'btn btn-verde', type: 'button', onclick: () => abrirOuvido() }, 'TREINAR 4 CENAS'),
    h('div', { class: 'rotulo', role: 'heading', 'aria-level': '2' }, 'CENAS'),
    ...CLIPS.map(c => h('button', { class: 'card revisao', type: 'button', onclick: () => abrirOuvido([c.id]) },
      h('span', { class: 'revisao-emoji' }, c.emoji),
      h('div', { class: 'revisao-textos' },
        h('div', { class: 'revisao-titulo' }, c.titulo),
        h('div', { class: 'revisao-sub' }, c.pergunta)
      ),
      h('span', { class: 'revisao-seta' }, '›')
    ))
  );
  focarTela();
}

export function abrirOuvido(ids) {
  const escolhidos = (ids ?? []).map(clipPorId).filter(Boolean);
  const resto = embaralhar(CLIPS.filter(c => !escolhidos.includes(c)));
  const fila = [...escolhidos, ...resto].slice(0, 4);
  if (!fila.length) return telaOuvido();
  ouvidoSessao = {
    fila,
    i: 0,
    acertos: 0,
    notas: [],
    erros: [],
    ouviu: !temTts,
    feedback: null,
    concluido: false,
    fim: null
  };
  pintarOuvido();
}

export function pintarOuvido() {
  if (!ouvidoSessao) return telaOuvido();
  if (ouvidoSessao.concluido) return pintarFim(ouvidoSessao.fim);
  calar();
  limparTela();
  window.scrollTo(0, 0);
  definirTelaAtiva('ouvido');
  registrarRota('ouvido');
  const clip = ouvidoSessao.fila[ouvidoSessao.i];
  const ouvir = taxa => falarSequencia(clip.linhas, taxa);
  app.innerHTML = '';
  const miolo = [
    topoVoltar(clip.emoji + ' ' + clip.titulo, () => telaOuvido()),
    h('div', { class: 'revisao-sub' }, `Cena ${ouvidoSessao.i + 1} de ${ouvidoSessao.fila.length}`)
  ];
  const controles = temTts
    ? h('div', { class: 'fila-botoes' },
      h('button', { class: 'btn btn-branco', type: 'button', onclick: () => ouvir(TAXA_NORMAL) }, 'NORMAL'),
      h('button', { class: 'btn btn-branco', type: 'button', onclick: () => ouvir(TAXA_DEVAGAR) }, 'DEVAGAR')
    )
    : '';
  if (!ouvidoSessao.ouviu && !ouvidoSessao.feedback) {
    miolo.push(h('p', { class: 'ia-aviso' }, 'A voz é a do aparelho. Normal é a velocidade natural. Devagar fica mais lento. A pergunta só aparece depois.'));
    miolo.push(controles);
    miolo.push(h('button', {
      class: 'btn btn-verde',
      type: 'button',
      onclick() {
        ouvidoSessao.ouviu = true;
        pintarOuvido();
      }
    }, 'JÁ OUVI'));
    timerDeTela(() => ouvir(TAXA_NORMAL), 280);
  } else if (!ouvidoSessao.feedback) {
    if (!temTts) {
      miolo.push(h('div', { class: 'fala fala-npc' },
        clip.linhas.map(linha => h('div', { class: 'fala-en', lang: 'en' }, linha))
      ));
      miolo.push(h('p', { class: 'ia-aviso' }, 'Sem voz neste aparelho. Leia e responda.'));
    } else {
      miolo.push(controles);
    }
    miolo.push(h('p', { class: 'sombra-frase' }, clip.pergunta));
    miolo.push(h('div', { class: 'opcoes' }, clip.opcoes.map((texto, indice) => h('button', {
      class: 'opcao',
      type: 'button',
      onclick() {
        if (ouvidoSessao.feedback) return;
        const ok = corrigirClip(clip, indice);
        ouvidoSessao.notas.push(ok ? 100 : 0);
        if (ok) {
          ouvidoSessao.acertos++;
          sons.acerto();
        } else {
          sons.erro();
          ouvidoSessao.erros.push({ en: clip.linhas.join(' '), pt: clip.opcoes[clip.certa] });
        }
        ouvidoSessao.feedback = { ok };
        pintarOuvido();
      }
    }, texto))));
  } else {
    miolo.push(h('div', { class: 'card' },
      h('div', { class: 'nivel-titulo' }, ouvidoSessao.feedback.ok ? 'Isso.' : 'Quase. Olha o que foi dito.'),
      h('p', {}, clip.pt),
      ...clip.linhas.map(linha => h('p', { lang: 'en' }, linha))
    ));
    if (temTts) miolo.push(controles);
    miolo.push(h('button', {
      class: 'btn btn-verde',
      type: 'button',
      onclick() {
        if (ouvidoSessao.i + 1 >= ouvidoSessao.fila.length) concluirOuvido();
        else {
          ouvidoSessao.i++;
          ouvidoSessao.ouviu = !temTts;
          ouvidoSessao.feedback = null;
          pintarOuvido();
        }
      }
    }, ouvidoSessao.i + 1 >= ouvidoSessao.fila.length ? 'CONCLUIR' : 'PRÓXIMA'));
  }
  app.append(h('div', {}, miolo));
  ligarTeclasDaFala();
  focarTela();
}

function concluirOuvido() {
  if (!ouvidoSessao || ouvidoSessao.concluido) return pintarFim(ouvidoSessao?.fim);
  const total = ouvidoSessao.fila.length;
  const nota = total ? Math.round(ouvidoSessao.notas.reduce((s, n) => s + n, 0) / total) : 0;
  const xp = 8 + ouvidoSessao.acertos * 6;
  const evento = registrarOuvido({
    xp,
    acertos: ouvidoSessao.acertos,
    respostas: total,
    nota,
    errosFala: ouvidoSessao.erros,
    perfeita: false,
    comboMax: 0
  });
  ouvidoSessao.concluido = true;
  ouvidoSessao.fim = {
    titulo: 'Escuta concluída!',
    sub: 'O que você entendeu das cenas',
    nota,
    xp: xp + (evento.bonusMissoes ?? 0),
    evento,
    destino: telaOuvido,
    painel: true
  };
  pintarFim(ouvidoSessao.fim);
}
