// Só áudio, sotaques, desafio do dia e os três minutos.

import { registrarMistura, registrarSotaque, registrarDesafioDia, registrarPasseio, resumoDesafio } from './game.js';
import { sons, falarComLocale, falarTrechos } from './audio.js';
import { faladasDaTrilha } from './hub.js';
import { h } from './util.js';
import { montarPasseio, decidirPasseio, ESPERA_RESPOSTA_MS, falasDaPergunta } from './briefing.js';
import { SOTAQUES as CENAS_SOTAQUE, sotaquePorId, rotuloVoz, avaliarSotaque, textoDesafio, montarDesafio, avaliarDesafio } from './vaga.js';
import { T, app, telaAtiva, intervaloRevisao, timerDeTela, recAtivo, pararReconhecimento, limparTela, registrarRota, voltarTela, diaLocalAgora, focarTela, calar, definirTelaAtiva, definirRecAtivo, definirIntervaloRevisao } from './nucleo.js';
import { campoResposta, cartaoTutor, pintarFim, fecharNota, ligarTeclasDaFala, descartarVoz, finalizarGravacao, barraGravar, barraModelo } from './fala-comum.js';
import { novaCena, concluirCena, pintarCenaFala, listarCena, rotuloCall, formatarMinuto } from './motor-cenas.js';
import { trilhaAberta } from './hub-treinos.js';
import { telaConversa } from './telas-conversa.js';
import { topoVoltar } from './telas-atalhos.js';

export let misturaSessao = null;
export let sotaqueSessao = null;
export let desafioSessao = null;
export let passeioSessao = null;
let passeioGeracao = 0;
let revisaoPrazo = 0;

export function telasDePasseio() {
  return {
    passeio: telaPasseio,
    sotaque: telaSotaques,
    desafio: telaDesafio,
    mistura: telaMisturas
  };
}

export function rotasDePasseio() {
  return {
    mistura: () => (misturaSessao && !misturaSessao.concluido ? pintarMistura() : telaMisturas()),
    sotaque: () => (sotaqueSessao && !sotaqueSessao.concluido ? pintarSotaque() : telaSotaques()),
    desafio: () => (desafioSessao && !desafioSessao.concluido ? pintarDesafio() : telaDesafio()),
    passeio: () => (passeioSessao && !passeioSessao.concluido ? pintarPasseio() : telaPasseio())
  };
}

export function telaPasseio() {
  passeioSessao = null;
  calar();
  limparTela();
  descartarVoz();
  window.scrollTo(0, 0);
  definirTelaAtiva('passeio');
  registrarRota('passeio');
  const cena = montarPasseio(diaLocalAgora());
  app.innerHTML = '';
  app.append(
    topoVoltar('🚶 Só áudio', () => voltarTela(telaConversa)),
    h('p', { class: 'ia-aviso' }, 'O modo só áudio lê a pergunta e espera a resposta. Dá para treinar andando. Se o microfone falhar, escreva e toque em enviar.'),
    h('div', { class: 'card' },
      h('div', { class: 'nivel-titulo' }, cena ? 'Quatro frases' : 'Sem passeio'),
      h('p', {}, cena
        ? 'A pergunta sai em voz alta. O app espera oito segundos. A frase modelo só aparece se a resposta escapar.'
        : 'A data deste aparelho não abriu o passeio.')
    ),
    cena ? h('button', { class: 'btn btn-verde', type: 'button', onclick: abrirPasseio }, 'COMEÇAR') : ''
  );
  focarTela();
}

function abrirPasseio() {
  const cena = montarPasseio(diaLocalAgora());
  if (!cena) return telaPasseio();
  descartarVoz();
  passeioSessao = {
    cena,
    i: 0,
    acertos: 0,
    notas: [],
    erros: [],
    feedback: null,
    pulou: false,
    falaRetorno: '',
    falaLang: 'en-US',
    fase: 'lendo',
    concluido: false,
    fim: null
  };
  pintarPasseio();
}

function textoPasseio(sessao) {
  if (sessao.fase === 'lendo') return 'Lendo a pergunta.';
  if (sessao.fase === 'esperando') return 'Sua vez. Pode falar.';
  if (sessao.pulou) return 'Sem resposta. Próxima.';
  if (sessao.feedback?.ok && !sessao.feedback.quase) return 'Boa.';
  return 'Ouça de novo.';
}

function sairPasseio() {
  passeioGeracao += 1;
  passeioSessao = null;
  calar();
  pararReconhecimento();
  voltarTela(telaConversa);
}

function entregarPasseio(geracao, texto) {
  if (geracao !== passeioGeracao || telaAtiva !== 'passeio') return;
  const sessao = passeioSessao;
  if (!sessao || sessao.fase === 'feedback' || sessao.concluido) return;
  const rodada = sessao.cena.rodadas[sessao.i];
  const decidir = decidirPasseio(texto, rodada);
  if (decidir.seguiu && decidir.aval) {
    sessao.notas.push(decidir.aval.nota);
    if (decidir.aval.ok) sessao.acertos += 1;
    else sessao.erros.push({ en: decidir.aval.melhor, pt: rodada.missao });
    if (decidir.aval.ok) sons.acerto();
    else sons.erro();
  }
  sessao.feedback = decidir.aval;
  sessao.pulou = !decidir.seguiu;
  sessao.falaRetorno = decidir.falar;
  sessao.falaLang = decidir.lang;
  sessao.fase = 'feedback';
  pintarPasseio();
}

function avancarPasseio(geracao) {
  if (geracao !== passeioGeracao || telaAtiva !== 'passeio') return;
  const sessao = passeioSessao;
  if (!sessao || sessao.fase !== 'feedback' || sessao.concluido) return;
  if (sessao.i + 1 >= sessao.cena.rodadas.length) {
    fecharPasseio();
    return;
  }
  sessao.i += 1;
  sessao.fase = 'lendo';
  sessao.feedback = null;
  sessao.pulou = false;
  pintarPasseio();
}

function fecharPasseio() {
  if (!passeioSessao || passeioSessao.concluido) return;
  const respostas = passeioSessao.notas.length;
  const acertos = passeioSessao.acertos;
  if (!respostas) {
    passeioSessao.concluido = true;
    passeioSessao.fim = {
      titulo: 'Passeio parado',
      sub: 'Nenhuma frase enviada.',
      nota: 0,
      xp: 0,
      evento: { badges: [], bonusMissoes: 0 },
      destino: telaPasseio,
      painel: false,
      resumo: false
    };
    descartarVoz();
    pintarFim(passeioSessao.fim);
    return;
  }
  const nota = fecharNota(passeioSessao.notas);
  const xp = 10 + acertos * 8;
  const evento = registrarPasseio({
    xp,
    acertos,
    respostas,
    nota,
    errosFala: passeioSessao.erros,
    perfeita: false,
    comboMax: 0
  });
  passeioSessao.concluido = true;
  passeioSessao.fim = {
    titulo: 'Passeio feito!',
    sub: `${acertos} de ${respostas}`,
    nota,
    xp: xp + (evento.bonusMissoes ?? 0),
    evento,
    destino: telaPasseio,
    painel: true,
    resumo: true
  };
  descartarVoz();
  pintarFim(passeioSessao.fim);
}

function escutarPasseio(geracao, entrada) {
  if (geracao !== passeioGeracao || telaAtiva !== 'passeio') return;
  if (!passeioSessao || passeioSessao.fase !== 'esperando') return;
  const Reconhecedor = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (Reconhecedor) {
    pararReconhecimento();
    let rec = null;
    try {
      rec = new Reconhecedor();
    } catch {
      rec = null;
    }
    if (rec) {
      definirRecAtivo(rec);
      rec.lang = 'en-US';
      rec.maxAlternatives = 1;
      rec.interimResults = false;
      rec.onresult = ev => {
        if (geracao !== passeioGeracao || telaAtiva !== 'passeio') return;
        if (!passeioSessao || passeioSessao.fase !== 'esperando') return;
        const ouvido = ev.results?.[0]?.[0]?.transcript || '';
        if (!String(ouvido).trim()) return;
        entregarPasseio(geracao, ouvido);
      };
      rec.onerror = () => {
        if (recAtivo === rec) definirRecAtivo(null);
      };
      rec.onend = () => {
        if (recAtivo === rec) definirRecAtivo(null);
      };
      try {
        rec.start();
      } catch {
        if (recAtivo === rec) definirRecAtivo(null);
      }
    }
  }
  timerDeTela(() => {
    if (geracao !== passeioGeracao || telaAtiva !== 'passeio') return;
    if (!passeioSessao || passeioSessao.fase !== 'esperando') return;
    entregarPasseio(geracao, entrada.value.trim());
  }, ESPERA_RESPOSTA_MS);
}

function lerPergunta(geracao, rodada) {
  const seguir = () => {
    timerDeTela(() => {
      if (geracao !== passeioGeracao || telaAtiva !== 'passeio') return;
      if (!passeioSessao || passeioSessao.fase !== 'lendo') return;
      passeioSessao.fase = 'esperando';
      pintarPasseio();
    }, 0);
  };
  const falou = falarTrechos(falasDaPergunta(rodada), seguir);
  timerDeTela(() => {
    if (geracao !== passeioGeracao || telaAtiva !== 'passeio') return;
    if (!passeioSessao || passeioSessao.fase !== 'lendo') return;
    passeioSessao.fase = 'esperando';
    pintarPasseio();
  }, falou ? 4000 : 0);
}

export function pintarPasseio() {
  const sessao = passeioSessao;
  if (!sessao || sessao.concluido) return telaPasseio();
  passeioGeracao += 1;
  const geracao = passeioGeracao;
  calar();
  limparTela();
  window.scrollTo(0, 0);
  definirTelaAtiva('passeio');
  registrarRota('passeio');
  const cena = sessao.cena;
  const rodada = cena.rodadas[sessao.i];
  const campo = campoResposta('Escreva em inglês...');
  campo.status.textContent = 'Escreva se quiser. Enviar corrige na hora.';
  app.innerHTML = '';
  const miolo = [
    topoVoltar(cena.emoji + ' ' + cena.titulo, sairPasseio),
    h('p', { class: 'passeio-status', role: 'status' }, textoPasseio(sessao)),
    h('div', { class: 'revisao-sub' }, `Frase ${sessao.i + 1} de ${cena.rodadas.length}`),
    h('p', { class: 'sombra-frase', lang: 'en' }, rodada.npc.en),
    h('p', {}, rodada.missao)
  ];
  if (sessao.fase === 'feedback') {
    if (sessao.feedback) miolo.push(cartaoTutor(sessao.feedback));
    miolo.push(h('button', {
      class: 'btn btn-verde',
      type: 'button',
      onclick: () => avancarPasseio(geracao)
    }, sessao.i + 1 >= cena.rodadas.length ? 'CONCLUIR' : 'PRÓXIMA'));
    timerDeTela(() => {
      falarTrechos([{ texto: sessao.falaRetorno, lang: sessao.falaLang }], () => {});
    }, 280);
    timerDeTela(() => avancarPasseio(geracao), 2500);
  } else {
    miolo.push(campo.status, campo.entrada);
    const enviar = h('button', { class: 'btn btn-verde', type: 'button', disabled: true }, 'ENVIAR');
    campo.entrada.addEventListener('input', () => {
      enviar.disabled = !campo.entrada.value.trim();
    });
    const mandar = () => {
      const texto = campo.entrada.value.trim();
      if (!texto || sessao.fase === 'feedback') return;
      entregarPasseio(geracao, texto);
    };
    campo.entrada.addEventListener('keydown', e => {
      if (e.key === 'Enter') mandar();
    });
    enviar.addEventListener('click', mandar);
    miolo.push(enviar);
    if (sessao.fase === 'lendo') timerDeTela(() => lerPergunta(geracao, rodada), 280);
    else timerDeTela(() => escutarPasseio(geracao, campo.entrada), 280);
  }
  app.append(h('div', {}, miolo));
  ligarTeclasDaFala();
  focarTela();
}

export function telaSotaques() {
  listarCena(
    'sotaque',
    '🎧 Sotaques',
    'Ouça a voz do aparelho e escreva a frase. Americano, britânico e indiano. A frase modelo só aparece depois.',
    CENAS_SOTAQUE,
    abrirSotaque,
    valor => { sotaqueSessao = valor; }
  );
}

function abrirSotaque(id) {
  const cena = sotaquePorId(id);
  if (!cena) return telaSotaques();
  descartarVoz();
  sotaqueSessao = novaCena(cena);
  pintarSotaque();
}

export function pintarSotaque() {
  const sessao = sotaqueSessao;
  if (!sessao || sessao.concluido) return telaSotaques();
  calar();
  limparTela();
  window.scrollTo(0, 0);
  definirTelaAtiva('sotaque');
  registrarRota('sotaque');
  const cena = sessao.cena;
  const rodada = cena.rodadas[sessao.i];
  const campo = campoResposta('Escreva em inglês...');
  const statusVoz = h('p', { class: 'ia-aviso', role: 'status' }, '');
  const ouvir = () => {
    const resultado = falarComLocale(rodada.melhor, cena.locale);
    statusVoz.textContent = rotuloVoz(resultado, cena.locale);
  };
  app.innerHTML = '';
  const miolo = [
    topoVoltar(cena.emoji + ' ' + cena.titulo, telaSotaques),
    h('div', { class: 'revisao-sub' }, rotuloCall(sessao)),
    h('p', { class: 'sombra-frase' }, rodada.missao),
    h('div', { class: 'pilula' }, cena.locale),
    statusVoz
  ];
  if (sessao.feedback) {
    miolo.push(cartaoTutor(sessao.feedback));
    miolo.push(barraModelo(sessao.feedback.melhor, campo.status));
    miolo.push(h('button', {
      class: 'btn btn-verde',
      type: 'button',
      onclick() {
        if (sessao.i + 1 >= cena.rodadas.length) {
          concluirCena(sessao, registrarSotaque, {
            xpBase: 10,
            xpAcerto: 8,
            titulo: 'Sotaque ouvido!',
            destino: telaSotaques
          });
        } else {
          descartarVoz();
          sessao.i++;
          sessao.feedback = null;
          pintarSotaque();
        }
      }
    }, sessao.i + 1 >= cena.rodadas.length ? 'CONCLUIR' : 'PRÓXIMA'));
  } else {
    miolo.push(h('button', { class: 'btn btn-branco', type: 'button', onclick: ouvir }, 'OUVIR'));
    miolo.push(barraGravar(campo.status));
    miolo.push(campo.status, campo.mic, campo.entrada);
    const verificar = h('button', { class: 'btn btn-verde', type: 'button', disabled: true }, 'VERIFICAR');
    campo.entrada.addEventListener('input', () => {
      verificar.disabled = !campo.entrada.value.trim();
    });
    const enviar = async () => {
      if (!campo.entrada.value.trim() || sessao.feedback) return;
      await finalizarGravacao();
      const aval = avaliarSotaque(rodada, campo.entrada.value);
      sessao.notas.push(aval.nota);
      if (aval.ok) {
        sessao.acertos++;
        sons.acerto();
      } else {
        sons.erro();
        sessao.erros.push({ en: aval.melhor, pt: rodada.missao });
      }
      sessao.feedback = aval;
      pintarSotaque();
    };
    campo.entrada.addEventListener('keydown', e => {
      if (e.key === 'Enter') enviar();
    });
    verificar.addEventListener('click', () => { enviar(); });
    miolo.push(verificar);
    timerDeTela(ouvir, 280);
  }
  app.append(h('div', {}, miolo));
  ligarTeclasDaFala();
  focarTela();
  if (!sessao.feedback) campo.entrada.focus();
}

export function telaDesafio() {
  desafioSessao = null;
  calar();
  limparTela();
  descartarVoz();
  window.scrollTo(0, 0);
  definirTelaAtiva('desafio');
  registrarRota('desafio');
  const resumo = resumoDesafio(diaLocalAgora());
  app.innerHTML = '';
  app.append(
    topoVoltar('📅 Desafio do dia', () => voltarTela(telaConversa)),
    h('p', { class: 'ia-aviso' }, textoDesafio(resumo) + ' A frase modelo só aparece depois. Recorde: ' + resumo.recorde + '.'),
    h('button', { class: 'btn btn-verde', type: 'button', onclick: abrirDesafio }, resumo.feito ? 'REPETIR' : 'COMEÇAR')
  );
  focarTela();
}

function abrirDesafio() {
  const resumo = resumoDesafio(diaLocalAgora());
  const cena = montarDesafio(diaLocalAgora(), resumo.entrando);
  if (!cena) return telaDesafio();
  descartarVoz();
  desafioSessao = novaCena(cena);
  pintarDesafio();
}

export function pintarDesafio() {
  pintarCenaFala(desafioSessao, {
    rota: 'desafio',
    aoLista: telaDesafio,
    repintar: pintarDesafio,
    avaliar: avaliarDesafio,
    rotulo: rotuloCall,
    aoConcluir: () => concluirCena(desafioSessao, registrarDesafioDia, {
      xpBase: 10,
      xpAcerto: 8,
      titulo: 'Dia feito!',
      destino: telaDesafio
    })
  });
}

export function telaMisturas() {
  misturaSessao = null;
  revisaoPrazo = 0;
  calar();
  limparTela();
  descartarVoz();
  window.scrollTo(0, 0);
  definirTelaAtiva('mistura');
  registrarRota('mistura');
  const n = faladasDaTrilha(T.catalogoFaladas(), trilhaAberta()).length;
  app.innerHTML = '';
  app.append(
    topoVoltar('⏱️ Três minutos', () => voltarTela(telaConversa)),
    h('p', { class: 'ia-aviso' }, `Um relógio de 3 minutos mistura ${n} frases dos treinos. A frase modelo só aparece depois. O tempo não envia sozinho.`),
    h('button', { class: 'btn btn-verde', type: 'button', onclick: abrirMistura }, 'COMEÇAR')
  );
  focarTela();
}

function abrirMistura() {
  const passos = T.montarRevisao(faladasDaTrilha(T.catalogoFaladas(), trilhaAberta()), diaLocalAgora(), 8);
  if (!passos.length) return telaMisturas();
  descartarVoz();
  misturaSessao = novaCena({
    id: 'misto',
    titulo: 'Três minutos',
    emoji: '⏱️',
    nivel: 'misto',
    onde: 'Frases dos treinos',
    rodadas: passos
  });
  revisaoPrazo = Date.now() + T.SEGUNDOS_REVISAO * 1000;
  pintarMistura();
}

function fecharRevisao() {
  if (!misturaSessao || misturaSessao.concluido) return;
  clearInterval(intervaloRevisao);
  definirIntervaloRevisao(null);
  const respostas = misturaSessao.notas.length;
  const acertos = misturaSessao.acertos;
  if (!respostas) {
    misturaSessao.concluido = true;
    misturaSessao.fim = {
      titulo: 'O tempo acabou',
      sub: 'Nenhuma frase enviada.',
      nota: 0,
      xp: 0,
      evento: { badges: [], bonusMissoes: 0 },
      destino: telaMisturas,
      painel: false,
      resumo: false
    };
    descartarVoz();
    pintarFim(misturaSessao.fim);
    return;
  }
  const nota = fecharNota(misturaSessao.notas);
  const xp = 6 + acertos * 4;
  const evento = registrarMistura({
    xp,
    acertos,
    respostas,
    nota,
    errosFala: misturaSessao.erros,
    perfeita: false,
    comboMax: 0
  });
  misturaSessao.concluido = true;
  misturaSessao.fim = {
    titulo: 'Três minutos feitos!',
    sub: `${acertos} de ${respostas}`,
    nota,
    xp: xp + (evento.bonusMissoes ?? 0),
    evento,
    destino: telaMisturas,
    painel: true,
    resumo: true
  };
  descartarVoz();
  pintarFim(misturaSessao.fim);
}

function ligarCronometroRevisao() {
  clearInterval(intervaloRevisao);
  definirIntervaloRevisao(null);
  const el = document.querySelector('[data-cronometro-revisao]');
  const restaDe = () => Math.max(0, Math.ceil((revisaoPrazo - Date.now()) / 1000));
  const pintar = () => {
    if (el) el.textContent = formatarMinuto(restaDe());
  };
  pintar();
  if (restaDe() <= 0) {
    if (misturaSessao && !misturaSessao.feedback && !misturaSessao.concluido) fecharRevisao();
    return;
  }
  definirIntervaloRevisao(setInterval(() => {
    if (restaDe() > 0) {
      pintar();
      return;
    }
    clearInterval(intervaloRevisao);
    definirIntervaloRevisao(null);
    pintar();
    if (!misturaSessao || misturaSessao.concluido || misturaSessao.feedback) return;
    fecharRevisao();
  }, 1000));
}

export function pintarMistura() {
  pintarCenaFala(misturaSessao, {
    rota: 'mistura',
    aoLista: telaMisturas,
    repintar: pintarMistura,
    avaliar: T.avaliarRevisao,
    rotulo: rotuloCall,
    aoConcluir: fecharRevisao
  });
  if (!misturaSessao || misturaSessao.concluido) return;
  const ancora = app.querySelector('.revisao-sub');
  if (ancora) {
    const relogio = h('div', {
      class: 'cronometro-demo',
      'data-cronometro-revisao': '1',
      role: 'timer',
      'aria-label': 'Tempo da revisão',
      'aria-live': 'off'
    }, '');
    ancora.after(
      relogio,
      h('p', { class: 'ia-aviso' }, 'Quando zerar, o que está no campo não é enviado.')
    );
  }
  ligarCronometroRevisao();
}
