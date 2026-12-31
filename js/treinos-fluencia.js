// Teste de nível, perguntas, fala rápida, phrasal verbs e fala livre.

import { estado, registrarNivel, registrarPergunta, registrarReducao, registrarVerbo, registrarLivre } from './game.js';
import { sons, falar, temTts } from './audio.js';
import { temFala } from './exercises.js';
import { TAXA_NORMAL, TAXA_DEVAGAR } from './pronuncia.js';
import { ITENS_NIVEL, ROTULO_NIVEL, corrigirIndice, contarAcertos, nivelDoTeste, PERGUNTAS, perguntaPorId, avaliarPergunta, REDUCOES, reducaoPorId, FRASAIS, frasalPorId, avaliarFrasal, TEMAS, temaPorId, avaliarLivre, preferirNivel } from './fluencia.js';
import { h } from './util.js';
import { app, intervaloLivre, timerDeTela, limparTela, registrarRota, voltarTela, focarTela, calar, definirTelaAtiva, definirIntervaloLivre } from './nucleo.js';
import { reconhecerFala, campoResposta, cartaoTutor, pintarFim, cartaoComNivel, filaAdaptada, fecharNota, ligarTeclasDaFala } from './fala-comum.js';
import { telaConversa } from './telas-conversa.js';
import { topoVoltar } from './telas-atalhos.js';

export let nivelSessao = null;
export let perguntaSessao = null;
export let reducaoSessao = null;
export let frasalSessao = null;
export let livreSessao = null;

export function telaNivel() {
  calar();
  limparTela();
  window.scrollTo(0, 0);
  definirTelaAtiva('nivel');
  registrarRota('nivel');
  nivelSessao = null;
  const nivel = estado.nivelFala;
  app.innerHTML = '';
  app.append(
    topoVoltar('🎯 Teste de nível', () => voltarTela(telaConversa)),
    h('p', { class: 'ia-aviso' }, 'Oito perguntas, duas de cada faixa, de A1 a B2. O resultado ordena o treino. Nada fica trancado.'),
    nivel
      ? h('div', { class: 'card' },
        h('div', { class: 'nivel-titulo' }, `Seu nível de fala: ${nivel}`),
        h('p', {}, ROTULO_NIVEL[nivel] || ''),
        h('p', {}, 'Refazer troca o nível neste aparelho. A nuvem fica com o mais alto.')
      )
      : h('div', { class: 'card' },
        h('div', { class: 'nivel-titulo' }, 'Ainda sem nível'),
        h('p', {}, 'O teste leva poucos minutos e não precisa de microfone.')
      ),
    h('button', { class: 'btn btn-verde', type: 'button', onclick: abrirNivel }, nivel ? 'REFAZER O TESTE' : 'COMEÇAR')
  );
  focarTela();
}

function abrirNivel() {
  nivelSessao = { i: 0, respostas: [], feedback: null, concluido: false, fim: null };
  pintarNivel();
}

export function pintarNivel() {
  if (!nivelSessao || nivelSessao.concluido) return telaNivel();
  calar();
  limparTela();
  window.scrollTo(0, 0);
  definirTelaAtiva('nivel');
  registrarRota('nivel');
  const item = ITENS_NIVEL[nivelSessao.i];
  app.innerHTML = '';
  const miolo = [
    topoVoltar('🎯 Teste de nível', () => telaNivel()),
    h('div', { class: 'revisao-sub' }, `Pergunta ${nivelSessao.i + 1} de ${ITENS_NIVEL.length} · ${item.nivel}`),
    h('p', { class: 'sombra-frase' }, item.pergunta)
  ];
  if (nivelSessao.feedback) {
    miolo.push(h('div', { class: 'card' },
      h('div', { class: 'nivel-titulo' }, nivelSessao.feedback.ok ? 'Isso.' : 'A certa era outra.'),
      h('p', { lang: 'en' }, item.opcoes[item.certa])
    ));
    miolo.push(h('button', {
      class: 'btn btn-verde',
      type: 'button',
      onclick() {
        if (nivelSessao.i + 1 >= ITENS_NIVEL.length) concluirNivel();
        else {
          nivelSessao.i++;
          nivelSessao.feedback = null;
          pintarNivel();
        }
      }
    }, nivelSessao.i + 1 >= ITENS_NIVEL.length ? 'VER MEU NÍVEL' : 'PRÓXIMA'));
  } else {
    miolo.push(h('p', { class: 'ia-aviso' }, 'Teclas 1, 2 e 3 escolhem a opção.'));
    miolo.push(h('div', { class: 'opcoes' }, item.opcoes.map((texto, indice) => h('button', {
      class: 'opcao',
      type: 'button',
      lang: 'en',
      onclick() {
        if (nivelSessao.feedback) return;
        const ok = corrigirIndice(item, indice);
        nivelSessao.respostas.push({ nivel: item.nivel, ok });
        if (ok) sons.acerto();
        else sons.erro();
        nivelSessao.feedback = { ok };
        pintarNivel();
      }
    }, texto))));
  }
  app.append(h('div', {}, miolo));
  ligarTeclasDaFala();
  focarTela();
}

function concluirNivel() {
  if (!nivelSessao || nivelSessao.concluido) return pintarFim(nivelSessao?.fim);
  const acertos = contarAcertos(nivelSessao.respostas);
  const nivel = nivelDoTeste(acertos);
  const certos = nivelSessao.respostas.filter(r => r.ok).length;
  const total = nivelSessao.respostas.length;
  const nota = total ? Math.round(certos / total * 100) : 0;
  const primeiro = !estado.nivelFala;
  const xp = primeiro ? 25 : 0;
  const evento = registrarNivel({
    nivel,
    xp,
    acertos: certos,
    respostas: total,
    nota,
    perfeita: false,
    comboMax: 0
  });
  nivelSessao.concluido = true;
  nivelSessao.fim = {
    titulo: `Nível de fala: ${nivel}`,
    sub: ROTULO_NIVEL[nivel] || '',
    nota,
    xp: xp + (evento.bonusMissoes ?? 0),
    evento,
    destino: telaConversa,
    painel: true,
    resumo: true
  };
  pintarFim(nivelSessao.fim);
}

export function telaPerguntas() {
  calar();
  limparTela();
  window.scrollTo(0, 0);
  definirTelaAtiva('pergunta');
  registrarRota('pergunta');
  perguntaSessao = null;
  const lista = preferirNivel(PERGUNTAS, estado.nivelFala);
  app.innerHTML = '';
  app.append(
    topoVoltar('❓ Você pergunta', () => voltarTela(telaConversa)),
    h('p', { class: 'ia-aviso' }, 'Desta vez a outra pessoa espera. A sua fala precisa ser uma pergunta. O melhor jeito só aparece depois da tentativa.'),
    ...lista.map(c => cartaoComNivel(c, c.onde, () => abrirPergunta(c.id)))
  );
  focarTela();
}

function abrirPergunta(id) {
  const cena = perguntaPorId(id);
  if (!cena) return telaPerguntas();
  perguntaSessao = {
    cena,
    i: 0,
    acertos: 0,
    notas: [],
    erros: [],
    feedback: null,
    concluido: false,
    fim: null
  };
  pintarPergunta();
}

export function pintarPergunta() {
  if (!perguntaSessao || perguntaSessao.concluido) return telaPerguntas();
  calar();
  limparTela();
  window.scrollTo(0, 0);
  definirTelaAtiva('pergunta');
  registrarRota('pergunta');
  const cena = perguntaSessao.cena;
  const rodada = cena.rodadas[perguntaSessao.i];
  const campo = campoResposta('Escreva a sua pergunta...');
  const ouvir = () => falar(rodada.npc.en);
  app.innerHTML = '';
  const miolo = [
    topoVoltar(cena.emoji + ' ' + cena.titulo, () => telaPerguntas()),
    h('div', { class: 'revisao-sub' }, `Pergunta ${perguntaSessao.i + 1} de ${cena.rodadas.length} · ${cena.nivel}`),
    h('div', { class: 'fala fala-npc' },
      h('div', { class: 'fala-en', lang: 'en' }, rodada.npc.en),
      h('div', { class: 'fala-pt' }, rodada.npc.pt)
    )
  ];
  if (perguntaSessao.feedback) {
    miolo.push(cartaoTutor(perguntaSessao.feedback));
    miolo.push(h('button', {
      class: 'btn btn-verde',
      type: 'button',
      onclick() {
        if (perguntaSessao.i + 1 >= cena.rodadas.length) concluirPergunta();
        else {
          perguntaSessao.i++;
          perguntaSessao.feedback = null;
          pintarPergunta();
        }
      }
    }, perguntaSessao.i + 1 >= cena.rodadas.length ? 'CONCLUIR' : 'CONTINUAR'));
  } else {
    miolo.push(h('p', { class: 'sombra-frase' }, rodada.missao));
    miolo.push(campo.status, campo.mic, campo.entrada);
    const verificar = h('button', { class: 'btn btn-verde', type: 'button', disabled: true }, 'VERIFICAR');
    campo.entrada.addEventListener('input', () => {
      verificar.disabled = !campo.entrada.value.trim();
    });
    const enviar = () => {
      if (!campo.entrada.value.trim() || perguntaSessao.feedback) return;
      const aval = avaliarPergunta(rodada, campo.entrada.value);
      perguntaSessao.notas.push(aval.nota);
      if (aval.ok) {
        perguntaSessao.acertos++;
        sons.acerto();
      } else {
        sons.erro();
        perguntaSessao.erros.push({ en: aval.melhor, pt: rodada.missao });
      }
      perguntaSessao.feedback = aval;
      pintarPergunta();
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
  if (!perguntaSessao.feedback) campo.entrada.focus();
}

function concluirPergunta() {
  if (!perguntaSessao || perguntaSessao.concluido) return pintarFim(perguntaSessao?.fim);
  const total = perguntaSessao.cena.rodadas.length;
  const nota = fecharNota(perguntaSessao.notas);
  const xp = 10 + perguntaSessao.acertos * 8;
  const evento = registrarPergunta({
    xp,
    acertos: perguntaSessao.acertos,
    respostas: total,
    nota,
    errosFala: perguntaSessao.erros,
    perfeita: false,
    comboMax: 0
  });
  perguntaSessao.concluido = true;
  perguntaSessao.fim = {
    titulo: 'Você perguntou!',
    sub: perguntaSessao.cena.titulo,
    nota,
    xp: xp + (evento.bonusMissoes ?? 0),
    evento,
    destino: telaPerguntas,
    painel: true,
    resumo: true
  };
  pintarFim(perguntaSessao.fim);
}

export function telaReducoes() {
  calar();
  limparTela();
  window.scrollTo(0, 0);
  definirTelaAtiva('reducao');
  registrarRota('reducao');
  reducaoSessao = null;
  const lista = preferirNivel(REDUCOES, estado.nivelFala);
  app.innerHTML = '';
  app.append(
    topoVoltar('⏩ Fala rápida', () => voltarTela(telaConversa)),
    h('p', { class: 'ia-aviso' }, temTts
      ? 'A voz é a do aparelho. Normal e devagar falam a frase curta. A frase cheia só aparece depois da resposta. Sem arquivo de áudio.'
      : 'Sem voz neste aparelho. A frase curta aparece escrita para você ler e escolher.'),
    h('button', { class: 'btn btn-verde', type: 'button', onclick: () => abrirReducao() }, 'TREINAR 4'),
    ...lista.map(item => cartaoComNivel(item, item.pt, () => abrirReducao(item.id)))
  );
  focarTela();
}

export function abrirReducao(id) {
  const fila = filaAdaptada(REDUCOES, id, reducaoPorId);
  if (!fila.length) return telaReducoes();
  reducaoSessao = {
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
  pintarReducao();
}

export function pintarReducao() {
  if (!reducaoSessao || reducaoSessao.concluido) return telaReducoes();
  calar();
  limparTela();
  window.scrollTo(0, 0);
  definirTelaAtiva('reducao');
  registrarRota('reducao');
  const item = reducaoSessao.fila[reducaoSessao.i];
  const ouvir = taxa => falar(item.fala, taxa);
  const controles = temTts
    ? h('div', { class: 'fila-botoes' },
      h('button', { class: 'btn btn-branco', type: 'button', onclick: () => ouvir(TAXA_NORMAL) }, 'NORMAL'),
      h('button', { class: 'btn btn-branco', type: 'button', onclick: () => ouvir(TAXA_DEVAGAR) }, 'DEVAGAR')
    )
    : '';
  app.innerHTML = '';
  const miolo = [
    topoVoltar(item.emoji + ' ' + item.titulo, () => telaReducoes()),
    h('div', { class: 'revisao-sub' }, `Fala ${reducaoSessao.i + 1} de ${reducaoSessao.fila.length} · ${item.nivel}`)
  ];
  if (!reducaoSessao.ouviu && !reducaoSessao.feedback) {
    miolo.push(h('p', { class: 'ia-aviso' }, 'A voz é a do aparelho. Normal é a velocidade natural. Devagar fica mais lento. A frase escrita só aparece depois.'));
    miolo.push(controles);
    miolo.push(h('button', {
      class: 'btn btn-verde',
      type: 'button',
      onclick() {
        reducaoSessao.ouviu = true;
        pintarReducao();
      }
    }, 'JÁ OUVI'));
    timerDeTela(() => ouvir(TAXA_NORMAL), 280);
  } else if (!reducaoSessao.feedback) {
    if (!temTts) {
      miolo.push(h('p', { class: 'sombra-frase', lang: 'en' }, item.fala));
      miolo.push(h('p', { class: 'ia-aviso' }, 'Sem voz neste aparelho. Leia e escolha.'));
    } else {
      miolo.push(controles);
    }
    miolo.push(h('p', { class: 'sombra-frase' }, item.pergunta));
    miolo.push(h('div', { class: 'opcoes' }, item.opcoes.map((texto, indice) => h('button', {
      class: 'opcao',
      type: 'button',
      lang: 'en',
      onclick() {
        if (reducaoSessao.feedback) return;
        const ok = corrigirIndice(item, indice);
        reducaoSessao.notas.push(ok ? 100 : 0);
        if (ok) {
          reducaoSessao.acertos++;
          sons.acerto();
        } else {
          sons.erro();
          reducaoSessao.erros.push({ en: item.fala, pt: item.opcoes[item.certa] });
        }
        reducaoSessao.feedback = { ok };
        pintarReducao();
      }
    }, texto))));
  } else {
    miolo.push(h('div', { class: 'card' },
      h('div', { class: 'nivel-titulo' }, reducaoSessao.feedback.ok ? 'Isso.' : 'Olha a frase cheia.'),
      h('p', {}, item.dica),
      h('p', {}, item.pt),
      h('p', { lang: 'en' }, 'Você ouviu: ', h('strong', {}, item.fala)),
      h('p', { lang: 'en' }, 'Frase cheia: ', h('strong', {}, item.opcoes[item.certa]))
    ));
    if (temTts) miolo.push(controles);
    miolo.push(h('button', {
      class: 'btn btn-verde',
      type: 'button',
      onclick() {
        if (reducaoSessao.i + 1 >= reducaoSessao.fila.length) concluirReducao();
        else {
          reducaoSessao.i++;
          reducaoSessao.ouviu = !temTts;
          reducaoSessao.feedback = null;
          pintarReducao();
        }
      }
    }, reducaoSessao.i + 1 >= reducaoSessao.fila.length ? 'CONCLUIR' : 'PRÓXIMA'));
  }
  app.append(h('div', {}, miolo));
  ligarTeclasDaFala();
  focarTela();
}

function concluirReducao() {
  if (!reducaoSessao || reducaoSessao.concluido) return pintarFim(reducaoSessao?.fim);
  const total = reducaoSessao.fila.length;
  const nota = fecharNota(reducaoSessao.notas);
  const xp = 8 + reducaoSessao.acertos * 6;
  const evento = registrarReducao({
    xp,
    acertos: reducaoSessao.acertos,
    respostas: total,
    nota,
    errosFala: reducaoSessao.erros,
    perfeita: false,
    comboMax: 0
  });
  reducaoSessao.concluido = true;
  reducaoSessao.fim = {
    titulo: 'Fala rápida concluída!',
    sub: 'O que a frase curta queria dizer',
    nota,
    xp: xp + (evento.bonusMissoes ?? 0),
    evento,
    destino: telaReducoes,
    painel: true,
    resumo: true
  };
  pintarFim(reducaoSessao.fim);
}

export function telaFrasais() {
  calar();
  limparTela();
  window.scrollTo(0, 0);
  definirTelaAtiva('verbo');
  registrarRota('verbo');
  frasalSessao = null;
  const lista = preferirNivel(FRASAIS, estado.nivelFala);
  app.innerHTML = '';
  app.append(
    topoVoltar('🧩 Phrasal verbs', () => voltarTela(telaConversa)),
    h('p', { class: 'ia-aviso' }, 'Diga a frase em inglês. O jeito melhor só aparece depois da tentativa. Este treino não entra na Revisão Turbo.'),
    h('button', { class: 'btn btn-verde', type: 'button', onclick: () => abrirFrasal() }, 'TREINAR 4'),
    ...lista.map(item => cartaoComNivel(item, item.pt, () => abrirFrasal(item.id)))
  );
  focarTela();
}

export function abrirFrasal(id) {
  const fila = filaAdaptada(FRASAIS, id, frasalPorId);
  if (!fila.length) return telaFrasais();
  frasalSessao = {
    fila,
    i: 0,
    acertos: 0,
    notas: [],
    erros: [],
    feedback: null,
    concluido: false,
    fim: null
  };
  pintarFrasal();
}

export function pintarFrasal() {
  if (!frasalSessao || frasalSessao.concluido) return telaFrasais();
  calar();
  limparTela();
  window.scrollTo(0, 0);
  definirTelaAtiva('verbo');
  registrarRota('verbo');
  const item = frasalSessao.fila[frasalSessao.i];
  const campo = campoResposta('Escreva em inglês...');
  app.innerHTML = '';
  const miolo = [
    topoVoltar('🧩 ' + item.titulo, () => telaFrasais()),
    h('div', { class: 'revisao-sub' }, `Frase ${frasalSessao.i + 1} de ${frasalSessao.fila.length} · ${item.nivel}`),
    h('p', { class: 'sombra-frase' }, item.pt),
    h('p', { class: 'ia-aviso' }, item.uso)
  ];
  if (frasalSessao.feedback) {
    miolo.push(cartaoTutor(frasalSessao.feedback));
    miolo.push(h('button', {
      class: 'btn btn-verde',
      type: 'button',
      onclick() {
        if (frasalSessao.i + 1 >= frasalSessao.fila.length) concluirFrasal();
        else {
          frasalSessao.i++;
          frasalSessao.feedback = null;
          pintarFrasal();
        }
      }
    }, frasalSessao.i + 1 >= frasalSessao.fila.length ? 'CONCLUIR' : 'PRÓXIMA'));
  } else {
    miolo.push(campo.status, campo.mic, campo.entrada);
    const verificar = h('button', { class: 'btn btn-verde', type: 'button', disabled: true }, 'VERIFICAR');
    campo.entrada.addEventListener('input', () => {
      verificar.disabled = !campo.entrada.value.trim();
    });
    const enviar = () => {
      if (!campo.entrada.value.trim() || frasalSessao.feedback) return;
      const aval = avaliarFrasal(item, campo.entrada.value);
      frasalSessao.notas.push(aval.nota);
      if (aval.ok) {
        frasalSessao.acertos++;
        sons.acerto();
      } else {
        sons.erro();
        frasalSessao.erros.push({ en: aval.melhor, pt: item.pt });
      }
      frasalSessao.feedback = aval;
      pintarFrasal();
    };
    campo.entrada.addEventListener('keydown', e => {
      if (e.key === 'Enter') enviar();
    });
    verificar.addEventListener('click', enviar);
    miolo.push(verificar);
  }
  app.append(h('div', {}, miolo));
  focarTela();
  if (!frasalSessao.feedback) campo.entrada.focus();
}

function concluirFrasal() {
  if (!frasalSessao || frasalSessao.concluido) return pintarFim(frasalSessao?.fim);
  const total = frasalSessao.fila.length;
  const nota = fecharNota(frasalSessao.notas);
  const xp = 8 + frasalSessao.acertos * 6;
  const evento = registrarVerbo({
    xp,
    acertos: frasalSessao.acertos,
    respostas: total,
    nota,
    errosFala: frasalSessao.erros,
    perfeita: false,
    comboMax: 0
  });
  frasalSessao.concluido = true;
  frasalSessao.fim = {
    titulo: 'Phrasal verbs concluídos!',
    sub: 'Frases para a conversa',
    nota,
    xp: xp + (evento.bonusMissoes ?? 0),
    evento,
    destino: telaFrasais,
    painel: true,
    resumo: true
  };
  pintarFim(frasalSessao.fim);
}

export function telaLivres() {
  calar();
  limparTela();
  window.scrollTo(0, 0);
  definirTelaAtiva('livre');
  registrarRota('livre');
  livreSessao = null;
  const lista = preferirNivel(TEMAS, estado.nivelFala);
  app.innerHTML = '';
  app.append(
    topoVoltar('🙋 Falar de você', () => voltarTela(telaConversa)),
    h('p', { class: 'ia-aviso' }, 'O relógio corre neste aparelho. O tutor olha o tamanho, as pistas e as ligações. Nada sai daqui.'),
    ...lista.map(tema => cartaoComNivel(tema, `${tema.segundos} segundos`, () => abrirLivre(tema.id)))
  );
  focarTela();
}

function abrirLivre(id) {
  const tema = temaPorId(id);
  if (!tema) return telaLivres();
  livreSessao = {
    tema,
    restante: tema.segundos,
    texto: '',
    feedback: null,
    concluido: false,
    fim: null
  };
  pintarLivre();
}

export function relogioLivre(segundos) {
  const s = Math.max(0, Number(segundos) || 0);
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, '0')}`;
}

function ligarCronometroLivre() {
  clearInterval(intervaloLivre);
  definirIntervaloLivre(setInterval(() => {
    if (!livreSessao || livreSessao.feedback) {
      clearInterval(intervaloLivre);
      definirIntervaloLivre(null);
      return;
    }
    livreSessao.restante = Math.max(0, livreSessao.restante - 1);
    const el = document.querySelector('[data-cronometro-livre]');
    if (el) el.textContent = relogioLivre(livreSessao.restante);
    if (livreSessao.restante <= 0) {
      clearInterval(intervaloLivre);
      definirIntervaloLivre(null);
      enviarLivre();
    }
  }, 1000));
}

function enviarLivre() {
  if (!livreSessao || livreSessao.feedback) return;
  clearInterval(intervaloLivre);
  definirIntervaloLivre(null);
  const aval = avaliarLivre(livreSessao.tema, livreSessao.texto);
  livreSessao.feedback = aval;
  if (aval.ok) sons.acerto();
  else sons.erro();
  const xp = 8 + Math.round(aval.nota / 10);
  const evento = registrarLivre({
    xp,
    acertos: aval.ok ? 1 : 0,
    respostas: 1,
    nota: aval.nota,
    errosFala: aval.ok ? [] : [{ en: livreSessao.tema.titulo, pt: aval.faltas[0] || livreSessao.tema.pedido }],
    perfeita: false,
    comboMax: 0
  });
  livreSessao.fim = {
    titulo: aval.ok ? 'Você falou!' : 'Fala registrada',
    sub: livreSessao.tema.titulo,
    nota: aval.nota,
    xp: xp + (evento.bonusMissoes ?? 0),
    evento,
    destino: telaLivres,
    painel: true,
    resumo: true,
    extra: h('div', { class: 'card' },
      h('div', { class: 'nivel-titulo' }, `${aval.palavras} palavras`),
      h('p', {}, aval.pistas.length ? `Pistas usadas: ${aval.pistas.join(', ')}` : 'Nenhuma pista entrou.'),
      ...aval.faltas.map(f => h('p', {}, f))
    )
  };
  pintarLivre();
}

export function pintarLivre() {
  if (!livreSessao) return telaLivres();
  if (livreSessao.concluido) return pintarFim(livreSessao.fim);
  calar();
  limparTela();
  window.scrollTo(0, 0);
  definirTelaAtiva('livre');
  registrarRota('livre');
  const tema = livreSessao.tema;
  app.innerHTML = '';
  const miolo = [
    topoVoltar(tema.emoji + ' ' + tema.titulo, () => telaLivres()),
    h('div', { class: 'revisao-sub' }, `${tema.nivel} · ${tema.segundos} segundos`),
    h('div', { class: 'nota-grande', 'data-cronometro-livre': '1', role: 'timer' }, relogioLivre(livreSessao.restante)),
    h('p', { class: 'sombra-frase' }, tema.pedido),
    h('div', { class: 'card' },
      h('div', { class: 'nivel-titulo' }, 'Pistas'),
      ...tema.pistas.map(p => h('div', { class: 'fala-en', lang: 'en' }, p)),
      h('p', { class: 'ia-aviso' }, tema.dica)
    )
  ];
  if (livreSessao.feedback) {
    const aval = livreSessao.feedback;
    miolo.push(h('div', { class: 'card' },
      h('div', { class: 'nivel-titulo' }, aval.ok ? `Nota ${aval.nota}` : `Nota ${aval.nota}. Dá para alongar.`),
      h('p', {}, `${aval.palavras} palavras.`),
      h('p', {}, aval.pistas.length ? `Pistas: ${aval.pistas.join(', ')}` : 'Nenhuma pista entrou.'),
      ...aval.faltas.map(f => h('p', {}, f))
    ));
    miolo.push(h('button', {
      class: 'btn btn-verde',
      type: 'button',
      onclick() {
        livreSessao.concluido = true;
        pintarFim(livreSessao.fim);
      }
    }, 'CONCLUIR'));
  } else {
    const entrada = h('textarea', {
      class: 'entrada',
      lang: 'en',
      autocomplete: 'off',
      autocapitalize: 'off',
      spellcheck: 'false',
      placeholder: 'Fale ou escreva em inglês',
      'aria-label': 'Sua fala em inglês'
    });
    entrada.dataset.acrescentar = '1';
    entrada.value = livreSessao.texto;
    const status = h('div', { class: 'ia-aviso', role: 'status' }, temFala
      ? 'Toque em Falar ou escreva. O microfone acrescenta no texto.'
      : 'Sem microfone neste navegador. Escreva a fala.');
    const mic = temFala
      ? h('button', { class: 'btn btn-branco', type: 'button', onclick: () => reconhecerFala(status, entrada) }, 'FALAR')
      : '';
    const enviarBtn = h('button', { class: 'btn btn-verde', type: 'button', disabled: !entrada.value.trim() }, 'ENVIAR');
    entrada.addEventListener('input', () => {
      livreSessao.texto = entrada.value;
      enviarBtn.disabled = !entrada.value.trim();
    });
    enviarBtn.addEventListener('click', () => {
      if (!entrada.value.trim()) return;
      livreSessao.texto = entrada.value;
      enviarLivre();
    });
    miolo.push(status, mic, entrada, enviarBtn);
  }
  app.append(h('div', {}, miolo));
  focarTela();
  if (!livreSessao.feedback) ligarCronometroLivre();
}
