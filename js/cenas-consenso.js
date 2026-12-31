// Cenas de consenso e réplicas, do quórum à deixa.

import { registrarQuorum, registrarMaioria, registrarArbitro, registrarLider, registrarMandato, registrarSeguidor, registrarOrquestrador, registrarCoreografia, registrarCompensacao, registrarPrimario, registrarEspelho, registrarAscensao, registrarTravessia, registrarRetaguarda, registrarContorno, registrarRumor, registrarReparo, registrarDeixa } from './game.js';
import { QUORUMS, quorumPorId, avaliarQuorum, MAIORIAS, maioriaPorId, avaliarMaioria, ARBITROS, arbitroPorId, avaliarArbitro } from './quorum.js';
import { LIDERES, liderPorId, avaliarLider, MANDATOS, mandatoPorId, avaliarMandato, SEGUIDORES, seguidorPorId, avaliarSeguidor } from './lider.js';
import { ORQUESTRADORES, orquestradorPorId, avaliarOrquestrador, COREOGRAFIAS, coreografiaPorId, avaliarCoreografia, COMPENSACOES, compensacaoPorId, avaliarCompensacao } from './orquestra.js';
import { PRIMARIOS, primarioPorId, avaliarPrimario, ESPELHOS, espelhoPorId, avaliarEspelho, ASCENSOES, ascensaoPorId, avaliarAscensao } from './primario.js';
import { TRAVESSIAS, travessiaPorId, avaliarTravessia, RETAGUARDAS, retaguardaPorId, avaliarRetaguarda, CONTORNOS, contornoPorId, avaliarContorno } from './travessia.js';
import { RUMORES, rumorPorId, avaliarRumor, REPAROS, reparoPorId, avaliarReparo, DEIXAS, deixaPorId, avaliarDeixa } from './rumor.js';
import { subCena, listarCena, abrirCenaLista, pintarCenaLista } from './motor-cenas.js';

export function telaQuoruns() {
  listarCena(
    'quorum',
    '🗳️ O quórum',
    subCena('espera e grava'),
    QUORUMS,
    abrirQuorum,
    valor => { quorumSessao = valor; }
  );
}

function abrirQuorum(id) {
  abrirCenaLista(id, quorumPorId, cena => { quorumSessao = cena; }, pintarQuorum, telaQuoruns);
}

export function pintarQuorum() {
  pintarCenaLista(quorumSessao, {
    rota: 'quorum',
    aoLista: telaQuoruns,
    repintar: pintarQuorum,
    avaliar: avaliarQuorum,
    registrar: registrarQuorum,
    tituloFim: 'Quórum no alvo!'
  });
}

export function telaMaiorias() {
  listarCena(
    'maioria',
    '✋ A maioria',
    subCena('confirma e recusa'),
    MAIORIAS,
    abrirMaioria,
    valor => { maioriaSessao = valor; }
  );
}

function abrirMaioria(id) {
  abrirCenaLista(id, maioriaPorId, cena => { maioriaSessao = cena; }, pintarMaioria, telaMaiorias);
}

export function pintarMaioria() {
  pintarCenaLista(maioriaSessao, {
    rota: 'maioria',
    aoLista: telaMaiorias,
    repintar: pintarMaioria,
    avaliar: avaliarMaioria,
    registrar: registrarMaioria,
    tituloFim: 'Maioria no alvo!'
  });
}

export function telaArbitros() {
  listarCena(
    'arbitro',
    '⚖️ O árbitro',
    subCena('desempata e escolhe'),
    ARBITROS,
    abrirArbitro,
    valor => { arbitroSessao = valor; }
  );
}

function abrirArbitro(id) {
  abrirCenaLista(id, arbitroPorId, cena => { arbitroSessao = cena; }, pintarArbitro, telaArbitros);
}

export function pintarArbitro() {
  pintarCenaLista(arbitroSessao, {
    rota: 'arbitro',
    aoLista: telaArbitros,
    repintar: pintarArbitro,
    avaliar: avaliarArbitro,
    registrar: registrarArbitro,
    tituloFim: 'Árbitro no alvo!'
  });
}

export function telaLideres() {
  listarCena(
    'lider',
    '🧭 O líder',
    subCena('conduz e segue'),
    LIDERES,
    abrirLider,
    valor => { liderSessao = valor; }
  );
}

function abrirLider(id) {
  abrirCenaLista(id, liderPorId, cena => { liderSessao = cena; }, pintarLider, telaLideres);
}

export function pintarLider() {
  pintarCenaLista(liderSessao, {
    rota: 'lider',
    aoLista: telaLideres,
    repintar: pintarLider,
    avaliar: avaliarLider,
    registrar: registrarLider,
    tituloFim: 'Líder no alvo!'
  });
}

export function telaMandatos() {
  listarCena(
    'mandato',
    '📜 O mandato',
    subCena('sobe e fecha'),
    MANDATOS,
    abrirMandato,
    valor => { mandatoSessao = valor; }
  );
}

function abrirMandato(id) {
  abrirCenaLista(id, mandatoPorId, cena => { mandatoSessao = cena; }, pintarMandato, telaMandatos);
}

export function pintarMandato() {
  pintarCenaLista(mandatoSessao, {
    rota: 'mandato',
    aoLista: telaMandatos,
    repintar: pintarMandato,
    avaliar: avaliarMandato,
    registrar: registrarMandato,
    tituloFim: 'Mandato no alvo!'
  });
}

export function telaSeguidores() {
  listarCena(
    'seguidor',
    '👣 O seguidor',
    subCena('copia e espera'),
    SEGUIDORES,
    abrirSeguidor,
    valor => { seguidorSessao = valor; }
  );
}

function abrirSeguidor(id) {
  abrirCenaLista(id, seguidorPorId, cena => { seguidorSessao = cena; }, pintarSeguidor, telaSeguidores);
}

export function pintarSeguidor() {
  pintarCenaLista(seguidorSessao, {
    rota: 'seguidor',
    aoLista: telaSeguidores,
    repintar: pintarSeguidor,
    avaliar: avaliarSeguidor,
    registrar: registrarSeguidor,
    tituloFim: 'Seguidor no alvo!'
  });
}

export function telaOrquestradores() {
  listarCena(
    'orquestrador',
    '🎼 O orquestrador',
    subCena('chama e espera'),
    ORQUESTRADORES,
    abrirOrquestrador,
    valor => { orquestradorSessao = valor; }
  );
}

function abrirOrquestrador(id) {
  abrirCenaLista(id, orquestradorPorId, cena => { orquestradorSessao = cena; }, pintarOrquestrador, telaOrquestradores);
}

export function pintarOrquestrador() {
  pintarCenaLista(orquestradorSessao, {
    rota: 'orquestrador',
    aoLista: telaOrquestradores,
    repintar: pintarOrquestrador,
    avaliar: avaliarOrquestrador,
    registrar: registrarOrquestrador,
    tituloFim: 'Orquestrador no alvo!'
  });
}

export function telaCoreografias() {
  listarCena(
    'coreografia',
    '💃 A coreografia',
    subCena('decide e segue'),
    COREOGRAFIAS,
    abrirCoreografia,
    valor => { coreografiaSessao = valor; }
  );
}

function abrirCoreografia(id) {
  abrirCenaLista(id, coreografiaPorId, cena => { coreografiaSessao = cena; }, pintarCoreografia, telaCoreografias);
}

export function pintarCoreografia() {
  pintarCenaLista(coreografiaSessao, {
    rota: 'coreografia',
    aoLista: telaCoreografias,
    repintar: pintarCoreografia,
    avaliar: avaliarCoreografia,
    registrar: registrarCoreografia,
    tituloFim: 'Coreografia no alvo!'
  });
}

export function telaCompensacoes() {
  listarCena(
    'compensacao',
    '↩️ A compensação',
    subCena('desfaz e fecha'),
    COMPENSACOES,
    abrirCompensacao,
    valor => { compensacaoSessao = valor; }
  );
}

function abrirCompensacao(id) {
  abrirCenaLista(id, compensacaoPorId, cena => { compensacaoSessao = cena; }, pintarCompensacao, telaCompensacoes);
}

export function pintarCompensacao() {
  pintarCenaLista(compensacaoSessao, {
    rota: 'compensacao',
    aoLista: telaCompensacoes,
    repintar: pintarCompensacao,
    avaliar: avaliarCompensacao,
    registrar: registrarCompensacao,
    tituloFim: 'Compensação no alvo!'
  });
}

export function telaPrimarios() {
  listarCena(
    'primario',
    '🥇 O primário',
    subCena('aceita e espera'),
    PRIMARIOS,
    abrirPrimario,
    valor => { primarioSessao = valor; }
  );
}

function abrirPrimario(id) {
  abrirCenaLista(id, primarioPorId, cena => { primarioSessao = cena; }, pintarPrimario, telaPrimarios);
}

export function pintarPrimario() {
  pintarCenaLista(primarioSessao, {
    rota: 'primario',
    aoLista: telaPrimarios,
    repintar: pintarPrimario,
    avaliar: avaliarPrimario,
    registrar: registrarPrimario,
    tituloFim: 'Primário no alvo!'
  });
}

export function telaEspelhos() {
  listarCena(
    'espelho',
    '🪟 O espelho',
    subCena('copia e segue'),
    ESPELHOS,
    abrirEspelho,
    valor => { espelhoSessao = valor; }
  );
}

function abrirEspelho(id) {
  abrirCenaLista(id, espelhoPorId, cena => { espelhoSessao = cena; }, pintarEspelho, telaEspelhos);
}

export function pintarEspelho() {
  pintarCenaLista(espelhoSessao, {
    rota: 'espelho',
    aoLista: telaEspelhos,
    repintar: pintarEspelho,
    avaliar: avaliarEspelho,
    registrar: registrarEspelho,
    tituloFim: 'Espelho no alvo!'
  });
}

export function telaAscensoes() {
  listarCena(
    'ascensao',
    '📈 A ascensão',
    subCena('sobe e fecha'),
    ASCENSOES,
    abrirAscensao,
    valor => { ascensaoSessao = valor; }
  );
}

function abrirAscensao(id) {
  abrirCenaLista(id, ascensaoPorId, cena => { ascensaoSessao = cena; }, pintarAscensao, telaAscensoes);
}

export function pintarAscensao() {
  pintarCenaLista(ascensaoSessao, {
    rota: 'ascensao',
    aoLista: telaAscensoes,
    repintar: pintarAscensao,
    avaliar: avaliarAscensao,
    registrar: registrarAscensao,
    tituloFim: 'Ascensão no alvo!'
  });
}

export function telaTravessias() {
  listarCena(
    'travessia',
    '🌉 A travessia',
    subCena('confirma e espera'),
    TRAVESSIAS,
    abrirTravessia,
    valor => { travessiaSessao = valor; }
  );
}

function abrirTravessia(id) {
  abrirCenaLista(id, travessiaPorId, cena => { travessiaSessao = cena; }, pintarTravessia, telaTravessias);
}

export function pintarTravessia() {
  pintarCenaLista(travessiaSessao, {
    rota: 'travessia',
    aoLista: telaTravessias,
    repintar: pintarTravessia,
    avaliar: avaliarTravessia,
    registrar: registrarTravessia,
    tituloFim: 'Travessia no alvo!'
  });
}

export function telaRetaguardas() {
  listarCena(
    'retaguarda',
    '🗄️ A retaguarda',
    subCena('segura e segue'),
    RETAGUARDAS,
    abrirRetaguarda,
    valor => { retaguardaSessao = valor; }
  );
}

function abrirRetaguarda(id) {
  abrirCenaLista(id, retaguardaPorId, cena => { retaguardaSessao = cena; }, pintarRetaguarda, telaRetaguardas);
}

export function pintarRetaguarda() {
  pintarCenaLista(retaguardaSessao, {
    rota: 'retaguarda',
    aoLista: telaRetaguardas,
    repintar: pintarRetaguarda,
    avaliar: avaliarRetaguarda,
    registrar: registrarRetaguarda,
    tituloFim: 'Retaguarda no alvo!'
  });
}

export function telaContornos() {
  listarCena(
    'contorno',
    '➰ O contorno',
    subCena('pula e fecha'),
    CONTORNOS,
    abrirContorno,
    valor => { contornoSessao = valor; }
  );
}

function abrirContorno(id) {
  abrirCenaLista(id, contornoPorId, cena => { contornoSessao = cena; }, pintarContorno, telaContornos);
}

export function pintarContorno() {
  pintarCenaLista(contornoSessao, {
    rota: 'contorno',
    aoLista: telaContornos,
    repintar: pintarContorno,
    avaliar: avaliarContorno,
    registrar: registrarContorno,
    tituloFim: 'Contorno no alvo!'
  });
}

export function telaRumores() {
  listarCena(
    'rumor',
    '🗞️ O rumor',
    subCena('espalha e espera'),
    RUMORES,
    abrirRumor,
    valor => { rumorSessao = valor; }
  );
}

function abrirRumor(id) {
  abrirCenaLista(id, rumorPorId, cena => { rumorSessao = cena; }, pintarRumor, telaRumores);
}

export function pintarRumor() {
  pintarCenaLista(rumorSessao, {
    rota: 'rumor',
    aoLista: telaRumores,
    repintar: pintarRumor,
    avaliar: avaliarRumor,
    registrar: registrarRumor,
    tituloFim: 'Rumor no alvo!'
  });
}

export function telaReparos() {
  listarCena(
    'reparo',
    '🩹 O reparo',
    subCena('conserta e segue'),
    REPAROS,
    abrirReparo,
    valor => { reparoSessao = valor; }
  );
}

function abrirReparo(id) {
  abrirCenaLista(id, reparoPorId, cena => { reparoSessao = cena; }, pintarReparo, telaReparos);
}

export function pintarReparo() {
  pintarCenaLista(reparoSessao, {
    rota: 'reparo',
    aoLista: telaReparos,
    repintar: pintarReparo,
    avaliar: avaliarReparo,
    registrar: registrarReparo,
    tituloFim: 'Reparo no alvo!'
  });
}

export function telaDeixas() {
  listarCena(
    'deixa',
    '🧳 A deixa',
    subCena('guarda e fecha'),
    DEIXAS,
    abrirDeixa,
    valor => { deixaSessao = valor; }
  );
}

function abrirDeixa(id) {
  abrirCenaLista(id, deixaPorId, cena => { deixaSessao = cena; }, pintarDeixa, telaDeixas);
}

export function pintarDeixa() {
  pintarCenaLista(deixaSessao, {
    rota: 'deixa',
    aoLista: telaDeixas,
    repintar: pintarDeixa,
    avaliar: avaliarDeixa,
    registrar: registrarDeixa,
    tituloFim: 'Deixa no alvo!'
  });
}

export let quorumSessao = null;
export let maioriaSessao = null;
export let arbitroSessao = null;
export let liderSessao = null;
export let mandatoSessao = null;
export let seguidorSessao = null;
export let orquestradorSessao = null;
export let coreografiaSessao = null;
export let compensacaoSessao = null;
export let primarioSessao = null;
export let espelhoSessao = null;
export let ascensaoSessao = null;
export let travessiaSessao = null;
export let retaguardaSessao = null;
export let contornoSessao = null;
export let rumorSessao = null;
export let reparoSessao = null;
export let deixaSessao = null;

export function telasDeConsenso() {
  return {
    quorum: telaQuoruns,
    maioria: telaMaiorias,
    arbitro: telaArbitros,
    lider: telaLideres,
    mandato: telaMandatos,
    seguidor: telaSeguidores,
    orquestrador: telaOrquestradores,
    coreografia: telaCoreografias,
    compensacao: telaCompensacoes,
    primario: telaPrimarios,
    espelho: telaEspelhos,
    ascensao: telaAscensoes,
    travessia: telaTravessias,
    retaguarda: telaRetaguardas,
    contorno: telaContornos,
    rumor: telaRumores,
    reparo: telaReparos,
    deixa: telaDeixas
  };
}

export function rotasDeConsenso() {
  return {
    quorum: () => (quorumSessao && !quorumSessao.concluido ? pintarQuorum() : telaQuoruns()),
    maioria: () => (maioriaSessao && !maioriaSessao.concluido ? pintarMaioria() : telaMaiorias()),
    arbitro: () => (arbitroSessao && !arbitroSessao.concluido ? pintarArbitro() : telaArbitros()),
    lider: () => (liderSessao && !liderSessao.concluido ? pintarLider() : telaLideres()),
    mandato: () => (mandatoSessao && !mandatoSessao.concluido ? pintarMandato() : telaMandatos()),
    seguidor: () => (seguidorSessao && !seguidorSessao.concluido ? pintarSeguidor() : telaSeguidores()),
    orquestrador: () => (orquestradorSessao && !orquestradorSessao.concluido ? pintarOrquestrador() : telaOrquestradores()),
    coreografia: () => (coreografiaSessao && !coreografiaSessao.concluido ? pintarCoreografia() : telaCoreografias()),
    compensacao: () => (compensacaoSessao && !compensacaoSessao.concluido ? pintarCompensacao() : telaCompensacoes()),
    primario: () => (primarioSessao && !primarioSessao.concluido ? pintarPrimario() : telaPrimarios()),
    espelho: () => (espelhoSessao && !espelhoSessao.concluido ? pintarEspelho() : telaEspelhos()),
    ascensao: () => (ascensaoSessao && !ascensaoSessao.concluido ? pintarAscensao() : telaAscensoes()),
    travessia: () => (travessiaSessao && !travessiaSessao.concluido ? pintarTravessia() : telaTravessias()),
    retaguarda: () => (retaguardaSessao && !retaguardaSessao.concluido ? pintarRetaguarda() : telaRetaguardas()),
    contorno: () => (contornoSessao && !contornoSessao.concluido ? pintarContorno() : telaContornos()),
    rumor: () => (rumorSessao && !rumorSessao.concluido ? pintarRumor() : telaRumores()),
    reparo: () => (reparoSessao && !reparoSessao.concluido ? pintarReparo() : telaReparos()),
    deixa: () => (deixaSessao && !deixaSessao.concluido ? pintarDeixa() : telaDeixas())
  };
}
