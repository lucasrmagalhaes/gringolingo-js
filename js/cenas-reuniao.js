// Cenas de reunião e entrevista, do relato ao STAR.

import { estado, registrarRelato, registrarCortesia, registrarAquecer, registrarDemo, registrarPrazo, registrarStar, registrarDecisao, registrarPar, registrarPlantao, registrarRetro, registrarChegada, registrarLigacao, registrarEstimativa, registrarConsenso, registrarAtendimento, registrarRequisito, registrarMetrica, registrarAprendizado } from './game.js';
import { preferirNivel } from './fluencia.js';
import { h } from './util.js';
import { RELATOS, relatoPorId, avaliarRelato, CORTESIAS, cortesiaPorId, avaliarCortesia, AQUECIMENTOS, aquecerPorId, avaliarAquecer } from './call.js';
import { DECISOES, decisaoPorId, avaliarDecisao, PARES, parPorId, avaliarPar, INCIDENTES, incidentePorId, avaliarIncidente } from './plantao.js';
import { ESTIMATIVAS, estimativaPorId, avaliarEstimativa, CONSENSOS, consensoPorId, avaliarConsenso, ATENDIMENTOS, atendimentoPorId, avaliarAtendimento } from './cotidiano.js';
import { REQUISITOS, requisitoPorId, avaliarRequisito, METRICAS, metricaPorId, avaliarMetrica, APRENDIZADOS, aprendizadoPorId, avaliarAprendizado } from './briefing.js';
import { RETROS, retroPorId, avaliarRetro, CHEGADAS, chegadaPorId, avaliarChegada, LIGACOES, ligacaoPorId, avaliarLigacao } from './discurso.js';
import { DEMOS, demoPorId, avaliarDemo, PRAZOS, prazoPorId, avaliarPrazo, STARS, starPorId, avaliarStar } from './palco.js';
import { app, limparTela, registrarRota, voltarTela, focarTela, calar, definirTelaAtiva } from './nucleo.js';
import { cartaoComNivel, descartarVoz } from './fala-comum.js';
import { subCena, listarCena, abrirCenaLista, pintarCenaLista, telaListaFala } from './motor-cenas.js';
import { telaConversa } from './telas-conversa.js';
import { topoVoltar } from './telas-atalhos.js';

export let relatoSessao = null;
export let cortesiaSessao = null;
export let aquecerSessao = null;
export let demoSessao = null;
export let prazoSessao = null;
export let starSessao = null;
export let decisaoSessao = null;
export let parSessao = null;
export let plantaoSessao = null;
export let retroSessao = null;
export let chegadaSessao = null;
export let ligacaoSessao = null;
export let estimativaSessao = null;
export let consensoSessao = null;
export let atendimentoSessao = null;
export let requisitoSessao = null;
export let metricaSessao = null;
export let aprendizadoSessao = null;

export function telasDeReuniao() {
  return {
    requisito: telaRequisitos,
    metrica: telaMetricas,
    aprendizado: telaAprendizados,
    estimativa: telaEstimativas,
    consenso: telaConsensos,
    retro: telaRetros,
    chegada: telaChegadas,
    ligacao: telaLigacoes,
    decisao: telaDecisoes,
    par: telaPares,
    plantao: telaPlantoes,
    demo: telaDemos,
    prazo: telaPrazos,
    relato: telaRelatos,
    cortesia: telaCortesias,
    aquecer: telaAquecer,
    star: telaStars,
    atendimento: telaAtendimentos
  };
}

export function rotasDeReuniao() {
  return {
    relato: () => (relatoSessao && !relatoSessao.concluido ? pintarRelato() : telaRelatos()),
    cortesia: () => (cortesiaSessao && !cortesiaSessao.concluido ? pintarCortesia() : telaCortesias()),
    aquecer: () => (aquecerSessao && !aquecerSessao.concluido ? pintarAquecer() : telaAquecer()),
    demo: () => (demoSessao && !demoSessao.concluido ? pintarDemo() : telaDemos()),
    prazo: () => (prazoSessao && !prazoSessao.concluido ? pintarPrazo() : telaPrazos()),
    star: () => (starSessao && !starSessao.concluido ? pintarStar() : telaStars()),
    decisao: () => (decisaoSessao && !decisaoSessao.concluido ? pintarDecisao() : telaDecisoes()),
    par: () => (parSessao && !parSessao.concluido ? pintarPar() : telaPares()),
    plantao: () => (plantaoSessao && !plantaoSessao.concluido ? pintarPlantao() : telaPlantoes()),
    retro: () => (retroSessao && !retroSessao.concluido ? pintarRetro() : telaRetros()),
    chegada: () => (chegadaSessao && !chegadaSessao.concluido ? pintarChegada() : telaChegadas()),
    ligacao: () => (ligacaoSessao && !ligacaoSessao.concluido ? pintarLigacao() : telaLigacoes()),
    estimativa: () => (estimativaSessao && !estimativaSessao.concluido ? pintarEstimativa() : telaEstimativas()),
    consenso: () => (consensoSessao && !consensoSessao.concluido ? pintarConsenso() : telaConsensos()),
    atendimento: () => (atendimentoSessao && !atendimentoSessao.concluido ? pintarAtendimento() : telaAtendimentos()),
    requisito: () => (requisitoSessao && !requisitoSessao.concluido ? pintarRequisito() : telaRequisitos()),
    metrica: () => (metricaSessao && !metricaSessao.concluido ? pintarMetrica() : telaMetricas()),
    aprendizado: () => (aprendizadoSessao && !aprendizadoSessao.concluido ? pintarAprendizado() : telaAprendizados())
  };
}

export function telaRelatos() {
  calar();
  limparTela();
  descartarVoz();
  window.scrollTo(0, 0);
  definirTelaAtiva('relato');
  registrarRota('relato');
  relatoSessao = null;
  const lista = preferirNivel(RELATOS, estado.nivelFala);
  app.innerHTML = '';
  app.append(
    topoVoltar('🐛 Relatar um bug', () => voltarTela(telaConversa)),
    h('p', { class: 'ia-aviso' }, 'Três falas, nesta ordem: como repetir, a causa e a correção. A frase modelo só aparece depois.'),
    ...lista.map(c => cartaoComNivel(c, c.onde, () => abrirRelato(c.id)))
  );
  focarTela();
}

function abrirRelato(id) {
  abrirCenaLista(id, relatoPorId, cena => { relatoSessao = cena; }, pintarRelato, telaRelatos);
}

export function pintarRelato() {
  pintarCenaLista(relatoSessao, {
    rota: 'relato',
    aoLista: telaRelatos,
    repintar: pintarRelato,
    avaliar: avaliarRelato,
    registrar: registrarRelato,
    tituloFim: 'Bug relatado!'
  });
}

export function telaCortesias() {
  calar();
  limparTela();
  descartarVoz();
  window.scrollTo(0, 0);
  definirTelaAtiva('cortesia');
  registrarRota('cortesia');
  cortesiaSessao = null;
  const lista = preferirNivel(CORTESIAS, estado.nivelFala);
  app.innerHTML = '';
  app.append(
    topoVoltar('🙏 Review com educação', () => voltarTela(telaConversa)),
    h('p', { class: 'ia-aviso' }, 'Primeiro você comenta. Depois agradece um comentário. A frase modelo só aparece depois.'),
    ...lista.map(c => cartaoComNivel(c, c.onde, () => abrirCortesia(c.id)))
  );
  focarTela();
}

function abrirCortesia(id) {
  abrirCenaLista(id, cortesiaPorId, cena => { cortesiaSessao = cena; }, pintarCortesia, telaCortesias);
}

export function pintarCortesia() {
  pintarCenaLista(cortesiaSessao, {
    rota: 'cortesia',
    aoLista: telaCortesias,
    repintar: pintarCortesia,
    avaliar: avaliarCortesia,
    registrar: registrarCortesia,
    tituloFim: 'Review educado!'
  });
}

export function telaAquecer() {
  calar();
  limparTela();
  descartarVoz();
  window.scrollTo(0, 0);
  definirTelaAtiva('aquecer');
  registrarRota('aquecer');
  aquecerSessao = null;
  const lista = preferirNivel(AQUECIMENTOS, estado.nivelFala);
  app.innerHTML = '';
  app.append(
    topoVoltar('☕ Antes da reunião', () => voltarTela(telaConversa)),
    h('p', { class: 'ia-aviso' }, 'Um papo curto de fim de semana, clima ou viagem. Duas falas, e a frase modelo só aparece depois.'),
    ...lista.map(c => cartaoComNivel(c, c.onde, () => abrirAquecer(c.id)))
  );
  focarTela();
}

function abrirAquecer(id) {
  abrirCenaLista(id, aquecerPorId, cena => { aquecerSessao = cena; }, pintarAquecer, telaAquecer);
}

export function pintarAquecer() {
  pintarCenaLista(aquecerSessao, {
    rota: 'aquecer',
    aoLista: telaAquecer,
    repintar: pintarAquecer,
    avaliar: avaliarAquecer,
    registrar: registrarAquecer,
    tituloFim: 'Papo feito!'
  });
}

export function telaDecisoes() {
  listarCena(
    'decisao',
    '🏗️ Decisão técnica',
    subCena('a escolha e a troca. We went with e the trade-off'),
    DECISOES,
    abrirDecisao,
    valor => { decisaoSessao = valor; }
  );
}

function abrirDecisao(id) {
  abrirCenaLista(id, decisaoPorId, cena => { decisaoSessao = cena; }, pintarDecisao, telaDecisoes);
}

export function pintarDecisao() {
  pintarCenaLista(decisaoSessao, {
    rota: 'decisao',
    aoLista: telaDecisoes,
    repintar: pintarDecisao,
    avaliar: avaliarDecisao,
    registrar: registrarDecisao,
    tituloFim: 'Decisão explicada!'
  });
}

export function telaPares() {
  listarCena(
    'par',
    '👥 Pair',
    'Narre o que você está fazendo e peça ajuda. A frase modelo só aparece depois.',
    PARES,
    abrirPar,
    valor => { parSessao = valor; }
  );
}

function abrirPar(id) {
  abrirCenaLista(id, parPorId, cena => { parSessao = cena; }, pintarPar, telaPares);
}

export function pintarPar() {
  pintarCenaLista(parSessao, {
    rota: 'par',
    aoLista: telaPares,
    repintar: pintarPar,
    avaliar: avaliarPar,
    registrar: registrarPar,
    tituloFim: 'Ajuda pedida!'
  });
}

export function telaPlantoes() {
  listarCena(
    'plantao',
    '🚨 Plantão',
    'Três falas: status, desculpa e o próximo passo. A frase modelo só aparece depois.',
    INCIDENTES,
    abrirPlantao,
    valor => { plantaoSessao = valor; }
  );
}

function abrirPlantao(id) {
  abrirCenaLista(id, incidentePorId, cena => { plantaoSessao = cena; }, pintarPlantao, telaPlantoes);
}

export function pintarPlantao() {
  pintarCenaLista(plantaoSessao, {
    rota: 'plantao',
    aoLista: telaPlantoes,
    repintar: pintarPlantao,
    avaliar: avaliarIncidente,
    registrar: registrarPlantao,
    tituloFim: 'Plantão encerrado!'
  });
}

export function telaEstimativas() {
  listarCena(
    'estimativa',
    '⏳ Estimativa',
    subCena('o prazo e a dúvida. It should take about e I am not sure yet'),
    ESTIMATIVAS,
    abrirEstimativa,
    valor => { estimativaSessao = valor; }
  );
}

function abrirEstimativa(id) {
  abrirCenaLista(id, estimativaPorId, cena => { estimativaSessao = cena; }, pintarEstimativa, telaEstimativas);
}

export function pintarEstimativa() {
  pintarCenaLista(estimativaSessao, {
    rota: 'estimativa',
    aoLista: telaEstimativas,
    repintar: pintarEstimativa,
    avaliar: avaliarEstimativa,
    registrar: registrarEstimativa,
    tituloFim: 'Prazo dito!'
  });
}

export function telaConsensos() {
  listarCena(
    'consenso',
    '⚖️ Consenso',
    subCena('discorde e proponha um meio-termo'),
    CONSENSOS,
    abrirConsenso,
    valor => { consensoSessao = valor; }
  );
}

function abrirConsenso(id) {
  abrirCenaLista(id, consensoPorId, cena => { consensoSessao = cena; }, pintarConsenso, telaConsensos);
}

export function pintarConsenso() {
  pintarCenaLista(consensoSessao, {
    rota: 'consenso',
    aoLista: telaConsensos,
    repintar: pintarConsenso,
    avaliar: avaliarConsenso,
    registrar: registrarConsenso,
    tituloFim: 'Meio-termo feito!'
  });
}

export function telaAtendimentos() {
  listarCena(
    'atendimento',
    '📞 Atendimento',
    'Três falas no telefone: o problema, o detalhe e o pedido. A frase modelo só aparece depois.',
    ATENDIMENTOS,
    abrirAtendimento,
    valor => { atendimentoSessao = valor; }
  );
}

function abrirAtendimento(id) {
  abrirCenaLista(id, atendimentoPorId, cena => { atendimentoSessao = cena; }, pintarAtendimento, telaAtendimentos);
}

export function pintarAtendimento() {
  pintarCenaLista(atendimentoSessao, {
    rota: 'atendimento',
    aoLista: telaAtendimentos,
    repintar: pintarAtendimento,
    avaliar: avaliarAtendimento,
    registrar: registrarAtendimento,
    tituloFim: 'Ligação feita!'
  });
}

export function telaRequisitos() {
  listarCena(
    'requisito',
    '🗒️ Requisitos',
    'Pergunta de descoberta e depois a confirmação. A frase modelo só aparece depois.',
    REQUISITOS,
    abrirRequisito,
    valor => { requisitoSessao = valor; }
  );
}

function abrirRequisito(id) {
  abrirCenaLista(id, requisitoPorId, cena => { requisitoSessao = cena; }, pintarRequisito, telaRequisitos);
}

export function pintarRequisito() {
  pintarCenaLista(requisitoSessao, {
    rota: 'requisito',
    aoLista: telaRequisitos,
    repintar: pintarRequisito,
    avaliar: avaliarRequisito,
    registrar: registrarRequisito,
    tituloFim: 'Requisito dito!'
  });
}

export function telaMetricas() {
  listarCena(
    'metrica',
    '📈 Métricas',
    'Números, porcentagens e crescimento. A frase modelo só aparece depois.',
    METRICAS,
    abrirMetrica,
    valor => { metricaSessao = valor; }
  );
}

function abrirMetrica(id) {
  abrirCenaLista(id, metricaPorId, cena => { metricaSessao = cena; }, pintarMetrica, telaMetricas);
}

export function pintarMetrica() {
  pintarCenaLista(metricaSessao, {
    rota: 'metrica',
    aoLista: telaMetricas,
    repintar: pintarMetrica,
    avaliar: avaliarMetrica,
    registrar: registrarMetrica,
    tituloFim: 'Métrica dita!'
  });
}

export function telaAprendizados() {
  listarCena(
    'aprendizado',
    '📖 Um erro',
    'O erro, o efeito e a lição. A frase modelo só aparece depois.',
    APRENDIZADOS,
    abrirAprendizado,
    valor => { aprendizadoSessao = valor; }
  );
}

function abrirAprendizado(id) {
  abrirCenaLista(id, aprendizadoPorId, cena => { aprendizadoSessao = cena; }, pintarAprendizado, telaAprendizados);
}

export function pintarAprendizado() {
  pintarCenaLista(aprendizadoSessao, {
    rota: 'aprendizado',
    aoLista: telaAprendizados,
    repintar: pintarAprendizado,
    avaliar: avaliarAprendizado,
    registrar: registrarAprendizado,
    tituloFim: 'Lição contada!'
  });
}

export function telaRetros() {
  listarCena(
    'retro',
    '🔄 Retrospectiva',
    'Três falas: o que foi bem, o que melhorar e a ação. A frase modelo só aparece depois.',
    RETROS,
    abrirRetro,
    valor => { retroSessao = valor; }
  );
}

function abrirRetro(id) {
  abrirCenaLista(id, retroPorId, cena => { retroSessao = cena; }, pintarRetro, telaRetros);
}

export function pintarRetro() {
  pintarCenaLista(retroSessao, {
    rota: 'retro',
    aoLista: telaRetros,
    repintar: pintarRetro,
    avaliar: avaliarRetro,
    registrar: registrarRetro,
    tituloFim: 'Retro fechada!'
  });
}

export function telaChegadas() {
  listarCena(
    'chegada',
    '🧭 Onboarding',
    'Três falas: o projeto, o fluxo e a primeira tarefa. A frase modelo só aparece depois.',
    CHEGADAS,
    abrirChegada,
    valor => { chegadaSessao = valor; }
  );
}

function abrirChegada(id) {
  abrirCenaLista(id, chegadaPorId, cena => { chegadaSessao = cena; }, pintarChegada, telaChegadas);
}

export function pintarChegada() {
  pintarCenaLista(chegadaSessao, {
    rota: 'chegada',
    aoLista: telaChegadas,
    repintar: pintarChegada,
    avaliar: avaliarChegada,
    registrar: registrarChegada,
    tituloFim: 'Boas-vindas feitas!'
  });
}

export function telaLigacoes() {
  listarCena(
    'ligacao',
    '🔗 Conectores',
    subCena('o fato e a ligação. However, on the other hand ou that said'),
    LIGACOES,
    abrirLigacao,
    valor => { ligacaoSessao = valor; }
  );
}

function abrirLigacao(id) {
  abrirCenaLista(id, ligacaoPorId, cena => { ligacaoSessao = cena; }, pintarLigacao, telaLigacoes);
}

export function pintarLigacao() {
  pintarCenaLista(ligacaoSessao, {
    rota: 'ligacao',
    aoLista: telaLigacoes,
    repintar: pintarLigacao,
    avaliar: avaliarLigacao,
    registrar: registrarLigacao,
    tituloFim: 'Ideias ligadas!'
  });
}

export function telaDemos() {
  listarCena(
    'demo',
    '🎬 Demo de produto',
    'Um minuto para apresentar a feature. Depois, duas perguntas da plateia. A frase modelo só aparece depois.',
    DEMOS,
    abrirDemo,
    valor => { demoSessao = valor; }
  );
}

function abrirDemo(id) {
  abrirCenaLista(id, demoPorId, cena => { demoSessao = cena; }, pintarDemo, telaDemos);
}

export function pintarDemo() {
  pintarCenaLista(demoSessao, {
    rota: 'demo',
    aoLista: telaDemos,
    repintar: pintarDemo,
    avaliar: avaliarDemo,
    registrar: registrarDemo,
    tituloFim: 'Demo feita!'
  });
}

export function telaPrazos() {
  prazoSessao = null;
  telaListaFala(
    'prazo',
    '📌 Prazo e escopo',
    "Sugira um corte e peça outra data. I'd suggest e Could we. A frase modelo só aparece depois.",
    preferirNivel(PRAZOS, estado.nivelFala),
    abrirPrazo
  );
}

function abrirPrazo(id) {
  abrirCenaLista(id, prazoPorId, cena => { prazoSessao = cena; }, pintarPrazo, telaPrazos);
}

export function pintarPrazo() {
  pintarCenaLista(prazoSessao, {
    rota: 'prazo',
    aoLista: telaPrazos,
    repintar: pintarPrazo,
    avaliar: avaliarPrazo,
    registrar: registrarPrazo,
    tituloFim: 'Prazo combinado!'
  });
}

export function telaStars() {
  listarCena(
    'star',
    '⭐ Entrevista STAR',
    'Quatro falas: situação, tarefa, ação e resultado. A frase modelo só aparece depois.',
    STARS,
    abrirStar,
    valor => { starSessao = valor; }
  );
}

function abrirStar(id) {
  abrirCenaLista(id, starPorId, cena => { starSessao = cena; }, pintarStar, telaStars);
}

export function pintarStar() {
  pintarCenaLista(starSessao, {
    rota: 'star',
    aoLista: telaStars,
    repintar: pintarStar,
    avaliar: avaliarStar,
    registrar: registrarStar,
    tituloFim: 'Caso contado!'
  });
}
