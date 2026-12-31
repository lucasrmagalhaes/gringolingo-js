// Cenas da sprint, do time e das mensagens, da sprint ao elevador.

import { registrarSprint, registrarSeguro, registrarMeetup, registrarRodada, registrarMigra, registrarEstreia, registrarPoker, registrarLeigo, registrarRecruta, registrarCulpa, registrarRaio, registrarOferta, registrarPedido, registrarCobertura, registrarLoom, registrarGrafico, registrarHandoff, registrarElevador } from './game.js';
import { PEDIDOS, pedidoPorId, avaliarPedido, COBERTURAS, coberturaPorId, avaliarCobertura, LOOMS, loomPorId, avaliarLoom } from './caderno.js';
import { GRAFICOS, graficoPorId, avaliarGrafico, HANDOFFS, handoffPorId, avaliarHandoff, ELEVADORES, elevadorPorId, avaliarElevador } from './grafico.js';
import { SPRINTS, sprintPorId, avaliarSprint, SEGUROS, seguroPorId, avaliarSeguro, MEETUPS, meetupPorId, avaliarMeetup } from './cliente.js';
import { MESAS, mesaPorId, avaliarMesa, MIGRAS, migraPorId, avaliarMigra, ESTREIAS, estreiaPorId, avaliarEstreia } from './rodada.js';
import { POKERS, pokerPorId, avaliarPoker, LEIGOS, leigoPorId, avaliarLeigo, RECRUTAS, recrutaPorId, avaliarRecruta } from './carta.js';
import { CULPAS, culpaPorId, avaliarCulpa, RAIOS, raioPorId, avaliarRaio, OFERTAS, ofertaPorId, avaliarOferta } from './raio.js';
import { subCena, listarCena, abrirCenaLista, pintarCenaLista } from './motor-cenas.js';

export function telaSprints() {
  listarCena(
    'sprint',
    '🖥️ Demo da sprint',
    subCena('o que saiu e a pergunta que você não esperava'),
    SPRINTS,
    abrirSprint,
    valor => { sprintSessao = valor; }
  );
}

function abrirSprint(id) {
  abrirCenaLista(id, sprintPorId, cena => { sprintSessao = cena; }, pintarSprint, telaSprints);
}

export function pintarSprint() {
  pintarCenaLista(sprintSessao, {
    rota: 'sprint',
    aoLista: telaSprints,
    repintar: pintarSprint,
    avaliar: avaliarSprint,
    registrar: registrarSprint,
    tituloFim: 'Sprint dita!'
  });
}

export function telaSeguros() {
  listarCena(
    'seguro',
    '🔐 A decisão segura',
    subCena('o risco e o plano'),
    SEGUROS,
    abrirSeguro,
    valor => { seguroSessao = valor; }
  );
}

function abrirSeguro(id) {
  abrirCenaLista(id, seguroPorId, cena => { seguroSessao = cena; }, pintarSeguro, telaSeguros);
}

export function pintarSeguro() {
  pintarCenaLista(seguroSessao, {
    rota: 'seguro',
    aoLista: telaSeguros,
    repintar: pintarSeguro,
    avaliar: avaliarSeguro,
    registrar: registrarSeguro,
    tituloFim: 'Decisão dita!'
  });
}

export function telaMeetups() {
  listarCena(
    'meetup',
    '🎫 No meetup',
    subCena('o oi e o assunto'),
    MEETUPS,
    abrirMeetup,
    valor => { meetupSessao = valor; }
  );
}

function abrirMeetup(id) {
  abrirCenaLista(id, meetupPorId, cena => { meetupSessao = cena; }, pintarMeetup, telaMeetups);
}

export function pintarMeetup() {
  pintarCenaLista(meetupSessao, {
    rota: 'meetup',
    aoLista: telaMeetups,
    repintar: pintarMeetup,
    avaliar: avaliarMeetup,
    registrar: registrarMeetup,
    tituloFim: 'Contato feito!'
  });
}

export function telaRodadas() {
  listarCena(
    'rodada',
    '📝 A mesa da retro',
    'Três falas: o fato, o ajuste e o dono. A frase modelo só aparece depois.',
    MESAS,
    abrirRodada,
    valor => { rodadaSessao = valor; }
  );
}

function abrirRodada(id) {
  abrirCenaLista(id, mesaPorId, cena => { rodadaSessao = cena; }, pintarRodada, telaRodadas);
}

export function pintarRodada() {
  pintarCenaLista(rodadaSessao, {
    rota: 'rodada',
    aoLista: telaRodadas,
    repintar: pintarRodada,
    avaliar: avaliarMesa,
    registrar: registrarRodada,
    tituloFim: 'Mesa feita!'
  });
}

export function telaMigras() {
  listarCena(
    'migra',
    '🚚 A migração',
    subCena('a mudança e o risco'),
    MIGRAS,
    abrirMigra,
    valor => { migraSessao = valor; }
  );
}

function abrirMigra(id) {
  abrirCenaLista(id, migraPorId, cena => { migraSessao = cena; }, pintarMigra, telaMigras);
}

export function pintarMigra() {
  pintarCenaLista(migraSessao, {
    rota: 'migra',
    aoLista: telaMigras,
    repintar: pintarMigra,
    avaliar: avaliarMigra,
    registrar: registrarMigra,
    tituloFim: 'Risco dito!'
  });
}

export function telaEstreias() {
  listarCena(
    'estreia',
    '👋 Primeiro dia',
    subCena('o oi e o pedido'),
    ESTREIAS,
    abrirEstreia,
    valor => { estreiaSessao = valor; }
  );
}

function abrirEstreia(id) {
  abrirCenaLista(id, estreiaPorId, cena => { estreiaSessao = cena; }, pintarEstreia, telaEstreias);
}

export function pintarEstreia() {
  pintarCenaLista(estreiaSessao, {
    rota: 'estreia',
    aoLista: telaEstreias,
    repintar: pintarEstreia,
    avaliar: avaliarEstreia,
    registrar: registrarEstreia,
    tituloFim: 'Oi feito!'
  });
}

export function telaPokers() {
  listarCena(
    'poker',
    '🃏 A carta',
    subCena('a carta e o motivo'),
    POKERS,
    abrirPoker,
    valor => { pokerSessao = valor; }
  );
}

function abrirPoker(id) {
  abrirCenaLista(id, pokerPorId, cena => { pokerSessao = cena; }, pintarPoker, telaPokers);
}

export function pintarPoker() {
  pintarCenaLista(pokerSessao, {
    rota: 'poker',
    aoLista: telaPokers,
    repintar: pintarPoker,
    avaliar: avaliarPoker,
    registrar: registrarPoker,
    tituloFim: 'Carta dita!'
  });
}

export function telaLeigos() {
  listarCena(
    'leigo',
    '🧮 A conta da IA',
    subCena('a conta e o limite'),
    LEIGOS,
    abrirLeigo,
    valor => { leigoSessao = valor; }
  );
}

function abrirLeigo(id) {
  abrirCenaLista(id, leigoPorId, cena => { leigoSessao = cena; }, pintarLeigo, telaLeigos);
}

export function pintarLeigo() {
  pintarCenaLista(leigoSessao, {
    rota: 'leigo',
    aoLista: telaLeigos,
    repintar: pintarLeigo,
    avaliar: avaliarLeigo,
    registrar: registrarLeigo,
    tituloFim: 'Conta dita!'
  });
}

export function telaRecrutas() {
  listarCena(
    'recruta',
    '📞 A ligação',
    subCena('a pretensão e a janela'),
    RECRUTAS,
    abrirRecruta,
    valor => { recrutaSessao = valor; }
  );
}

function abrirRecruta(id) {
  abrirCenaLista(id, recrutaPorId, cena => { recrutaSessao = cena; }, pintarRecruta, telaRecrutas);
}

export function pintarRecruta() {
  pintarCenaLista(recrutaSessao, {
    rota: 'recruta',
    aoLista: telaRecrutas,
    repintar: pintarRecruta,
    avaliar: avaliarRecruta,
    registrar: registrarRecruta,
    tituloFim: 'Ligação feita!'
  });
}

export function telaCulpas() {
  listarCena(
    'culpa',
    '🙏 A desculpa',
    subCena('o erro e o plano'),
    CULPAS,
    abrirCulpa,
    valor => { culpaSessao = valor; }
  );
}

function abrirCulpa(id) {
  abrirCenaLista(id, culpaPorId, cena => { culpaSessao = cena; }, pintarCulpa, telaCulpas);
}

export function pintarCulpa() {
  pintarCenaLista(culpaSessao, {
    rota: 'culpa',
    aoLista: telaCulpas,
    repintar: pintarCulpa,
    avaliar: avaliarCulpa,
    registrar: registrarCulpa,
    tituloFim: 'Erro assumido!'
  });
}

export function telaRaios() {
  listarCena(
    'raio',
    '🔦 O relâmpago',
    subCena('o tempo e o projeto'),
    RAIOS,
    abrirRaio,
    valor => { raioSessao = valor; }
  );
}

function abrirRaio(id) {
  abrirCenaLista(id, raioPorId, cena => { raioSessao = cena; }, pintarRaio, telaRaios);
}

export function pintarRaio() {
  pintarCenaLista(raioSessao, {
    rota: 'raio',
    aoLista: telaRaios,
    repintar: pintarRaio,
    avaliar: avaliarRaio,
    registrar: registrarRaio,
    tituloFim: 'Relâmpago feito!'
  });
}

export function telaOfertas() {
  listarCena(
    'oferta',
    '💻 A oferta',
    subCena('o pedido e a data'),
    OFERTAS,
    abrirOferta,
    valor => { ofertaSessao = valor; }
  );
}

function abrirOferta(id) {
  abrirCenaLista(id, ofertaPorId, cena => { ofertaSessao = cena; }, pintarOferta, telaOfertas);
}

export function pintarOferta() {
  pintarCenaLista(ofertaSessao, {
    rota: 'oferta',
    aoLista: telaOfertas,
    repintar: pintarOferta,
    avaliar: avaliarOferta,
    registrar: registrarOferta,
    tituloFim: 'Oferta falada!'
  });
}

export function telaPedidos() {
  listarCena(
    'pedido',
    '🙋 Não entendi',
    subCena('o pedido e o eco'),
    PEDIDOS,
    abrirPedido,
    valor => { pedidoSessao = valor; }
  );
}

function abrirPedido(id) {
  abrirCenaLista(id, pedidoPorId, cena => { pedidoSessao = cena; }, pintarPedido, telaPedidos);
}

export function pintarPedido() {
  pintarCenaLista(pedidoSessao, {
    rota: 'pedido',
    aoLista: telaPedidos,
    repintar: pintarPedido,
    avaliar: avaliarPedido,
    registrar: registrarPedido,
    tituloFim: 'Esclareceu!'
  });
}

export function telaCoberturas() {
  listarCena(
    'cobertura',
    '🧪 A cobertura',
    subCena('o teste e o caso'),
    COBERTURAS,
    abrirCobertura,
    valor => { coberturaSessao = valor; }
  );
}

function abrirCobertura(id) {
  abrirCenaLista(id, coberturaPorId, cena => { coberturaSessao = cena; }, pintarCobertura, telaCoberturas);
}

export function pintarCobertura() {
  pintarCenaLista(coberturaSessao, {
    rota: 'cobertura',
    aoLista: telaCoberturas,
    repintar: pintarCobertura,
    avaliar: avaliarCobertura,
    registrar: registrarCobertura,
    tituloFim: 'Cobertura falada!'
  });
}

export function telaLooms() {
  listarCena(
    'loom',
    '🎥 O vídeo',
    subCena('o tempo e o link'),
    LOOMS,
    abrirLoom,
    valor => { loomSessao = valor; }
  );
}

function abrirLoom(id) {
  abrirCenaLista(id, loomPorId, cena => { loomSessao = cena; }, pintarLoom, telaLooms);
}

export function pintarLoom() {
  pintarCenaLista(loomSessao, {
    rota: 'loom',
    aoLista: telaLooms,
    repintar: pintarLoom,
    avaliar: avaliarLoom,
    registrar: registrarLoom,
    tituloFim: 'Vídeo deixado!'
  });
}

export function telaGraficos() {
  listarCena(
    'grafico',
    '📉 O gráfico',
    subCena('a leitura e a causa'),
    GRAFICOS,
    abrirGrafico,
    valor => { graficoSessao = valor; }
  );
}

function abrirGrafico(id) {
  abrirCenaLista(id, graficoPorId, cena => { graficoSessao = cena; }, pintarGrafico, telaGraficos);
}

export function pintarGrafico() {
  pintarCenaLista(graficoSessao, {
    rota: 'grafico',
    aoLista: telaGraficos,
    repintar: pintarGrafico,
    avaliar: avaliarGrafico,
    registrar: registrarGrafico,
    tituloFim: 'Gráfico falado!'
  });
}

export function telaHandoffs() {
  listarCena(
    'handoff',
    '🕒 O handoff',
    subCena('o pedido e a nota'),
    HANDOFFS,
    abrirHandoff,
    valor => { handoffSessao = valor; }
  );
}

function abrirHandoff(id) {
  abrirCenaLista(id, handoffPorId, cena => { handoffSessao = cena; }, pintarHandoff, telaHandoffs);
}

export function pintarHandoff() {
  pintarCenaLista(handoffSessao, {
    rota: 'handoff',
    aoLista: telaHandoffs,
    repintar: pintarHandoff,
    avaliar: avaliarHandoff,
    registrar: registrarHandoff,
    tituloFim: 'Handoff passado!'
  });
}

export function telaElevadores() {
  listarCena(
    'elevador',
    '🚪 O elevador',
    subCena('quem você é e o que faz agora'),
    ELEVADORES,
    abrirElevador,
    valor => { elevadorSessao = valor; }
  );
}

function abrirElevador(id) {
  abrirCenaLista(id, elevadorPorId, cena => { elevadorSessao = cena; }, pintarElevador, telaElevadores);
}

export function pintarElevador() {
  pintarCenaLista(elevadorSessao, {
    rota: 'elevador',
    aoLista: telaElevadores,
    repintar: pintarElevador,
    avaliar: avaliarElevador,
    registrar: registrarElevador,
    tituloFim: 'Elevador feito!'
  });
}

export let sprintSessao = null;
export let seguroSessao = null;
export let meetupSessao = null;
export let rodadaSessao = null;
export let migraSessao = null;
export let estreiaSessao = null;
export let pokerSessao = null;
export let leigoSessao = null;
export let recrutaSessao = null;
export let culpaSessao = null;
export let raioSessao = null;
export let ofertaSessao = null;
export let pedidoSessao = null;
export let coberturaSessao = null;
export let loomSessao = null;
export let graficoSessao = null;
export let handoffSessao = null;
export let elevadorSessao = null;

export function telasDeEquipe() {
  return {
    sprint: telaSprints,
    seguro: telaSeguros,
    meetup: telaMeetups,
    rodada: telaRodadas,
    migra: telaMigras,
    estreia: telaEstreias,
    poker: telaPokers,
    leigo: telaLeigos,
    recruta: telaRecrutas,
    culpa: telaCulpas,
    raio: telaRaios,
    oferta: telaOfertas,
    pedido: telaPedidos,
    cobertura: telaCoberturas,
    loom: telaLooms,
    grafico: telaGraficos,
    handoff: telaHandoffs,
    elevador: telaElevadores
  };
}

export function rotasDeEquipe() {
  return {
    sprint: () => (sprintSessao && !sprintSessao.concluido ? pintarSprint() : telaSprints()),
    seguro: () => (seguroSessao && !seguroSessao.concluido ? pintarSeguro() : telaSeguros()),
    meetup: () => (meetupSessao && !meetupSessao.concluido ? pintarMeetup() : telaMeetups()),
    rodada: () => (rodadaSessao && !rodadaSessao.concluido ? pintarRodada() : telaRodadas()),
    migra: () => (migraSessao && !migraSessao.concluido ? pintarMigra() : telaMigras()),
    estreia: () => (estreiaSessao && !estreiaSessao.concluido ? pintarEstreia() : telaEstreias()),
    poker: () => (pokerSessao && !pokerSessao.concluido ? pintarPoker() : telaPokers()),
    leigo: () => (leigoSessao && !leigoSessao.concluido ? pintarLeigo() : telaLeigos()),
    recruta: () => (recrutaSessao && !recrutaSessao.concluido ? pintarRecruta() : telaRecrutas()),
    culpa: () => (culpaSessao && !culpaSessao.concluido ? pintarCulpa() : telaCulpas()),
    raio: () => (raioSessao && !raioSessao.concluido ? pintarRaio() : telaRaios()),
    oferta: () => (ofertaSessao && !ofertaSessao.concluido ? pintarOferta() : telaOfertas()),
    pedido: () => (pedidoSessao && !pedidoSessao.concluido ? pintarPedido() : telaPedidos()),
    cobertura: () => (coberturaSessao && !coberturaSessao.concluido ? pintarCobertura() : telaCoberturas()),
    loom: () => (loomSessao && !loomSessao.concluido ? pintarLoom() : telaLooms()),
    grafico: () => (graficoSessao && !graficoSessao.concluido ? pintarGrafico() : telaGraficos()),
    handoff: () => (handoffSessao && !handoffSessao.concluido ? pintarHandoff() : telaHandoffs()),
    elevador: () => (elevadorSessao && !elevadorSessao.concluido ? pintarElevador() : telaElevadores())
  };
}
