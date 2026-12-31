// Cenas de concorrência e acesso, da amostra à revogação.

import { registrarAmostra, registrarNicho, registrarLacre, registrarSemaforo, registrarBarreira, registrarTrinco, registrarRecuo, registrarVigia, registrarAmpulheta, registrarCarona, registrarVeneno, registrarFarol, registrarAncora, registrarMalha, registrarFenda, registrarCofre, registrarAudiencia, registrarRevogacao } from './game.js';
import { AMOSTRAS, amostraPorId, avaliarAmostra, NICHOS, nichoPorId, avaliarNicho, LACRES, lacrePorId, avaliarLacre } from './amostra.js';
import { SEMAFOROS, semaforoPorId, avaliarSemaforo, BARREIRAS, barreiraPorId, avaliarBarreira, TRINCOS, trincoPorId, avaliarTrinco } from './semaforo.js';
import { RECUOS, recuoPorId, avaliarRecuo, VIGIAS, vigiaPorId, avaliarVigia, AMPULHETAS, ampulhetaPorId, avaliarAmpulheta } from './recuo.js';
import { CARONAS, caronaPorId, avaliarCarona, VENENOS, venenoPorId, avaliarVeneno, FAROIS, farolPorId, avaliarFarol } from './carona.js';
import { ANCORAS, ancoraPorId, avaliarAncora, MALHAS, malhaPorId, avaliarMalha, FENDAS, fendaPorId, avaliarFenda } from './ancora.js';
import { COFRES, cofrePorId, avaliarCofre, AUDIENCIAS, audienciaPorId, avaliarAudiencia, REVOGACOES, revogacaoPorId, avaliarRevogacao } from './cofre.js';
import { subCena, listarCena, abrirCenaLista, pintarCenaLista } from './motor-cenas.js';

export function telaAmostras() {
  listarCena(
    'amostra',
    '🧫 A amostra',
    subCena('guarda e solta'),
    AMOSTRAS,
    abrirAmostra,
    valor => { amostraSessao = valor; }
  );
}

function abrirAmostra(id) {
  abrirCenaLista(id, amostraPorId, cena => { amostraSessao = cena; }, pintarAmostra, telaAmostras);
}

export function pintarAmostra() {
  pintarCenaLista(amostraSessao, {
    rota: 'amostra',
    aoLista: telaAmostras,
    repintar: pintarAmostra,
    avaliar: avaliarAmostra,
    registrar: registrarAmostra,
    tituloFim: 'Amostra no alvo!'
  });
}

export function telaNichos() {
  listarCena(
    'nicho',
    '🪺 O nicho',
    subCena('cai e quieto'),
    NICHOS,
    abrirNicho,
    valor => { nichoSessao = valor; }
  );
}

function abrirNicho(id) {
  abrirCenaLista(id, nichoPorId, cena => { nichoSessao = cena; }, pintarNicho, telaNichos);
}

export function pintarNicho() {
  pintarCenaLista(nichoSessao, {
    rota: 'nicho',
    aoLista: telaNichos,
    repintar: pintarNicho,
    avaliar: avaliarNicho,
    registrar: registrarNicho,
    tituloFim: 'Nicho no alvo!'
  });
}

export function telaLacres() {
  listarCena(
    'lacre',
    '🔒 O lacre',
    subCena('muda e sai'),
    LACRES,
    abrirLacre,
    valor => { lacreSessao = valor; }
  );
}

function abrirLacre(id) {
  abrirCenaLista(id, lacrePorId, cena => { lacreSessao = cena; }, pintarLacre, telaLacres);
}

export function pintarLacre() {
  pintarCenaLista(lacreSessao, {
    rota: 'lacre',
    aoLista: telaLacres,
    repintar: pintarLacre,
    avaliar: avaliarLacre,
    registrar: registrarLacre,
    tituloFim: 'Lacre no alvo!'
  });
}

export function telaSemaforos() {
  listarCena(
    'semaforo',
    '🚦 O semáforo',
    subCena('entra e solta'),
    SEMAFOROS,
    abrirSemaforo,
    valor => { semaforoSessao = valor; }
  );
}

function abrirSemaforo(id) {
  abrirCenaLista(id, semaforoPorId, cena => { semaforoSessao = cena; }, pintarSemaforo, telaSemaforos);
}

export function pintarSemaforo() {
  pintarCenaLista(semaforoSessao, {
    rota: 'semaforo',
    aoLista: telaSemaforos,
    repintar: pintarSemaforo,
    avaliar: avaliarSemaforo,
    registrar: registrarSemaforo,
    tituloFim: 'Semáforo no alvo!'
  });
}

export function telaBarreiras() {
  listarCena(
    'barreira',
    '🏁 A barreira',
    subCena('chega e segue'),
    BARREIRAS,
    abrirBarreira,
    valor => { barreiraSessao = valor; }
  );
}

function abrirBarreira(id) {
  abrirCenaLista(id, barreiraPorId, cena => { barreiraSessao = cena; }, pintarBarreira, telaBarreiras);
}

export function pintarBarreira() {
  pintarCenaLista(barreiraSessao, {
    rota: 'barreira',
    aoLista: telaBarreiras,
    repintar: pintarBarreira,
    avaliar: avaliarBarreira,
    registrar: registrarBarreira,
    tituloFim: 'Barreira no alvo!'
  });
}

export function telaTrincos() {
  listarCena(
    'trinco',
    '🪝 O trinco',
    subCena('desce e abre'),
    TRINCOS,
    abrirTrinco,
    valor => { trincoSessao = valor; }
  );
}

function abrirTrinco(id) {
  abrirCenaLista(id, trincoPorId, cena => { trincoSessao = cena; }, pintarTrinco, telaTrincos);
}

export function pintarTrinco() {
  pintarCenaLista(trincoSessao, {
    rota: 'trinco',
    aoLista: telaTrincos,
    repintar: pintarTrinco,
    avaliar: avaliarTrinco,
    registrar: registrarTrinco,
    tituloFim: 'Trinco no alvo!'
  });
}

export function telaRecuos() {
  listarCena(
    'recuo',
    '⏬ O recuo',
    subCena('dobra e espera'),
    RECUOS,
    abrirRecuo,
    valor => { recuoSessao = valor; }
  );
}

function abrirRecuo(id) {
  abrirCenaLista(id, recuoPorId, cena => { recuoSessao = cena; }, pintarRecuo, telaRecuos);
}

export function pintarRecuo() {
  pintarCenaLista(recuoSessao, {
    rota: 'recuo',
    aoLista: telaRecuos,
    repintar: pintarRecuo,
    avaliar: avaliarRecuo,
    registrar: registrarRecuo,
    tituloFim: 'Recuo no alvo!'
  });
}

export function telaVigias() {
  listarCena(
    'vigia',
    '🐕 O vigia',
    subCena('olha e encerra'),
    VIGIAS,
    abrirVigia,
    valor => { vigiaSessao = valor; }
  );
}

function abrirVigia(id) {
  abrirCenaLista(id, vigiaPorId, cena => { vigiaSessao = cena; }, pintarVigia, telaVigias);
}

export function pintarVigia() {
  pintarCenaLista(vigiaSessao, {
    rota: 'vigia',
    aoLista: telaVigias,
    repintar: pintarVigia,
    avaliar: avaliarVigia,
    registrar: registrarVigia,
    tituloFim: 'Vigia no alvo!'
  });
}

export function telaAmpulhetas() {
  listarCena(
    'ampulheta',
    '🏺 A ampulheta',
    subCena('vence e troca'),
    AMPULHETAS,
    abrirAmpulheta,
    valor => { ampulhetaSessao = valor; }
  );
}

function abrirAmpulheta(id) {
  abrirCenaLista(id, ampulhetaPorId, cena => { ampulhetaSessao = cena; }, pintarAmpulheta, telaAmpulhetas);
}

export function pintarAmpulheta() {
  pintarCenaLista(ampulhetaSessao, {
    rota: 'ampulheta',
    aoLista: telaAmpulhetas,
    repintar: pintarAmpulheta,
    avaliar: avaliarAmpulheta,
    registrar: registrarAmpulheta,
    tituloFim: 'Ampulheta no alvo!'
  });
}

export function telaCaronas() {
  listarCena(
    'carona',
    '🚕 A carona',
    subCena('viaja e confirma'),
    CARONAS,
    abrirCarona,
    valor => { caronaSessao = valor; }
  );
}

function abrirCarona(id) {
  abrirCenaLista(id, caronaPorId, cena => { caronaSessao = cena; }, pintarCarona, telaCaronas);
}

export function pintarCarona() {
  pintarCenaLista(caronaSessao, {
    rota: 'carona',
    aoLista: telaCaronas,
    repintar: pintarCarona,
    avaliar: avaliarCarona,
    registrar: registrarCarona,
    tituloFim: 'Carona no alvo!'
  });
}

export function telaVenenos() {
  listarCena(
    'veneno',
    '☠️ O veneno',
    subCena('sai e isola'),
    VENENOS,
    abrirVeneno,
    valor => { venenoSessao = valor; }
  );
}

function abrirVeneno(id) {
  abrirCenaLista(id, venenoPorId, cena => { venenoSessao = cena; }, pintarVeneno, telaVenenos);
}

export function pintarVeneno() {
  pintarCenaLista(venenoSessao, {
    rota: 'veneno',
    aoLista: telaVenenos,
    repintar: pintarVeneno,
    avaliar: avaliarVeneno,
    registrar: registrarVeneno,
    tituloFim: 'Veneno no alvo!'
  });
}

export function telaFarois() {
  listarCena(
    'farol',
    '🗼 O farol',
    subCena('pisca e vive'),
    FAROIS,
    abrirFarol,
    valor => { farolSessao = valor; }
  );
}

function abrirFarol(id) {
  abrirCenaLista(id, farolPorId, cena => { farolSessao = cena; }, pintarFarol, telaFarois);
}

export function pintarFarol() {
  pintarCenaLista(farolSessao, {
    rota: 'farol',
    aoLista: telaFarois,
    repintar: pintarFarol,
    avaliar: avaliarFarol,
    registrar: registrarFarol,
    tituloFim: 'Farol no alvo!'
  });
}

export function telaAncoras() {
  listarCena(
    'ancora',
    '⚓ A âncora',
    subCena('marca e volta'),
    ANCORAS,
    abrirAncora,
    valor => { ancoraSessao = valor; }
  );
}

function abrirAncora(id) {
  abrirCenaLista(id, ancoraPorId, cena => { ancoraSessao = cena; }, pintarAncora, telaAncoras);
}

export function pintarAncora() {
  pintarCenaLista(ancoraSessao, {
    rota: 'ancora',
    aoLista: telaAncoras,
    repintar: pintarAncora,
    avaliar: avaliarAncora,
    registrar: registrarAncora,
    tituloFim: 'Âncora no alvo!'
  });
}

export function telaMalhas() {
  listarCena(
    'malha',
    '🕸️ A malha',
    subCena('liga e passa'),
    MALHAS,
    abrirMalha,
    valor => { malhaSessao = valor; }
  );
}

function abrirMalha(id) {
  abrirCenaLista(id, malhaPorId, cena => { malhaSessao = cena; }, pintarMalha, telaMalhas);
}

export function pintarMalha() {
  pintarCenaLista(malhaSessao, {
    rota: 'malha',
    aoLista: telaMalhas,
    repintar: pintarMalha,
    avaliar: avaliarMalha,
    registrar: registrarMalha,
    tituloFim: 'Malha no alvo!'
  });
}

export function telaFendas() {
  listarCena(
    'fenda',
    '🪓 A fenda',
    subCena('divide e mede'),
    FENDAS,
    abrirFenda,
    valor => { fendaSessao = valor; }
  );
}

function abrirFenda(id) {
  abrirCenaLista(id, fendaPorId, cena => { fendaSessao = cena; }, pintarFenda, telaFendas);
}

export function pintarFenda() {
  pintarCenaLista(fendaSessao, {
    rota: 'fenda',
    aoLista: telaFendas,
    repintar: pintarFenda,
    avaliar: avaliarFenda,
    registrar: registrarFenda,
    tituloFim: 'Fenda no alvo!'
  });
}

export function telaCofres() {
  listarCena(
    'cofre',
    '🏦 O cofre',
    subCena('guarda e tira'),
    COFRES,
    abrirCofre,
    valor => { cofreSessao = valor; }
  );
}

function abrirCofre(id) {
  abrirCenaLista(id, cofrePorId, cena => { cofreSessao = cena; }, pintarCofre, telaCofres);
}

export function pintarCofre() {
  pintarCenaLista(cofreSessao, {
    rota: 'cofre',
    aoLista: telaCofres,
    repintar: pintarCofre,
    avaliar: avaliarCofre,
    registrar: registrarCofre,
    tituloFim: 'Cofre no alvo!'
  });
}

export function telaAudiencias() {
  listarCena(
    'audiencia',
    '👂 A audiência',
    subCena('vale e recusa'),
    AUDIENCIAS,
    abrirAudiencia,
    valor => { audienciaSessao = valor; }
  );
}

function abrirAudiencia(id) {
  abrirCenaLista(id, audienciaPorId, cena => { audienciaSessao = cena; }, pintarAudiencia, telaAudiencias);
}

export function pintarAudiencia() {
  pintarCenaLista(audienciaSessao, {
    rota: 'audiencia',
    aoLista: telaAudiencias,
    repintar: pintarAudiencia,
    avaliar: avaliarAudiencia,
    registrar: registrarAudiencia,
    tituloFim: 'Audiência no alvo!'
  });
}

export function telaRevogacoes() {
  listarCena(
    'revogacao',
    '🚫 A revogação',
    subCena('corta e sai'),
    REVOGACOES,
    abrirRevogacao,
    valor => { revogacaoSessao = valor; }
  );
}

function abrirRevogacao(id) {
  abrirCenaLista(id, revogacaoPorId, cena => { revogacaoSessao = cena; }, pintarRevogacao, telaRevogacoes);
}

export function pintarRevogacao() {
  pintarCenaLista(revogacaoSessao, {
    rota: 'revogacao',
    aoLista: telaRevogacoes,
    repintar: pintarRevogacao,
    avaliar: avaliarRevogacao,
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

export function telasDeAcesso() {
  return {
    amostra: telaAmostras,
    nicho: telaNichos,
    lacre: telaLacres,
    semaforo: telaSemaforos,
    barreira: telaBarreiras,
    trinco: telaTrincos,
    recuo: telaRecuos,
    vigia: telaVigias,
    ampulheta: telaAmpulhetas,
    carona: telaCaronas,
    veneno: telaVenenos,
    farol: telaFarois,
    ancora: telaAncoras,
    malha: telaMalhas,
    fenda: telaFendas,
    cofre: telaCofres,
    audiencia: telaAudiencias,
    revogacao: telaRevogacoes
  };
}

export function rotasDeAcesso() {
  return {
    amostra: () => (amostraSessao && !amostraSessao.concluido ? pintarAmostra() : telaAmostras()),
    nicho: () => (nichoSessao && !nichoSessao.concluido ? pintarNicho() : telaNichos()),
    lacre: () => (lacreSessao && !lacreSessao.concluido ? pintarLacre() : telaLacres()),
    semaforo: () => (semaforoSessao && !semaforoSessao.concluido ? pintarSemaforo() : telaSemaforos()),
    barreira: () => (barreiraSessao && !barreiraSessao.concluido ? pintarBarreira() : telaBarreiras()),
    trinco: () => (trincoSessao && !trincoSessao.concluido ? pintarTrinco() : telaTrincos()),
    recuo: () => (recuoSessao && !recuoSessao.concluido ? pintarRecuo() : telaRecuos()),
    vigia: () => (vigiaSessao && !vigiaSessao.concluido ? pintarVigia() : telaVigias()),
    ampulheta: () => (ampulhetaSessao && !ampulhetaSessao.concluido ? pintarAmpulheta() : telaAmpulhetas()),
    carona: () => (caronaSessao && !caronaSessao.concluido ? pintarCarona() : telaCaronas()),
    veneno: () => (venenoSessao && !venenoSessao.concluido ? pintarVeneno() : telaVenenos()),
    farol: () => (farolSessao && !farolSessao.concluido ? pintarFarol() : telaFarois()),
    ancora: () => (ancoraSessao && !ancoraSessao.concluido ? pintarAncora() : telaAncoras()),
    malha: () => (malhaSessao && !malhaSessao.concluido ? pintarMalha() : telaMalhas()),
    fenda: () => (fendaSessao && !fendaSessao.concluido ? pintarFenda() : telaFendas()),
    cofre: () => (cofreSessao && !cofreSessao.concluido ? pintarCofre() : telaCofres()),
    audiencia: () => (audienciaSessao && !audienciaSessao.concluido ? pintarAudiencia() : telaAudiencias()),
    revogacao: () => (revogacaoSessao && !revogacaoSessao.concluido ? pintarRevogacao() : telaRevogacoes())
  };
}
