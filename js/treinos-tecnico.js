// Inglês de trabalho, idioms, pergunta do dia, deslizes e as mais erradas.

import { estado, registrarTecnico, registrarIdioma, registrarPerguntaDia, registrarDeslize, registrarEspaco, marcarEspaco, deslizesVencidos, revisarDeslize, INTERVALOS } from './game.js';
import { sons } from './audio.js';
import { preferirNivel } from './fluencia.js';
import { CENAS_TECNICAS, cenaTecnicaPorId, avaliarTecnico, IDIOMAS, idiomaPorId, avaliarIdioma, perguntaDoDia, avaliarDia } from './tecnico.js';
import { avaliarDeslize } from './ensaio.js';
import { filaEspacada, diasAoAcertar, textoVolta } from './espaco.js';
import { h } from './util.js';
import { app, limparTela, registrarRota, voltarTela, diaLocalAgora, focarTela, calar, definirTelaAtiva } from './nucleo.js';
import { topoVoltar, campoResposta, cartaoTutor, pintarFim, cartaoComNivel, filaAdaptada, fecharNota, ligarTeclasDaFala, descartarVoz, finalizarGravacao, barraGravar, barraModelo } from './fala-comum.js';
import { novaCena, concluirCena, pintarCenaFala } from './motor-cenas.js';
import { telaConversa } from './telas-conversa.js';
import { telaInicial } from './telas-inicio.js';

export let tecnicoSessao = null;
export let idiomaSessao = null;
export let diaSessao = null;
export let deslizeSessao = null;
export let espacoSessao = null;

export function telaTecnicos() {
  calar();
  limparTela();
  descartarVoz();
  window.scrollTo(0, 0);
  definirTelaAtiva('tecnico');
  registrarRota('tecnico');
  tecnicoSessao = null;
  const lista = preferirNivel(CENAS_TECNICAS, estado.nivelFala);
  app.innerHTML = '';
  app.append(
    topoVoltar('💻 Inglês de trabalho', () => voltarTela(telaConversa)),
    h('p', { class: 'ia-aviso' }, 'Standup, bug, review, entrevista e demo. Grave a sua voz e compare com o modelo depois da tentativa. Nada é enviado.'),
    ...lista.map(c => cartaoComNivel(c, c.onde, () => abrirTecnico(c.id)))
  );
  focarTela();
}

function abrirTecnico(id) {
  const cena = cenaTecnicaPorId(id);
  if (!cena) return telaTecnicos();
  descartarVoz();
  tecnicoSessao = novaCena(cena);
  pintarTecnico();
}

export function pintarTecnico() {
  pintarCenaFala(tecnicoSessao, {
    rota: 'tecnico',
    aoLista: telaTecnicos,
    repintar: pintarTecnico,
    avaliar: avaliarTecnico,
    rotulo: s => `Turno ${s.i + 1} de ${s.cena.rodadas.length} · ${s.cena.nivel}`,
    aoConcluir: () => concluirCena(tecnicoSessao, registrarTecnico, {
      xpBase: 10,
      xpAcerto: 8,
      titulo: 'Cena de trabalho feita!',
      destino: telaTecnicos
    })
  });
}

export function telaIdiomas() {
  calar();
  limparTela();
  descartarVoz();
  window.scrollTo(0, 0);
  definirTelaAtiva('idioma');
  registrarRota('idioma');
  idiomaSessao = null;
  const lista = preferirNivel(IDIOMAS, estado.nivelFala);
  app.innerHTML = '';
  app.append(
    topoVoltar('🤝 Idioms de reunião', () => voltarTela(telaConversa)),
    h('p', { class: 'ia-aviso' }, 'Frases curtas de call remota. O jeito melhor só aparece depois da tentativa.'),
    h('button', { class: 'btn btn-verde', type: 'button', onclick: () => abrirIdioma() }, 'TREINAR 4'),
    ...lista.map(item => cartaoComNivel(item, item.pt, () => abrirIdioma(item.id)))
  );
  focarTela();
}

export function abrirIdioma(id) {
  const fila = filaAdaptada(IDIOMAS, id, idiomaPorId);
  if (!fila.length) return telaIdiomas();
  descartarVoz();
  idiomaSessao = {
    fila,
    i: 0,
    acertos: 0,
    notas: [],
    erros: [],
    feedback: null,
    concluido: false,
    fim: null
  };
  pintarIdioma();
}

export function pintarIdioma() {
  if (!idiomaSessao || idiomaSessao.concluido) return telaIdiomas();
  calar();
  limparTela();
  window.scrollTo(0, 0);
  definirTelaAtiva('idioma');
  registrarRota('idioma');
  const item = idiomaSessao.fila[idiomaSessao.i];
  const campo = campoResposta('Escreva em inglês...');
  app.innerHTML = '';
  const miolo = [
    topoVoltar(item.emoji + ' ' + item.titulo, () => telaIdiomas()),
    h('div', { class: 'revisao-sub' }, `Frase ${idiomaSessao.i + 1} de ${idiomaSessao.fila.length} · ${item.nivel}`),
    h('p', { class: 'sombra-frase' }, item.pt),
    h('p', { class: 'ia-aviso' }, item.uso)
  ];
  if (idiomaSessao.feedback) {
    campo.status.textContent = '';
    miolo.push(cartaoTutor(idiomaSessao.feedback));
    miolo.push(barraModelo(idiomaSessao.feedback.melhor, campo.status));
    miolo.push(campo.status);
    miolo.push(h('button', {
      class: 'btn btn-verde',
      type: 'button',
      onclick() {
        if (idiomaSessao.i + 1 >= idiomaSessao.fila.length) concluirIdioma();
        else {
          descartarVoz();
          idiomaSessao.i++;
          idiomaSessao.feedback = null;
          pintarIdioma();
        }
      }
    }, idiomaSessao.i + 1 >= idiomaSessao.fila.length ? 'CONCLUIR' : 'PRÓXIMA'));
  } else {
    miolo.push(barraGravar(campo.status));
    miolo.push(campo.status, campo.mic, campo.entrada);
    const verificar = h('button', { class: 'btn btn-verde', type: 'button', disabled: true }, 'VERIFICAR');
    campo.entrada.addEventListener('input', () => {
      verificar.disabled = !campo.entrada.value.trim();
    });
    const enviar = async () => {
      if (!campo.entrada.value.trim() || idiomaSessao.feedback) return;
      await finalizarGravacao();
      const aval = avaliarIdioma(item, campo.entrada.value);
      idiomaSessao.notas.push(aval.nota);
      if (aval.ok) {
        idiomaSessao.acertos++;
        sons.acerto();
      } else {
        sons.erro();
        idiomaSessao.erros.push({ en: aval.melhor, pt: item.pt });
      }
      idiomaSessao.feedback = aval;
      pintarIdioma();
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
  if (!idiomaSessao.feedback) campo.entrada.focus();
}

function concluirIdioma() {
  if (!idiomaSessao || idiomaSessao.concluido) return pintarFim(idiomaSessao?.fim);
  const total = idiomaSessao.fila.length;
  const nota = fecharNota(idiomaSessao.notas);
  const xp = 8 + idiomaSessao.acertos * 6;
  const evento = registrarIdioma({
    xp,
    acertos: idiomaSessao.acertos,
    respostas: total,
    nota,
    errosFala: idiomaSessao.erros,
    perfeita: false,
    comboMax: 0
  });
  idiomaSessao.concluido = true;
  idiomaSessao.fim = {
    titulo: 'Idioms da call!',
    sub: 'Frases curtas de reunião',
    nota,
    xp: xp + (evento.bonusMissoes ?? 0),
    evento,
    destino: telaIdiomas,
    painel: true,
    resumo: true
  };
  descartarVoz();
  pintarFim(idiomaSessao.fim);
}

export function cartaoPerguntaDia() {
  const feito = estado.perguntaDia === diaLocalAgora();
  return h('button', { class: 'card revisao dia-atalho', type: 'button', onclick: telaPerguntaDia },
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

export function telaPerguntaDia() {
  descartarVoz();
  diaSessao = novaCena(perguntaDoDia(diaLocalAgora()));
  pintarPerguntaDia();
}

export function pintarPerguntaDia() {
  pintarCenaFala(diaSessao, {
    rota: 'dia',
    aoLista: () => {
      descartarVoz();
      voltarTela(telaInicial);
    },
    repintar: pintarPerguntaDia,
    avaliar: avaliarDia,
    rotulo: s => (s.i === 0 ? `Pergunta do dia · ${s.cena.nivel}` : `Pergunta seguinte · ${s.cena.nivel}`),
    aoConcluir: () => concluirCena(diaSessao, registrarPerguntaDia, {
      xpBase: 10,
      xpAcerto: 8,
      titulo: 'Pergunta do dia feita!',
      destino: telaInicial
    })
  });
}

export function cartaoDeslizes() {
  const n = deslizesVencidos().length;
  if (!n) return '';
  return h('button', { class: 'card revisao', type: 'button', onclick: telaDeslizes },
    h('span', { class: 'revisao-emoji' }, '🔁'),
    h('div', { class: 'revisao-textos' },
      h('div', { class: 'revisao-titulo' }, 'Deslizes de fala'),
      h('div', { class: 'revisao-sub' }, `${n} frase${n > 1 ? 's' : ''} para repetir hoje.`)
    ),
    h('span', { class: 'revisao-seta' }, '›')
  );
}

export function telaDeslizes() {
  calar();
  limparTela();
  descartarVoz();
  window.scrollTo(0, 0);
  definirTelaAtiva('deslize');
  registrarRota('deslize');
  deslizeSessao = null;
  const fila = deslizesVencidos();
  const agenda = estado.agendaFala && typeof estado.agendaFala === 'object' ? estado.agendaFala : {};
  const esperando = Math.max(0, Object.keys(agenda).length - fila.length);
  app.innerHTML = '';
  app.append(
    topoVoltar('🔁 Deslizes de fala', () => voltarTela(telaConversa)),
    h('p', { class: 'ia-aviso' }, 'Quando uma frase escapa, ela volta aqui. Acertar empurra a data. Errar traz para amanhã. Vale diálogo, sombra, trabalho, história e o resto.'),
    fila.length
      ? h('button', { class: 'btn btn-verde', type: 'button', onclick: abrirDeslizes }, `REVISAR ${fila.length}`)
      : h('div', { class: 'card' },
        h('div', { class: 'nivel-titulo' }, 'Nada vencendo hoje'),
        h('p', {}, esperando
          ? `${esperando} frase${esperando > 1 ? 's' : ''} já ficou para outro dia.`
          : 'Erre uma frase numa cena e ela aparece aqui.')
      ),
    ...fila.map(item => h('div', { class: 'card' },
      h('div', { class: 'nivel-titulo' }, item.pt || 'Frase para repetir'),
      h('span', { class: 'pilula' }, `${item.n} vez${item.n > 1 ? 'es' : ''}`)
    ))
  );
  focarTela();
}

function abrirDeslizes() {
  const fila = deslizesVencidos().slice(0, 6);
  if (!fila.length) return telaDeslizes();
  descartarVoz();
  deslizeSessao = {
    fila,
    i: 0,
    acertos: 0,
    notas: [],
    erros: [],
    feedback: null,
    concluido: false,
    fim: null
  };
  pintarDeslize();
}

export function pintarDeslize() {
  if (!deslizeSessao || deslizeSessao.concluido) return telaDeslizes();
  calar();
  limparTela();
  window.scrollTo(0, 0);
  definirTelaAtiva('deslize');
  registrarRota('deslize');
  const item = deslizeSessao.fila[deslizeSessao.i];
  const campo = campoResposta('Escreva em inglês...');
  app.innerHTML = '';
  const miolo = [
    topoVoltar('🔁 Deslizes de fala', () => telaDeslizes()),
    h('div', { class: 'revisao-sub' }, `Frase ${deslizeSessao.i + 1} de ${deslizeSessao.fila.length}`),
    h('p', { class: 'sombra-frase' }, item.pt || 'Diga a frase de novo.')
  ];
  if (deslizeSessao.feedback) {
    campo.status.textContent = '';
    miolo.push(cartaoTutor(deslizeSessao.feedback));
    miolo.push(barraModelo(deslizeSessao.feedback.melhor, campo.status));
    miolo.push(campo.status);
    miolo.push(h('button', {
      class: 'btn btn-verde',
      type: 'button',
      onclick() {
        if (deslizeSessao.i + 1 >= deslizeSessao.fila.length) concluirDeslize();
        else {
          descartarVoz();
          deslizeSessao.i++;
          deslizeSessao.feedback = null;
          pintarDeslize();
        }
      }
    }, deslizeSessao.i + 1 >= deslizeSessao.fila.length ? 'CONCLUIR' : 'PRÓXIMA'));
  } else {
    miolo.push(barraGravar(campo.status));
    miolo.push(campo.status, campo.mic, campo.entrada);
    const verificar = h('button', { class: 'btn btn-verde', type: 'button', disabled: true }, 'VERIFICAR');
    campo.entrada.addEventListener('input', () => {
      verificar.disabled = !campo.entrada.value.trim();
    });
    const enviar = async () => {
      if (!campo.entrada.value.trim() || deslizeSessao.feedback) return;
      await finalizarGravacao();
      const aval = avaliarDeslize(item, campo.entrada.value);
      revisarDeslize(item.en, aval.ok);
      deslizeSessao.notas.push(aval.nota);
      if (aval.ok) {
        deslizeSessao.acertos++;
        sons.acerto();
      } else sons.erro();
      deslizeSessao.feedback = aval;
      pintarDeslize();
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
  if (!deslizeSessao.feedback) campo.entrada.focus();
}

function concluirDeslize() {
  if (!deslizeSessao || deslizeSessao.concluido) return pintarFim(deslizeSessao?.fim);
  const total = deslizeSessao.fila.length;
  const nota = fecharNota(deslizeSessao.notas);
  const xp = 8 + deslizeSessao.acertos * 6;
  const evento = registrarDeslize({
    xp,
    acertos: deslizeSessao.acertos,
    respostas: total,
    nota,
    errosFala: [],
    perfeita: false,
    comboMax: 0
  });
  deslizeSessao.concluido = true;
  deslizeSessao.fim = {
    titulo: 'Deslizes revisados!',
    sub: 'As certas foram para outro dia',
    nota,
    xp: xp + (evento.bonusMissoes ?? 0),
    evento,
    destino: telaDeslizes,
    painel: true,
    resumo: true
  };
  descartarVoz();
  pintarFim(deslizeSessao.fim);
}

function infoEspaco() {
  return filaEspacada({
    erros: estado.errosFala,
    agenda: estado.agendaFala,
    hoje: diaLocalAgora()
  });
}

export function telaEspacos() {
  calar();
  limparTela();
  descartarVoz();
  window.scrollTo(0, 0);
  definirTelaAtiva('espaco');
  registrarRota('espaco');
  espacoSessao = null;
  const info = infoEspaco();
  const fila = info.fila;
  app.innerHTML = '';
  app.append(
    topoVoltar('🔂 Mais erradas', () => voltarTela(telaConversa)),
    h('p', { class: 'ia-aviso' }, 'Entram as frases que você errou duas vezes ou mais. Acertar empurra a data. Errar traz para amanhã. A frase modelo só aparece depois de um erro.'),
    fila.length
      ? h('button', { class: 'btn btn-verde', type: 'button', onclick: abrirEspaco }, `REVISAR ${fila.length}`)
      : h('div', { class: 'card' },
        h('div', { class: 'nivel-titulo' }, info.esperando ? 'Nada vencendo hoje' : 'Nenhuma frase repetida'),
        h('p', {}, info.esperando
          ? `${info.esperando} frase${info.esperando > 1 ? 's' : ''} com vários erros esperam outro dia.`
          : 'Erre a mesma frase duas vezes numa fala e ela entra aqui.')
      ),
    ...fila.map((item, i) => h('div', { class: 'card' },
      h('div', { class: 'nivel-titulo' }, item.pt || 'Frase para repetir'),
      h('span', { class: 'pilula' }, `${i + 1}ª · ${item.n} erro${item.n > 1 ? 's' : ''}`)
    ))
  );
  focarTela();
}

function abrirEspaco() {
  const fila = infoEspaco().fila.slice(0, 6);
  if (!fila.length) return telaEspacos();
  for (const item of fila) marcarEspaco(item.en, item.pt);
  descartarVoz();
  espacoSessao = {
    fila,
    i: 0,
    acertos: 0,
    notas: [],
    erros: [],
    feedback: null,
    quando: '',
    concluido: false,
    fim: null
  };
  pintarEspaco();
}

export function pintarEspaco() {
  if (!espacoSessao || espacoSessao.concluido) return telaEspacos();
  calar();
  limparTela();
  window.scrollTo(0, 0);
  definirTelaAtiva('espaco');
  registrarRota('espaco');
  const item = espacoSessao.fila[espacoSessao.i];
  const campo = campoResposta('Escreva em inglês...');
  app.innerHTML = '';
  const miolo = [
    topoVoltar('🔂 Mais erradas', () => telaEspacos()),
    h('div', { class: 'revisao-sub' }, `Frase ${espacoSessao.i + 1} de ${espacoSessao.fila.length} · ${item.n} erros`),
    h('p', { class: 'sombra-frase' }, item.pt || 'Diga a frase de novo.')
  ];
  if (espacoSessao.feedback) {
    campo.status.textContent = '';
    miolo.push(cartaoTutor(espacoSessao.feedback));
    if (espacoSessao.quando) miolo.push(h('p', { class: 'revisao-sub' }, espacoSessao.quando));
    miolo.push(barraModelo(espacoSessao.feedback.melhor, campo.status));
    miolo.push(campo.status);
    miolo.push(h('button', {
      class: 'btn btn-verde',
      type: 'button',
      onclick() {
        if (espacoSessao.i + 1 >= espacoSessao.fila.length) concluirEspaco();
        else {
          descartarVoz();
          espacoSessao.i++;
          espacoSessao.feedback = null;
          espacoSessao.quando = '';
          pintarEspaco();
        }
      }
    }, espacoSessao.i + 1 >= espacoSessao.fila.length ? 'CONCLUIR' : 'PRÓXIMA'));
  } else {
    miolo.push(barraGravar(campo.status));
    miolo.push(campo.status, campo.mic, campo.entrada);
    const verificar = h('button', { class: 'btn btn-verde', type: 'button', disabled: true }, 'VERIFICAR');
    campo.entrada.addEventListener('input', () => {
      verificar.disabled = !campo.entrada.value.trim();
    });
    const enviar = async () => {
      if (!campo.entrada.value.trim() || espacoSessao.feedback) return;
      await finalizarGravacao();
      const aval = avaliarDeslize(item, campo.entrada.value);
      const dias = aval.ok ? diasAoAcertar(item.caixa, INTERVALOS) : 1;
      revisarDeslize(item.en, aval.ok);
      espacoSessao.notas.push(aval.nota);
      espacoSessao.quando = textoVolta(dias);
      if (aval.ok) {
        espacoSessao.acertos++;
        sons.acerto();
      } else sons.erro();
      espacoSessao.feedback = aval;
      pintarEspaco();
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
  if (!espacoSessao.feedback) campo.entrada.focus();
}

function concluirEspaco() {
  if (!espacoSessao || espacoSessao.concluido) return pintarFim(espacoSessao?.fim);
  const total = espacoSessao.fila.length;
  const nota = fecharNota(espacoSessao.notas);
  const xp = 8 + espacoSessao.acertos * 6;
  const evento = registrarEspaco({
    xp,
    acertos: espacoSessao.acertos,
    respostas: total,
    nota,
    errosFala: [],
    perfeita: false,
    comboMax: 0
  });
  espacoSessao.concluido = true;
  espacoSessao.fim = {
    titulo: 'Revisão feita!',
    sub: 'As certas foram para outro dia',
    nota,
    xp: xp + (evento.bonusMissoes ?? 0),
    evento,
    destino: telaEspacos,
    painel: true,
    resumo: true
  };
  descartarVoz();
  pintarFim(espacoSessao.fim);
}
