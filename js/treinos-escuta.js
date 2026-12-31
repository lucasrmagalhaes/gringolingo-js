// Entrevista longa, contos, números, esclarecer e ênfase.

import { estado, registrarEntrevista, registrarConto, registrarNumero, registrarClaro, registrarEnfase } from './game.js';
import { sons, falar, temTts } from './audio.js';
import { TAXA_NORMAL, TAXA_DEVAGAR } from './pronuncia.js';
import { corrigirIndice, preferirNivel } from './fluencia.js';
import { ENTREVISTA, avaliarEntrevista, CONTOS, contoPorId, avaliarConto, NUMEROS, numeroPorId } from './ensaio.js';
import { h } from './util.js';
import { CLAROS, claroPorId, avaliarClaro } from './call.js';
import { ENFASES, enfasePorId, avaliarToque, avaliarEnfase } from './palco.js';
import { app, timerDeTela, limparTela, registrarRota, voltarTela, focarTela, calar, definirTelaAtiva } from './nucleo.js';
import { campoResposta, cartaoTutor, pintarFim, cartaoComNivel, filaAdaptada, fecharNota, ligarTeclasDaFala, descartarVoz, finalizarGravacao, barraGravar, barraModelo } from './fala-comum.js';
import { novaCena, concluirCena, pintarCenaFala } from './motor-cenas.js';
import { telaConversa } from './telas-conversa.js';
import { topoVoltar } from './telas-atalhos.js';

export let remotoSessao = null;
export let contoSessao = null;
export let numeroSessao = null;
export let claroSessao = null;
export let enfaseSessao = null;

export function telaRemoto() {
  calar();
  limparTela();
  descartarVoz();
  window.scrollTo(0, 0);
  definirTelaAtiva('remoto');
  registrarRota('remoto');
  remotoSessao = null;
  app.innerHTML = '';
  app.append(
    topoVoltar('🎤 Entrevista longa', () => voltarTela(telaConversa)),
    h('p', { class: 'ia-aviso' }, 'Seis falas seguidas, para uma vaga full stack e remota. A frase modelo só aparece depois da tentativa.'),
    h('div', { class: 'card' },
      h('div', { class: 'nivel-titulo' }, ENTREVISTA.onde),
      h('p', {}, 'Você se apresenta, conta um projeto, um bug, o trabalho remoto, sugere uma mudança e faz uma pergunta.')
    ),
    h('button', { class: 'btn btn-verde', type: 'button', onclick: abrirRemoto }, 'COMEÇAR')
  );
  focarTela();
}

function abrirRemoto() {
  descartarVoz();
  remotoSessao = novaCena(ENTREVISTA);
  pintarRemoto();
}

export function pintarRemoto() {
  pintarCenaFala(remotoSessao, {
    rota: 'remoto',
    aoLista: telaRemoto,
    repintar: pintarRemoto,
    avaliar: avaliarEntrevista,
    rotulo: s => `Fala ${s.i + 1} de ${s.cena.rodadas.length}`,
    aoConcluir: () => concluirCena(remotoSessao, registrarEntrevista, {
      xpBase: 10,
      xpAcerto: 6,
      titulo: 'Entrevista feita!',
      destino: telaRemoto
    })
  });
}

export function telaContos() {
  calar();
  limparTela();
  descartarVoz();
  window.scrollTo(0, 0);
  definirTelaAtiva('conto');
  registrarRota('conto');
  contoSessao = null;
  const lista = preferirNivel(CONTOS, estado.nivelFala);
  app.innerHTML = '';
  app.append(
    topoVoltar('📖 Contar no passado', () => voltarTela(telaConversa)),
    h('p', { class: 'ia-aviso' }, 'Duas falas por história. O passado fica na sua resposta. A frase modelo só aparece depois.'),
    ...lista.map(c => cartaoComNivel(c, c.rodadas[0].missao, () => abrirConto(c.id)))
  );
  focarTela();
}

function abrirConto(id) {
  const cena = contoPorId(id);
  if (!cena) return telaContos();
  descartarVoz();
  contoSessao = novaCena(cena);
  pintarConto();
}

export function pintarConto() {
  pintarCenaFala(contoSessao, {
    rota: 'conto',
    aoLista: telaContos,
    repintar: pintarConto,
    avaliar: avaliarConto,
    rotulo: s => `Fala ${s.i + 1} de ${s.cena.rodadas.length} · ${s.cena.nivel}`,
    aoConcluir: () => concluirCena(contoSessao, registrarConto, {
      xpBase: 10,
      xpAcerto: 8,
      titulo: 'História contada!',
      destino: telaContos
    })
  });
}

export function telaNumeros() {
  calar();
  limparTela();
  descartarVoz();
  window.scrollTo(0, 0);
  definirTelaAtiva('numero');
  registrarRota('numero');
  numeroSessao = null;
  const lista = preferirNivel(NUMEROS, estado.nivelFala);
  app.innerHTML = '';
  app.append(
    topoVoltar('🔢 Números, datas e preços', () => voltarTela(telaConversa)),
    h('p', { class: 'ia-aviso' }, 'A voz é a do aparelho. O valor escrito só aparece depois da escolha.'),
    h('button', { class: 'btn btn-verde', type: 'button', onclick: () => abrirNumero() }, 'TREINAR 4'),
    ...lista.map(item => cartaoComNivel(item, item.pergunta, () => abrirNumero(item.id)))
  );
  focarTela();
}

export function abrirNumero(id) {
  const fila = filaAdaptada(NUMEROS, id, numeroPorId);
  if (!fila.length) return telaNumeros();
  numeroSessao = {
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
  pintarNumero();
}

export function pintarNumero() {
  if (!numeroSessao || numeroSessao.concluido) return telaNumeros();
  calar();
  limparTela();
  window.scrollTo(0, 0);
  definirTelaAtiva('numero');
  registrarRota('numero');
  const item = numeroSessao.fila[numeroSessao.i];
  const ouvir = taxa => falar(item.fala, taxa);
  const controles = temTts
    ? h('div', { class: 'fila-botoes' },
      h('button', { class: 'btn btn-branco', type: 'button', onclick: () => ouvir(TAXA_NORMAL) }, 'OUVIR'),
      h('button', { class: 'btn btn-branco', type: 'button', onclick: () => ouvir(TAXA_DEVAGAR) }, 'DEVAGAR')
    )
    : '';
  app.innerHTML = '';
  const miolo = [
    topoVoltar(item.emoji + ' ' + item.titulo, () => telaNumeros()),
    h('div', { class: 'revisao-sub' }, `Item ${numeroSessao.i + 1} de ${numeroSessao.fila.length} · ${item.nivel}`)
  ];
  if (!numeroSessao.ouviu && !numeroSessao.feedback) {
    miolo.push(h('p', { class: 'ia-aviso' }, 'Ouça primeiro. A frase escrita fica para depois.'));
    miolo.push(controles);
    miolo.push(h('button', {
      class: 'btn btn-verde',
      type: 'button',
      onclick() {
        numeroSessao.ouviu = true;
        pintarNumero();
      }
    }, 'JÁ OUVI'));
    timerDeTela(() => ouvir(TAXA_NORMAL), 280);
  } else if (!numeroSessao.feedback) {
    if (!temTts) {
      miolo.push(h('p', { class: 'sombra-frase', lang: 'en' }, item.fala));
      miolo.push(h('p', { class: 'ia-aviso' }, 'Sem voz neste aparelho. Leia e escolha.'));
    } else miolo.push(controles);
    miolo.push(h('p', { class: 'sombra-frase' }, item.pergunta));
    miolo.push(h('p', { class: 'ia-aviso' }, 'Teclas 1, 2 e 3 escolhem a opção.'));
    miolo.push(h('div', { class: 'opcoes' }, item.opcoes.map((texto, indice) => h('button', {
      class: 'opcao',
      type: 'button',
      lang: 'en',
      onclick() {
        if (numeroSessao.feedback) return;
        const ok = corrigirIndice(item, indice);
        numeroSessao.notas.push(ok ? 100 : 0);
        if (ok) {
          numeroSessao.acertos++;
          sons.acerto();
        } else {
          sons.erro();
          numeroSessao.erros.push({ en: item.fala, pt: item.pergunta });
        }
        numeroSessao.feedback = { ok };
        pintarNumero();
      }
    }, texto))));
  } else {
    miolo.push(h('div', { class: 'card' },
      h('div', { class: 'nivel-titulo' }, numeroSessao.feedback.ok ? 'Isso.' : 'Era outro valor.'),
      h('p', {}, item.dica),
      h('p', { lang: 'en' }, 'Você ouviu: ', h('strong', {}, item.fala))
    ));
    if (temTts) miolo.push(controles);
    miolo.push(h('button', {
      class: 'btn btn-verde',
      type: 'button',
      onclick() {
        if (numeroSessao.i + 1 >= numeroSessao.fila.length) concluirNumero();
        else {
          numeroSessao.i++;
          numeroSessao.ouviu = !temTts;
          numeroSessao.feedback = null;
          pintarNumero();
        }
      }
    }, numeroSessao.i + 1 >= numeroSessao.fila.length ? 'CONCLUIR' : 'PRÓXIMO'));
  }
  app.append(h('div', {}, miolo));
  ligarTeclasDaFala();
  focarTela();
}

function concluirNumero() {
  if (!numeroSessao || numeroSessao.concluido) return pintarFim(numeroSessao?.fim);
  const total = numeroSessao.fila.length;
  const nota = fecharNota(numeroSessao.notas);
  const xp = 8 + numeroSessao.acertos * 6;
  const evento = registrarNumero({
    xp,
    acertos: numeroSessao.acertos,
    respostas: total,
    nota,
    errosFala: numeroSessao.erros,
    perfeita: false,
    comboMax: 0
  });
  numeroSessao.concluido = true;
  numeroSessao.fim = {
    titulo: 'Ouvido afiado!',
    sub: 'Números, datas e preços',
    nota,
    xp: xp + (evento.bonusMissoes ?? 0),
    evento,
    destino: telaNumeros,
    painel: true,
    resumo: true
  };
  pintarFim(numeroSessao.fim);
}

export function telaClaros() {
  calar();
  limparTela();
  descartarVoz();
  window.scrollTo(0, 0);
  definirTelaAtiva('claro');
  registrarRota('claro');
  claroSessao = null;
  const lista = preferirNivel(CLAROS, estado.nivelFala);
  app.innerHTML = '';
  app.append(
    topoVoltar('🔎 Esclarecer', () => voltarTela(telaConversa)),
    h('p', { class: 'ia-aviso' }, 'Peça para repetir, fale mais devagar ou confirme o que você entendeu. A frase em inglês só aparece depois.'),
    h('button', { class: 'btn btn-verde', type: 'button', onclick: () => abrirClaro() }, 'TREINAR 4'),
    ...lista.map(item => cartaoComNivel(item, item.pt, () => abrirClaro(item.id)))
  );
  focarTela();
}

function abrirClaro(id) {
  const fila = filaAdaptada(CLAROS, id, claroPorId);
  if (!fila.length) return telaClaros();
  descartarVoz();
  claroSessao = {
    fila,
    i: 0,
    acertos: 0,
    notas: [],
    erros: [],
    feedback: null,
    concluido: false,
    fim: null
  };
  pintarClaro();
}

export function pintarClaro() {
  if (!claroSessao || claroSessao.concluido) return telaClaros();
  calar();
  limparTela();
  window.scrollTo(0, 0);
  definirTelaAtiva('claro');
  registrarRota('claro');
  const item = claroSessao.fila[claroSessao.i];
  const campo = campoResposta('Escreva em inglês...');
  app.innerHTML = '';
  const miolo = [
    topoVoltar(item.emoji + ' ' + item.titulo, () => telaClaros()),
    h('div', { class: 'revisao-sub' }, `Frase ${claroSessao.i + 1} de ${claroSessao.fila.length} · ${item.nivel}`),
    h('p', { class: 'sombra-frase' }, item.pt),
    h('p', { class: 'ia-aviso' }, item.uso)
  ];
  if (claroSessao.feedback) {
    campo.status.textContent = '';
    miolo.push(cartaoTutor(claroSessao.feedback));
    miolo.push(h('p', { class: 'fala-en', lang: 'en' }, claroSessao.feedback.melhor));
    miolo.push(barraModelo(claroSessao.feedback.melhor, campo.status));
    miolo.push(campo.status);
    miolo.push(h('button', {
      class: 'btn btn-verde',
      type: 'button',
      onclick() {
        if (claroSessao.i + 1 >= claroSessao.fila.length) concluirClaro();
        else {
          descartarVoz();
          claroSessao.i++;
          claroSessao.feedback = null;
          pintarClaro();
        }
      }
    }, claroSessao.i + 1 >= claroSessao.fila.length ? 'CONCLUIR' : 'PRÓXIMA'));
  } else {
    miolo.push(barraGravar(campo.status));
    miolo.push(campo.status, campo.mic, campo.entrada);
    const verificar = h('button', { class: 'btn btn-verde', type: 'button', disabled: true }, 'VERIFICAR');
    campo.entrada.addEventListener('input', () => {
      verificar.disabled = !campo.entrada.value.trim();
    });
    const enviar = async () => {
      if (!campo.entrada.value.trim() || claroSessao.feedback) return;
      await finalizarGravacao();
      const aval = avaliarClaro(item, campo.entrada.value);
      claroSessao.notas.push(aval.nota);
      if (aval.ok) {
        claroSessao.acertos++;
        sons.acerto();
      } else {
        sons.erro();
        if (aval.melhor) claroSessao.erros.push({ en: aval.melhor, pt: item.pt });
      }
      claroSessao.feedback = aval;
      pintarClaro();
    };
    campo.entrada.addEventListener('keydown', e => {
      if (e.key === 'Enter') enviar();
    });
    verificar.addEventListener('click', () => { enviar(); });
    miolo.push(verificar);
  }
  app.append(h('div', {}, miolo));
  ligarTeclasDaFala();
  focarTela();
  if (!claroSessao.feedback) campo.entrada.focus();
}

function concluirClaro() {
  if (!claroSessao || claroSessao.concluido) return pintarFim(claroSessao?.fim);
  const total = claroSessao.fila.length;
  const nota = fecharNota(claroSessao.notas);
  const xp = 8 + claroSessao.acertos * 4;
  const evento = registrarClaro({
    xp,
    acertos: claroSessao.acertos,
    respostas: total,
    nota,
    errosFala: claroSessao.erros,
    perfeita: false,
    comboMax: 0
  });
  claroSessao.concluido = true;
  claroSessao.fim = {
    titulo: 'Pedido feito!',
    sub: 'Esclarecer',
    nota,
    xp: xp + (evento.bonusMissoes ?? 0),
    evento,
    destino: telaClaros,
    painel: true,
    resumo: true
  };
  descartarVoz();
  pintarFim(claroSessao.fim);
}

function fraseComFoco(item) {
  const foco = String(item.foco || '').toLowerCase();
  return h('p', { class: 'sombra-frase', lang: 'en' }, String(item.melhor || '').split(/(\s+)/).map(p => {
    const limpo = p.toLowerCase().replace(/[^a-z]/g, '');
    return limpo && limpo === foco ? h('strong', {}, p) : p;
  }));
}

export function telaEnfases() {
  calar();
  limparTela();
  descartarVoz();
  window.scrollTo(0, 0);
  definirTelaAtiva('enfase');
  registrarRota('enfase');
  enfaseSessao = null;
  const lista = preferirNivel(ENFASES, estado.nivelFala);
  app.innerHTML = '';
  app.append(
    topoVoltar('🎵 Ênfase', () => voltarTela(telaConversa)),
    h('p', { class: 'ia-aviso' }, 'Marque a palavra forte, ou se a pergunta sobe ou desce. Depois diga a frase. O modelo só aparece depois.'),
    h('button', { class: 'btn btn-verde', type: 'button', onclick: () => abrirEnfase() }, 'TREINAR 4'),
    ...lista.map(item => cartaoComNivel(item, item.pt, () => abrirEnfase(item.id)))
  );
  focarTela();
}

function abrirEnfase(id) {
  const fila = filaAdaptada(ENFASES, id, enfasePorId);
  if (!fila.length) return telaEnfases();
  descartarVoz();
  enfaseSessao = {
    fila,
    i: 0,
    acertos: 0,
    toques: 0,
    notas: [],
    erros: [],
    escolha: null,
    feedback: null,
    concluido: false,
    fim: null
  };
  pintarEnfase();
}

export function pintarEnfase() {
  if (!enfaseSessao || enfaseSessao.concluido) return telaEnfases();
  calar();
  limparTela();
  window.scrollTo(0, 0);
  definirTelaAtiva('enfase');
  registrarRota('enfase');
  const item = enfaseSessao.fila[enfaseSessao.i];
  const campo = campoResposta('Escreva em inglês...');
  app.innerHTML = '';
  const miolo = [
    topoVoltar(item.emoji + ' ' + item.titulo, () => telaEnfases()),
    h('div', { class: 'revisao-sub' }, `Frase ${enfaseSessao.i + 1} de ${enfaseSessao.fila.length} · ${item.nivel}`),
    h('p', { class: 'sombra-frase', 'data-foco': '1' }, item.pt),
    h('p', { class: 'ia-aviso' }, item.uso)
  ];
  if (enfaseSessao.feedback) {
    campo.status.textContent = '';
    miolo.push(cartaoTutor(enfaseSessao.feedback));
    miolo.push(h('p', { class: 'fala-en', lang: 'en' }, enfaseSessao.feedback.melhor));
    miolo.push(barraModelo(enfaseSessao.feedback.melhor, campo.status));
    miolo.push(campo.status);
    miolo.push(h('button', {
      class: 'btn btn-verde',
      type: 'button',
      onclick() {
        if (enfaseSessao.i + 1 >= enfaseSessao.fila.length) concluirEnfase();
        else {
          descartarVoz();
          enfaseSessao.i++;
          enfaseSessao.feedback = null;
          enfaseSessao.escolha = null;
          pintarEnfase();
        }
      }
    }, enfaseSessao.i + 1 >= enfaseSessao.fila.length ? 'CONCLUIR' : 'PRÓXIMA'));
  } else if (!enfaseSessao.escolha) {
    const opcoes = item.tipo === 'curva'
      ? [{ valor: 'sobe', rotulo: 'SOBE' }, { valor: 'desce', rotulo: 'DESCE' }]
      : item.palavras.map(p => ({ valor: p, rotulo: p }));
    miolo.push(h('div', { class: 'opcoes' }, opcoes.map(op => h('button', {
      class: 'opcao',
      type: 'button',
      lang: item.tipo === 'curva' ? 'pt' : 'en',
      onclick() {
        const toque = avaliarToque(item, op.valor);
        if (toque.ok) enfaseSessao.toques++;
        enfaseSessao.escolha = { ok: toque.ok };
        pintarEnfase();
      }
    }, op.rotulo))));
  } else {
    miolo.push(h('p', { class: 'ia-aviso' }, item.porque));
    if (item.tipo === 'palavra') miolo.push(fraseComFoco(item));
    miolo.push(barraGravar(campo.status));
    miolo.push(campo.status, campo.mic, campo.entrada);
    const verificar = h('button', { class: 'btn btn-verde', type: 'button', disabled: true }, 'VERIFICAR');
    campo.entrada.addEventListener('input', () => {
      verificar.disabled = !campo.entrada.value.trim();
    });
    const enviar = async () => {
      if (!campo.entrada.value.trim() || enfaseSessao.feedback) return;
      await finalizarGravacao();
      const aval = avaliarEnfase(item, campo.entrada.value);
      enfaseSessao.notas.push(aval.nota);
      if (aval.ok) {
        enfaseSessao.acertos++;
        sons.acerto();
      } else {
        sons.erro();
        if (aval.melhor) enfaseSessao.erros.push({ en: aval.melhor, pt: item.pt });
      }
      enfaseSessao.feedback = aval;
      pintarEnfase();
    };
    campo.entrada.addEventListener('keydown', e => {
      if (e.key === 'Enter') enviar();
    });
    verificar.addEventListener('click', () => { enviar(); });
    miolo.push(verificar);
  }
  app.append(h('div', {}, miolo));
  ligarTeclasDaFala();
  focarTela();
  if (!enfaseSessao.feedback && enfaseSessao.escolha) campo.entrada.focus();
}

function concluirEnfase() {
  if (!enfaseSessao || enfaseSessao.concluido) return pintarFim(enfaseSessao?.fim);
  const total = enfaseSessao.fila.length;
  const nota = fecharNota(enfaseSessao.notas);
  const xp = 8 + enfaseSessao.acertos * 4 + enfaseSessao.toques * 2;
  const evento = registrarEnfase({
    xp,
    acertos: enfaseSessao.acertos,
    respostas: total,
    nota,
    errosFala: enfaseSessao.erros,
    perfeita: false,
    comboMax: 0
  });
  enfaseSessao.concluido = true;
  enfaseSessao.fim = {
    titulo: 'Ênfase no lugar!',
    sub: 'Ênfase',
    nota,
    xp: xp + (evento.bonusMissoes ?? 0),
    evento,
    destino: telaEnfases,
    painel: true,
    resumo: true
  };
  descartarVoz();
  pintarFim(enfaseSessao.fim);
}
