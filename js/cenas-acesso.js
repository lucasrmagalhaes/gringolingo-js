// Cenas de concorrência e acesso, da amostra à revogação.

import { registrarAmostra, registrarNicho, registrarLacre, registrarSemaforo, registrarBarreira, registrarTrinco, registrarRecuo, registrarVigia, registrarAmpulheta, registrarCarona, registrarVeneno, registrarFarol, registrarAncora, registrarMalha, registrarFenda, registrarCofre, registrarAudiencia, registrarRevogacao } from './game.js';
import { T } from './nucleo.js';
import { subCena, listarCena, abrirCenaLista, pintarCenaLista } from './motor-cenas.js';

export function telaAmostras() {
  listarCena(
    'amostra',
    '🧫 A amostra',
    subCena('guarda e solta'),
    T.AMOSTRAS,
    abrirAmostra,
    valor => { amostraSessao = valor; }
  );
}

function abrirAmostra(id) {
  abrirCenaLista(id, T.amostraPorId, cena => { amostraSessao = cena; }, pintarAmostra, telaAmostras);
}

export function pintarAmostra() {
  pintarCenaLista(amostraSessao, {
    rota: 'amostra',
    aoLista: telaAmostras,
    repintar: pintarAmostra,
    avaliar: T.avaliarAmostra,
    registrar: registrarAmostra,
    tituloFim: 'Amostra no alvo!'
  });
}

export function telaNichos() {
  listarCena(
    'nicho',
    '🪺 O nicho',
    subCena('cai e quieto'),
    T.NICHOS,
    abrirNicho,
    valor => { nichoSessao = valor; }
  );
}

function abrirNicho(id) {
  abrirCenaLista(id, T.nichoPorId, cena => { nichoSessao = cena; }, pintarNicho, telaNichos);
}

export function pintarNicho() {
  pintarCenaLista(nichoSessao, {
    rota: 'nicho',
    aoLista: telaNichos,
    repintar: pintarNicho,
    avaliar: T.avaliarNicho,
    registrar: registrarNicho,
    tituloFim: 'Nicho no alvo!'
  });
}

export function telaLacres() {
  listarCena(
    'lacre',
    '🔒 O lacre',
    subCena('muda e sai'),
    T.LACRES,
    abrirLacre,
    valor => { lacreSessao = valor; }
  );
}

function abrirLacre(id) {
  abrirCenaLista(id, T.lacrePorId, cena => { lacreSessao = cena; }, pintarLacre, telaLacres);
}

export function pintarLacre() {
  pintarCenaLista(lacreSessao, {
    rota: 'lacre',
    aoLista: telaLacres,
    repintar: pintarLacre,
    avaliar: T.avaliarLacre,
    registrar: registrarLacre,
    tituloFim: 'Lacre no alvo!'
  });
}

export function telaSemaforos() {
  listarCena(
    'semaforo',
    '🚦 O semáforo',
    subCena('entra e solta'),
    T.SEMAFOROS,
    abrirSemaforo,
    valor => { semaforoSessao = valor; }
  );
}

function abrirSemaforo(id) {
  abrirCenaLista(id, T.semaforoPorId, cena => { semaforoSessao = cena; }, pintarSemaforo, telaSemaforos);
}

export function pintarSemaforo() {
  pintarCenaLista(semaforoSessao, {
    rota: 'semaforo',
    aoLista: telaSemaforos,
    repintar: pintarSemaforo,
    avaliar: T.avaliarSemaforo,
    registrar: registrarSemaforo,
    tituloFim: 'Semáforo no alvo!'
  });
}

export function telaBarreiras() {
  listarCena(
    'barreira',
    '🏁 A barreira',
    subCena('chega e segue'),
    T.BARREIRAS,
    abrirBarreira,
    valor => { barreiraSessao = valor; }
  );
}

function abrirBarreira(id) {
  abrirCenaLista(id, T.barreiraPorId, cena => { barreiraSessao = cena; }, pintarBarreira, telaBarreiras);
}

export function pintarBarreira() {
  pintarCenaLista(barreiraSessao, {
    rota: 'barreira',
    aoLista: telaBarreiras,
    repintar: pintarBarreira,
    avaliar: T.avaliarBarreira,
    registrar: registrarBarreira,
    tituloFim: 'Barreira no alvo!'
  });
}

export function telaTrincos() {
  listarCena(
    'trinco',
    '🪝 O trinco',
    subCena('desce e abre'),
    T.TRINCOS,
    abrirTrinco,
    valor => { trincoSessao = valor; }
  );
}

function abrirTrinco(id) {
  abrirCenaLista(id, T.trincoPorId, cena => { trincoSessao = cena; }, pintarTrinco, telaTrincos);
}

export function pintarTrinco() {
  pintarCenaLista(trincoSessao, {
    rota: 'trinco',
    aoLista: telaTrincos,
    repintar: pintarTrinco,
    avaliar: T.avaliarTrinco,
    registrar: registrarTrinco,
    tituloFim: 'Trinco no alvo!'
  });
}

export function telaRecuos() {
  listarCena(
    'recuo',
    '⏬ O recuo',
    subCena('dobra e espera'),
    T.RECUOS,
    abrirRecuo,
    valor => { recuoSessao = valor; }
  );
}

function abrirRecuo(id) {
  abrirCenaLista(id, T.recuoPorId, cena => { recuoSessao = cena; }, pintarRecuo, telaRecuos);
}

export function pintarRecuo() {
  pintarCenaLista(recuoSessao, {
    rota: 'recuo',
    aoLista: telaRecuos,
    repintar: pintarRecuo,
    avaliar: T.avaliarRecuo,
    registrar: registrarRecuo,
    tituloFim: 'Recuo no alvo!'
  });
}

export function telaVigias() {
  listarCena(
    'vigia',
    '🐕 O vigia',
    subCena('olha e encerra'),
    T.VIGIAS,
    abrirVigia,
    valor => { vigiaSessao = valor; }
  );
}

function abrirVigia(id) {
  abrirCenaLista(id, T.vigiaPorId, cena => { vigiaSessao = cena; }, pintarVigia, telaVigias);
}

export function pintarVigia() {
  pintarCenaLista(vigiaSessao, {
    rota: 'vigia',
    aoLista: telaVigias,
    repintar: pintarVigia,
    avaliar: T.avaliarVigia,
    registrar: registrarVigia,
    tituloFim: 'Vigia no alvo!'
  });
}

export function telaAmpulhetas() {
  listarCena(
    'ampulheta',
    '🏺 A ampulheta',
    subCena('vence e troca'),
    T.AMPULHETAS,
    abrirAmpulheta,
    valor => { ampulhetaSessao = valor; }
  );
}

function abrirAmpulheta(id) {
  abrirCenaLista(id, T.ampulhetaPorId, cena => { ampulhetaSessao = cena; }, pintarAmpulheta, telaAmpulhetas);
}

export function pintarAmpulheta() {
  pintarCenaLista(ampulhetaSessao, {
    rota: 'ampulheta',
    aoLista: telaAmpulhetas,
    repintar: pintarAmpulheta,
    avaliar: T.avaliarAmpulheta,
    registrar: registrarAmpulheta,
    tituloFim: 'Ampulheta no alvo!'
  });
}

export function telaCaronas() {
  listarCena(
    'carona',
    '🚕 A carona',
    subCena('viaja e confirma'),
    T.CARONAS,
    abrirCarona,
    valor => { caronaSessao = valor; }
  );
}

function abrirCarona(id) {
  abrirCenaLista(id, T.caronaPorId, cena => { caronaSessao = cena; }, pintarCarona, telaCaronas);
}

export function pintarCarona() {
  pintarCenaLista(caronaSessao, {
    rota: 'carona',
    aoLista: telaCaronas,
    repintar: pintarCarona,
    avaliar: T.avaliarCarona,
    registrar: registrarCarona,
    tituloFim: 'Carona no alvo!'
  });
}

export function telaVenenos() {
  listarCena(
    'veneno',
    '☠️ O veneno',
    subCena('sai e isola'),
    T.VENENOS,
    abrirVeneno,
    valor => { venenoSessao = valor; }
  );
}

function abrirVeneno(id) {
  abrirCenaLista(id, T.venenoPorId, cena => { venenoSessao = cena; }, pintarVeneno, telaVenenos);
}

export function pintarVeneno() {
  pintarCenaLista(venenoSessao, {
    rota: 'veneno',
    aoLista: telaVenenos,
    repintar: pintarVeneno,
    avaliar: T.avaliarVeneno,
    registrar: registrarVeneno,
    tituloFim: 'Veneno no alvo!'
  });
}

export function telaFarois() {
  listarCena(
    'farol',
    '🗼 O farol',
    subCena('pisca e vive'),
    T.FAROIS,
    abrirFarol,
    valor => { farolSessao = valor; }
  );
}

function abrirFarol(id) {
  abrirCenaLista(id, T.farolPorId, cena => { farolSessao = cena; }, pintarFarol, telaFarois);
}

export function pintarFarol() {
  pintarCenaLista(farolSessao, {
    rota: 'farol',
    aoLista: telaFarois,
    repintar: pintarFarol,
    avaliar: T.avaliarFarol,
    registrar: registrarFarol,
    tituloFim: 'Farol no alvo!'
  });
}

export function telaAncoras() {
  listarCena(
    'ancora',
    '⚓ A âncora',
    subCena('marca e volta'),
    T.ANCORAS,
    abrirAncora,
    valor => { ancoraSessao = valor; }
  );
}

function abrirAncora(id) {
  abrirCenaLista(id, T.ancoraPorId, cena => { ancoraSessao = cena; }, pintarAncora, telaAncoras);
}

export function pintarAncora() {
  pintarCenaLista(ancoraSessao, {
    rota: 'ancora',
    aoLista: telaAncoras,
    repintar: pintarAncora,
    avaliar: T.avaliarAncora,
    registrar: registrarAncora,
    tituloFim: 'Âncora no alvo!'
  });
}

export function telaMalhas() {
  listarCena(
    'malha',
    '🕸️ A malha',
    subCena('liga e passa'),
    T.MALHAS,
    abrirMalha,
    valor => { malhaSessao = valor; }
  );
}

function abrirMalha(id) {
  abrirCenaLista(id, T.malhaPorId, cena => { malhaSessao = cena; }, pintarMalha, telaMalhas);
}

export function pintarMalha() {
  pintarCenaLista(malhaSessao, {
    rota: 'malha',
    aoLista: telaMalhas,
    repintar: pintarMalha,
    avaliar: T.avaliarMalha,
    registrar: registrarMalha,
    tituloFim: 'Malha no alvo!'
  });
}

export function telaFendas() {
  listarCena(
    'fenda',
    '🪓 A fenda',
    subCena('divide e mede'),
    T.FENDAS,
    abrirFenda,
    valor => { fendaSessao = valor; }
  );
}

function abrirFenda(id) {
  abrirCenaLista(id, T.fendaPorId, cena => { fendaSessao = cena; }, pintarFenda, telaFendas);
}

export function pintarFenda() {
  pintarCenaLista(fendaSessao, {
    rota: 'fenda',
    aoLista: telaFendas,
    repintar: pintarFenda,
    avaliar: T.avaliarFenda,
    registrar: registrarFenda,
    tituloFim: 'Fenda no alvo!'
  });
}

export function telaCofres() {
  listarCena(
    'cofre',
    '🏦 O cofre',
    subCena('guarda e tira'),
    T.COFRES,
    abrirCofre,
    valor => { cofreSessao = valor; }
  );
}

function abrirCofre(id) {
  abrirCenaLista(id, T.cofrePorId, cena => { cofreSessao = cena; }, pintarCofre, telaCofres);
}

export function pintarCofre() {
  pintarCenaLista(cofreSessao, {
    rota: 'cofre',
    aoLista: telaCofres,
    repintar: pintarCofre,
    avaliar: T.avaliarCofre,
    registrar: registrarCofre,
    tituloFim: 'Cofre no alvo!'
  });
}

export function telaAudiencias() {
  listarCena(
    'audiencia',
    '👂 A audiência',
    subCena('vale e recusa'),
    T.AUDIENCIAS,
    abrirAudiencia,
    valor => { audienciaSessao = valor; }
  );
}

function abrirAudiencia(id) {
  abrirCenaLista(id, T.audienciaPorId, cena => { audienciaSessao = cena; }, pintarAudiencia, telaAudiencias);
}

export function pintarAudiencia() {
  pintarCenaLista(audienciaSessao, {
    rota: 'audiencia',
    aoLista: telaAudiencias,
    repintar: pintarAudiencia,
    avaliar: T.avaliarAudiencia,
    registrar: registrarAudiencia,
    tituloFim: 'Audiência no alvo!'
  });
}

export function telaRevogacoes() {
  listarCena(
    'revogacao',
    '🚫 A revogação',
    subCena('corta e sai'),
    T.REVOGACOES,
    abrirRevogacao,
    valor => { revogacaoSessao = valor; }
  );
}

function abrirRevogacao(id) {
  abrirCenaLista(id, T.revogacaoPorId, cena => { revogacaoSessao = cena; }, pintarRevogacao, telaRevogacoes);
}

export function pintarRevogacao() {
  pintarCenaLista(revogacaoSessao, {
    rota: 'revogacao',
    aoLista: telaRevogacoes,
    repintar: pintarRevogacao,
    avaliar: T.avaliarRevogacao,
    registrar: registrarRevogacao,
    tituloFim: 'Revogação no alvo!'
  });
}

export let amostraSessao = null;
export let nichoSessao = null;
export let lacreSessao = null;
export let semaforoSessao = null;
export let barreiraSessao = null;
export let trincoSessao = null;
export let recuoSessao = null;
export let vigiaSessao = null;
export let ampulhetaSessao = null;
export let caronaSessao = null;
export let venenoSessao = null;
export let farolSessao = null;
export let ancoraSessao = null;
export let malhaSessao = null;
export let fendaSessao = null;
export let cofreSessao = null;
export let audienciaSessao = null;
export let revogacaoSessao = null;
