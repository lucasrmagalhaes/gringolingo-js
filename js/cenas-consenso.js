// Cenas de consenso e réplicas, do quórum à deixa.

import { registrarQuorum, registrarMaioria, registrarArbitro, registrarLider, registrarMandato, registrarSeguidor, registrarOrquestrador, registrarCoreografia, registrarCompensacao, registrarPrimario, registrarEspelho, registrarAscensao, registrarTravessia, registrarRetaguarda, registrarContorno, registrarRumor, registrarReparo, registrarDeixa } from './game.js';
import { T } from './nucleo.js';
import { subCena, listarCena, abrirCenaLista, pintarCenaLista } from './motor-cenas.js';

export function telaQuoruns() {
  listarCena(
    'quorum',
    '🗳️ O quórum',
    subCena('espera e grava'),
    T.QUORUMS,
    abrirQuorum,
    valor => { quorumSessao = valor; }
  );
}

function abrirQuorum(id) {
  abrirCenaLista(id, T.quorumPorId, cena => { quorumSessao = cena; }, pintarQuorum, telaQuoruns);
}

export function pintarQuorum() {
  pintarCenaLista(quorumSessao, {
    rota: 'quorum',
    aoLista: telaQuoruns,
    repintar: pintarQuorum,
    avaliar: T.avaliarQuorum,
    registrar: registrarQuorum,
    tituloFim: 'Quórum no alvo!'
  });
}

export function telaMaiorias() {
  listarCena(
    'maioria',
    '✋ A maioria',
    subCena('confirma e recusa'),
    T.MAIORIAS,
    abrirMaioria,
    valor => { maioriaSessao = valor; }
  );
}

function abrirMaioria(id) {
  abrirCenaLista(id, T.maioriaPorId, cena => { maioriaSessao = cena; }, pintarMaioria, telaMaiorias);
}

export function pintarMaioria() {
  pintarCenaLista(maioriaSessao, {
    rota: 'maioria',
    aoLista: telaMaiorias,
    repintar: pintarMaioria,
    avaliar: T.avaliarMaioria,
    registrar: registrarMaioria,
    tituloFim: 'Maioria no alvo!'
  });
}

export function telaArbitros() {
  listarCena(
    'arbitro',
    '⚖️ O árbitro',
    subCena('desempata e escolhe'),
    T.ARBITROS,
    abrirArbitro,
    valor => { arbitroSessao = valor; }
  );
}

function abrirArbitro(id) {
  abrirCenaLista(id, T.arbitroPorId, cena => { arbitroSessao = cena; }, pintarArbitro, telaArbitros);
}

export function pintarArbitro() {
  pintarCenaLista(arbitroSessao, {
    rota: 'arbitro',
    aoLista: telaArbitros,
    repintar: pintarArbitro,
    avaliar: T.avaliarArbitro,
    registrar: registrarArbitro,
    tituloFim: 'Árbitro no alvo!'
  });
}

export function telaLideres() {
  listarCena(
    'lider',
    '🧭 O líder',
    subCena('conduz e segue'),
    T.LIDERES,
    abrirLider,
    valor => { liderSessao = valor; }
  );
}

function abrirLider(id) {
  abrirCenaLista(id, T.liderPorId, cena => { liderSessao = cena; }, pintarLider, telaLideres);
}

export function pintarLider() {
  pintarCenaLista(liderSessao, {
    rota: 'lider',
    aoLista: telaLideres,
    repintar: pintarLider,
    avaliar: T.avaliarLider,
    registrar: registrarLider,
    tituloFim: 'Líder no alvo!'
  });
}

export function telaMandatos() {
  listarCena(
    'mandato',
    '📜 O mandato',
    subCena('sobe e fecha'),
    T.MANDATOS,
    abrirMandato,
    valor => { mandatoSessao = valor; }
  );
}

function abrirMandato(id) {
  abrirCenaLista(id, T.mandatoPorId, cena => { mandatoSessao = cena; }, pintarMandato, telaMandatos);
}

export function pintarMandato() {
  pintarCenaLista(mandatoSessao, {
    rota: 'mandato',
    aoLista: telaMandatos,
    repintar: pintarMandato,
    avaliar: T.avaliarMandato,
    registrar: registrarMandato,
    tituloFim: 'Mandato no alvo!'
  });
}

export function telaSeguidores() {
  listarCena(
    'seguidor',
    '👣 O seguidor',
    subCena('copia e espera'),
    T.SEGUIDORES,
    abrirSeguidor,
    valor => { seguidorSessao = valor; }
  );
}

function abrirSeguidor(id) {
  abrirCenaLista(id, T.seguidorPorId, cena => { seguidorSessao = cena; }, pintarSeguidor, telaSeguidores);
}

export function pintarSeguidor() {
  pintarCenaLista(seguidorSessao, {
    rota: 'seguidor',
    aoLista: telaSeguidores,
    repintar: pintarSeguidor,
    avaliar: T.avaliarSeguidor,
    registrar: registrarSeguidor,
    tituloFim: 'Seguidor no alvo!'
  });
}

export function telaOrquestradores() {
  listarCena(
    'orquestrador',
    '🎼 O orquestrador',
    subCena('chama e espera'),
    T.ORQUESTRADORES,
    abrirOrquestrador,
    valor => { orquestradorSessao = valor; }
  );
}

function abrirOrquestrador(id) {
  abrirCenaLista(id, T.orquestradorPorId, cena => { orquestradorSessao = cena; }, pintarOrquestrador, telaOrquestradores);
}

export function pintarOrquestrador() {
  pintarCenaLista(orquestradorSessao, {
    rota: 'orquestrador',
    aoLista: telaOrquestradores,
    repintar: pintarOrquestrador,
    avaliar: T.avaliarOrquestrador,
    registrar: registrarOrquestrador,
    tituloFim: 'Orquestrador no alvo!'
  });
}

export function telaCoreografias() {
  listarCena(
    'coreografia',
    '💃 A coreografia',
    subCena('decide e segue'),
    T.COREOGRAFIAS,
    abrirCoreografia,
    valor => { coreografiaSessao = valor; }
  );
}

function abrirCoreografia(id) {
  abrirCenaLista(id, T.coreografiaPorId, cena => { coreografiaSessao = cena; }, pintarCoreografia, telaCoreografias);
}

export function pintarCoreografia() {
  pintarCenaLista(coreografiaSessao, {
    rota: 'coreografia',
    aoLista: telaCoreografias,
    repintar: pintarCoreografia,
    avaliar: T.avaliarCoreografia,
    registrar: registrarCoreografia,
    tituloFim: 'Coreografia no alvo!'
  });
}

export function telaCompensacoes() {
  listarCena(
    'compensacao',
    '↩️ A compensação',
    subCena('desfaz e fecha'),
    T.COMPENSACOES,
    abrirCompensacao,
    valor => { compensacaoSessao = valor; }
  );
}

function abrirCompensacao(id) {
  abrirCenaLista(id, T.compensacaoPorId, cena => { compensacaoSessao = cena; }, pintarCompensacao, telaCompensacoes);
}

export function pintarCompensacao() {
  pintarCenaLista(compensacaoSessao, {
    rota: 'compensacao',
    aoLista: telaCompensacoes,
    repintar: pintarCompensacao,
    avaliar: T.avaliarCompensacao,
    registrar: registrarCompensacao,
    tituloFim: 'Compensação no alvo!'
  });
}

export function telaPrimarios() {
  listarCena(
    'primario',
    '🥇 O primário',
    subCena('aceita e espera'),
    T.PRIMARIOS,
    abrirPrimario,
    valor => { primarioSessao = valor; }
  );
}

function abrirPrimario(id) {
  abrirCenaLista(id, T.primarioPorId, cena => { primarioSessao = cena; }, pintarPrimario, telaPrimarios);
}

export function pintarPrimario() {
  pintarCenaLista(primarioSessao, {
    rota: 'primario',
    aoLista: telaPrimarios,
    repintar: pintarPrimario,
    avaliar: T.avaliarPrimario,
    registrar: registrarPrimario,
    tituloFim: 'Primário no alvo!'
  });
}

export function telaEspelhos() {
  listarCena(
    'espelho',
    '🪟 O espelho',
    subCena('copia e segue'),
    T.ESPELHOS,
    abrirEspelho,
    valor => { espelhoSessao = valor; }
  );
}

function abrirEspelho(id) {
  abrirCenaLista(id, T.espelhoPorId, cena => { espelhoSessao = cena; }, pintarEspelho, telaEspelhos);
}

export function pintarEspelho() {
  pintarCenaLista(espelhoSessao, {
    rota: 'espelho',
    aoLista: telaEspelhos,
    repintar: pintarEspelho,
    avaliar: T.avaliarEspelho,
    registrar: registrarEspelho,
    tituloFim: 'Espelho no alvo!'
  });
}

export function telaAscensoes() {
  listarCena(
    'ascensao',
    '📈 A ascensão',
    subCena('sobe e fecha'),
    T.ASCENSOES,
    abrirAscensao,
    valor => { ascensaoSessao = valor; }
  );
}

function abrirAscensao(id) {
  abrirCenaLista(id, T.ascensaoPorId, cena => { ascensaoSessao = cena; }, pintarAscensao, telaAscensoes);
}

export function pintarAscensao() {
  pintarCenaLista(ascensaoSessao, {
    rota: 'ascensao',
    aoLista: telaAscensoes,
    repintar: pintarAscensao,
    avaliar: T.avaliarAscensao,
    registrar: registrarAscensao,
    tituloFim: 'Ascensão no alvo!'
  });
}

export function telaTravessias() {
  listarCena(
    'travessia',
    '🌉 A travessia',
    subCena('confirma e espera'),
    T.TRAVESSIAS,
    abrirTravessia,
    valor => { travessiaSessao = valor; }
  );
}

function abrirTravessia(id) {
  abrirCenaLista(id, T.travessiaPorId, cena => { travessiaSessao = cena; }, pintarTravessia, telaTravessias);
}

export function pintarTravessia() {
  pintarCenaLista(travessiaSessao, {
    rota: 'travessia',
    aoLista: telaTravessias,
    repintar: pintarTravessia,
    avaliar: T.avaliarTravessia,
    registrar: registrarTravessia,
    tituloFim: 'Travessia no alvo!'
  });
}

export function telaRetaguardas() {
  listarCena(
    'retaguarda',
    '🗄️ A retaguarda',
    subCena('segura e segue'),
    T.RETAGUARDAS,
    abrirRetaguarda,
    valor => { retaguardaSessao = valor; }
  );
}

function abrirRetaguarda(id) {
  abrirCenaLista(id, T.retaguardaPorId, cena => { retaguardaSessao = cena; }, pintarRetaguarda, telaRetaguardas);
}

export function pintarRetaguarda() {
  pintarCenaLista(retaguardaSessao, {
    rota: 'retaguarda',
    aoLista: telaRetaguardas,
    repintar: pintarRetaguarda,
    avaliar: T.avaliarRetaguarda,
    registrar: registrarRetaguarda,
    tituloFim: 'Retaguarda no alvo!'
  });
}

export function telaContornos() {
  listarCena(
    'contorno',
    '➰ O contorno',
    subCena('pula e fecha'),
    T.CONTORNOS,
    abrirContorno,
    valor => { contornoSessao = valor; }
  );
}

function abrirContorno(id) {
  abrirCenaLista(id, T.contornoPorId, cena => { contornoSessao = cena; }, pintarContorno, telaContornos);
}

export function pintarContorno() {
  pintarCenaLista(contornoSessao, {
    rota: 'contorno',
    aoLista: telaContornos,
    repintar: pintarContorno,
    avaliar: T.avaliarContorno,
    registrar: registrarContorno,
    tituloFim: 'Contorno no alvo!'
  });
}

export function telaRumores() {
  listarCena(
    'rumor',
    '🗞️ O rumor',
    subCena('espalha e espera'),
    T.RUMORES,
    abrirRumor,
    valor => { rumorSessao = valor; }
  );
}

function abrirRumor(id) {
  abrirCenaLista(id, T.rumorPorId, cena => { rumorSessao = cena; }, pintarRumor, telaRumores);
}

export function pintarRumor() {
  pintarCenaLista(rumorSessao, {
    rota: 'rumor',
    aoLista: telaRumores,
    repintar: pintarRumor,
    avaliar: T.avaliarRumor,
    registrar: registrarRumor,
    tituloFim: 'Rumor no alvo!'
  });
}

export function telaReparos() {
  listarCena(
    'reparo',
    '🩹 O reparo',
    subCena('conserta e segue'),
    T.REPAROS,
    abrirReparo,
    valor => { reparoSessao = valor; }
  );
}

function abrirReparo(id) {
  abrirCenaLista(id, T.reparoPorId, cena => { reparoSessao = cena; }, pintarReparo, telaReparos);
}

export function pintarReparo() {
  pintarCenaLista(reparoSessao, {
    rota: 'reparo',
    aoLista: telaReparos,
    repintar: pintarReparo,
    avaliar: T.avaliarReparo,
    registrar: registrarReparo,
    tituloFim: 'Reparo no alvo!'
  });
}

export function telaDeixas() {
  listarCena(
    'deixa',
    '🧳 A deixa',
    subCena('guarda e fecha'),
    T.DEIXAS,
    abrirDeixa,
    valor => { deixaSessao = valor; }
  );
}

function abrirDeixa(id) {
  abrirCenaLista(id, T.deixaPorId, cena => { deixaSessao = cena; }, pintarDeixa, telaDeixas);
}

export function pintarDeixa() {
  pintarCenaLista(deixaSessao, {
    rota: 'deixa',
    aoLista: telaDeixas,
    repintar: pintarDeixa,
    avaliar: T.avaliarDeixa,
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
