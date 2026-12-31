// Cenas de avisos e combinados do time, da brecha ao dono.

import { registrarBrecha, registrarMuda, registrarGaucho, registrarRadar, registrarAplauso, registrarGripe, registrarPm, registrarLaudo, registrarRumo, registrarAcesso, registrarLicenca, registrarJargao, registrarBandeira, registrarGelo, registrarLimite, registrarCanario, registrarDespedida, registrarRepeticao, registrarCarga, registrarBoletim, registrarDono } from './game.js';
import { BRECHAS, brechaPorId, avaliarBrecha, MUDAS, mudaPorId, avaliarMuda, GAUCHOS, gauchoPorId, avaliarGaucho } from './brecha.js';
import { RADARS, radarPorId, avaliarRadar, APLAUSOS, aplausoPorId, avaliarAplauso, GRIPES, gripePorId, avaliarGripe } from './radar.js';
import { PMS, pmPorId, avaliarPm, LAUDOS, laudoPorId, avaliarLaudo, RUMOS, rumoPorId, avaliarRumo } from './remoto.js';
import { ACESSOS, acessoPorId, avaliarAcesso, LICENCAS, licencaPorId, avaliarLicenca, JARGOES, jargaoPorId, avaliarJargao } from './equipe.js';
import { BANDEIRAS, bandeiraPorId, avaliarBandeira, GELOS, geloPorId, avaliarGelo, LIMITES, limitePorId, avaliarLimite } from './rollout.js';
import { CANARIOS, canarioPorId, avaliarCanario, DESPEDIDAS, despedidaPorId, avaliarDespedida, REPETICOES, repeticaoPorId, avaliarRepeticao } from './entrega.js';
import { CARGAS, cargaPorId, avaliarCarga, BOLETINS, boletimPorId, avaliarBoletim, DONOS, donoPorId, avaliarDono } from './carga.js';
import { subCena, listarCena, abrirCenaLista, pintarCenaLista } from './motor-cenas.js';

export function telaBrechas() {
  listarCena(
    'brecha',
    '🔓 A falha',
    subCena('o furo e o conserto'),
    BRECHAS,
    abrirBrecha,
    valor => { brechaSessao = valor; }
  );
}

function abrirBrecha(id) {
  abrirCenaLista(id, brechaPorId, cena => { brechaSessao = cena; }, pintarBrecha, telaBrechas);
}

export function pintarBrecha() {
  pintarCenaLista(brechaSessao, {
    rota: 'brecha',
    aoLista: telaBrechas,
    repintar: pintarBrecha,
    avaliar: avaliarBrecha,
    registrar: registrarBrecha,
    tituloFim: 'Falha explicada!'
  });
}

export function telaMudas() {
  listarCena(
    'muda',
    '📐 A mudança',
    subCena('o pedido e a troca'),
    MUDAS,
    abrirMuda,
    valor => { mudaSessao = valor; }
  );
}

function abrirMuda(id) {
  abrirCenaLista(id, mudaPorId, cena => { mudaSessao = cena; }, pintarMuda, telaMudas);
}

export function pintarMuda() {
  pintarCenaLista(mudaSessao, {
    rota: 'muda',
    aoLista: telaMudas,
    repintar: pintarMuda,
    avaliar: avaliarMuda,
    registrar: registrarMuda,
    tituloFim: 'Mudança negociada!'
  });
}

export function telaGauchos() {
  listarCena(
    'gaucho',
    '🧉 O chimarrão',
    subCena('o lugar e o hábito'),
    GAUCHOS,
    abrirGaucho,
    valor => { gauchoSessao = valor; }
  );
}

function abrirGaucho(id) {
  abrirCenaLista(id, gauchoPorId, cena => { gauchoSessao = cena; }, pintarGaucho, telaGauchos);
}

export function pintarGaucho() {
  pintarCenaLista(gauchoSessao, {
    rota: 'gaucho',
    aoLista: telaGauchos,
    repintar: pintarGaucho,
    avaliar: avaliarGaucho,
    registrar: registrarGaucho,
    tituloFim: 'Sul contado!'
  });
}

export function telaRadares() {
  listarCena(
    'radar',
    '📡 O radar',
    subCena('o sinal e a leitura'),
    RADARS,
    abrirRadar,
    valor => { radarSessao = valor; }
  );
}

function abrirRadar(id) {
  abrirCenaLista(id, radarPorId, cena => { radarSessao = cena; }, pintarRadar, telaRadares);
}

export function pintarRadar() {
  pintarCenaLista(radarSessao, {
    rota: 'radar',
    aoLista: telaRadares,
    repintar: pintarRadar,
    avaliar: avaliarRadar,
    registrar: registrarRadar,
    tituloFim: 'Radar lido!'
  });
}

export function telaAplausos() {
  listarCena(
    'aplauso',
    '👏 O aplauso',
    subCena('o elogio e o nome'),
    APLAUSOS,
    abrirAplauso,
    valor => { aplausoSessao = valor; }
  );
}

function abrirAplauso(id) {
  abrirCenaLista(id, aplausoPorId, cena => { aplausoSessao = cena; }, pintarAplauso, telaAplausos);
}

export function pintarAplauso() {
  pintarCenaLista(aplausoSessao, {
    rota: 'aplauso',
    aoLista: telaAplausos,
    repintar: pintarAplauso,
    avaliar: avaliarAplauso,
    registrar: registrarAplauso,
    tituloFim: 'Time agradecido!'
  });
}

export function telaGripes() {
  listarCena(
    'gripe',
    '🤒 A gripe',
    subCena('o aviso e o plano'),
    GRIPES,
    abrirGripe,
    valor => { gripeSessao = valor; }
  );
}

function abrirGripe(id) {
  abrirCenaLista(id, gripePorId, cena => { gripeSessao = cena; }, pintarGripe, telaGripes);
}

export function pintarGripe() {
  pintarCenaLista(gripeSessao, {
    rota: 'gripe',
    aoLista: telaGripes,
    repintar: pintarGripe,
    avaliar: avaliarGripe,
    registrar: registrarGripe,
    tituloFim: 'Folga avisada!'
  });
}

export function telaPms() {
  listarCena(
    'pm',
    '📎 Com o PM',
    subCena('a data e a troca'),
    PMS,
    abrirPm,
    valor => { pmSessao = valor; }
  );
}

function abrirPm(id) {
  abrirCenaLista(id, pmPorId, cena => { pmSessao = cena; }, pintarPm, telaPms);
}

export function pintarPm() {
  pintarCenaLista(pmSessao, {
    rota: 'pm',
    aoLista: telaPms,
    repintar: pintarPm,
    avaliar: avaliarPm,
    registrar: registrarPm,
    tituloFim: 'Data combinada!'
  });
}

export function telaLaudos() {
  listarCena(
    'laudo',
    '📄 O laudo',
    subCena('o fato e a ação'),
    LAUDOS,
    abrirLaudo,
    valor => { laudoSessao = valor; }
  );
}

function abrirLaudo(id) {
  abrirCenaLista(id, laudoPorId, cena => { laudoSessao = cena; }, pintarLaudo, telaLaudos);
}

export function pintarLaudo() {
  pintarCenaLista(laudoSessao, {
    rota: 'laudo',
    aoLista: telaLaudos,
    repintar: pintarLaudo,
    avaliar: avaliarLaudo,
    registrar: registrarLaudo,
    tituloFim: 'Laudo fechado!'
  });
}

export function telaRumos() {
  listarCena(
    'rumo',
    '🔭 O rumo',
    subCena('o pedido e o passo'),
    RUMOS,
    abrirRumo,
    valor => { rumoSessao = valor; }
  );
}

function abrirRumo(id) {
  abrirCenaLista(id, rumoPorId, cena => { rumoSessao = cena; }, pintarRumo, telaRumos);
}

export function pintarRumo() {
  pintarCenaLista(rumoSessao, {
    rota: 'rumo',
    aoLista: telaRumos,
    repintar: pintarRumo,
    avaliar: avaliarRumo,
    registrar: registrarRumo,
    tituloFim: 'Rumo pedido!'
  });
}

export function telaAcessos() {
  listarCena(
    'acesso',
    '🔑 O acesso',
    subCena('o lugar e a ajuda'),
    ACESSOS,
    abrirAcesso,
    valor => { acessoSessao = valor; }
  );
}

function abrirAcesso(id) {
  abrirCenaLista(id, acessoPorId, cena => { acessoSessao = cena; }, pintarAcesso, telaAcessos);
}

export function pintarAcesso() {
  pintarCenaLista(acessoSessao, {
    rota: 'acesso',
    aoLista: telaAcessos,
    repintar: pintarAcesso,
    avaliar: avaliarAcesso,
    registrar: registrarAcesso,
    tituloFim: 'Acesso combinado!'
  });
}

export function telaLicencas() {
  listarCena(
    'licenca',
    '💳 A licença',
    subCena('o pedido e o valor'),
    LICENCAS,
    abrirLicenca,
    valor => { licencaSessao = valor; }
  );
}

function abrirLicenca(id) {
  abrirCenaLista(id, licencaPorId, cena => { licencaSessao = cena; }, pintarLicenca, telaLicencas);
}

export function pintarLicenca() {
  pintarCenaLista(licencaSessao, {
    rota: 'licenca',
    aoLista: telaLicencas,
    repintar: pintarLicenca,
    avaliar: avaliarLicenca,
    registrar: registrarLicenca,
    tituloFim: 'Licença pedida!'
  });
}

export function telaJargoes() {
  listarCena(
    'jargao',
    '🧾 Sem jargão',
    subCena('o simples e o efeito'),
    JARGOES,
    abrirJargao,
    valor => { jargaoSessao = valor; }
  );
}

function abrirJargao(id) {
  abrirCenaLista(id, jargaoPorId, cena => { jargaoSessao = cena; }, pintarJargao, telaJargoes);
}

export function pintarJargao() {
  pintarCenaLista(jargaoSessao, {
    rota: 'jargao',
    aoLista: telaJargoes,
    repintar: pintarJargao,
    avaliar: avaliarJargao,
    registrar: registrarJargao,
    tituloFim: 'Nota simples!'
  });
}

export function telaBandeiras() {
  listarCena(
    'bandeira',
    '🎚️ A bandeira',
    subCena('o plano e a saída'),
    BANDEIRAS,
    abrirBandeira,
    valor => { bandeiraSessao = valor; }
  );
}

function abrirBandeira(id) {
  abrirCenaLista(id, bandeiraPorId, cena => { bandeiraSessao = cena; }, pintarBandeira, telaBandeiras);
}

export function pintarBandeira() {
  pintarCenaLista(bandeiraSessao, {
    rota: 'bandeira',
    aoLista: telaBandeiras,
    repintar: pintarBandeira,
    avaliar: avaliarBandeira,
    registrar: registrarBandeira,
    tituloFim: 'Bandeira combinada!'
  });
}

export function telaGelos() {
  listarCena(
    'gelo',
    '🧊 O gelo',
    subCena('a regra e a exceção'),
    GELOS,
    abrirGelo,
    valor => { geloSessao = valor; }
  );
}

function abrirGelo(id) {
  abrirCenaLista(id, geloPorId, cena => { geloSessao = cena; }, pintarGelo, telaGelos);
}

export function pintarGelo() {
  pintarCenaLista(geloSessao, {
    rota: 'gelo',
    aoLista: telaGelos,
    repintar: pintarGelo,
    avaliar: avaliarGelo,
    registrar: registrarGelo,
    tituloFim: 'Gelo marcado!'
  });
}

export function telaLimites() {
  listarCena(
    'limite',
    '🚥 O limite',
    subCena('o número e a resposta'),
    LIMITES,
    abrirLimite,
    valor => { limiteSessao = valor; }
  );
}

function abrirLimite(id) {
  abrirCenaLista(id, limitePorId, cena => { limiteSessao = cena; }, pintarLimite, telaLimites);
}

export function pintarLimite() {
  pintarCenaLista(limiteSessao, {
    rota: 'limite',
    aoLista: telaLimites,
    repintar: pintarLimite,
    avaliar: avaliarLimite,
    registrar: registrarLimite,
    tituloFim: 'Limite dito!'
  });
}

export function telaCanarios() {
  listarCena(
    'canario',
    '🐤 O canário',
    subCena('o alvo e a saúde'),
    CANARIOS,
    abrirCanario,
    valor => { canarioSessao = valor; }
  );
}

function abrirCanario(id) {
  abrirCenaLista(id, canarioPorId, cena => { canarioSessao = cena; }, pintarCanario, telaCanarios);
}

export function pintarCanario() {
  pintarCenaLista(canarioSessao, {
    rota: 'canario',
    aoLista: telaCanarios,
    repintar: pintarCanario,
    avaliar: avaliarCanario,
    registrar: registrarCanario,
    tituloFim: 'Canário observado!'
  });
}

export function telaDespedidas() {
  listarCena(
    'despedida',
    '📭 A despedida',
    subCena('a data e a troca'),
    DESPEDIDAS,
    abrirDespedida,
    valor => { despedidaSessao = valor; }
  );
}

function abrirDespedida(id) {
  abrirCenaLista(id, despedidaPorId, cena => { despedidaSessao = cena; }, pintarDespedida, telaDespedidas);
}

export function pintarDespedida() {
  pintarCenaLista(despedidaSessao, {
    rota: 'despedida',
    aoLista: telaDespedidas,
    repintar: pintarDespedida,
    avaliar: avaliarDespedida,
    registrar: registrarDespedida,
    tituloFim: 'Despedida dita!'
  });
}

export function telaRepeticoes() {
  listarCena(
    'repeticao',
    '🪝 A repetição',
    subCena('a chegada e a segunda vez'),
    REPETICOES,
    abrirRepeticao,
    valor => { repeticaoSessao = valor; }
  );
}

function abrirRepeticao(id) {
  abrirCenaLista(id, repeticaoPorId, cena => { repeticaoSessao = cena; }, pintarRepeticao, telaRepeticoes);
}

export function pintarRepeticao() {
  pintarCenaLista(repeticaoSessao, {
    rota: 'repeticao',
    aoLista: telaRepeticoes,
    repintar: pintarRepeticao,
    avaliar: avaliarRepeticao,
    registrar: registrarRepeticao,
    tituloFim: 'Repetição explicada!'
  });
}

export function telaCargas() {
  listarCena(
    'carga',
    '🏋️ A carga',
    subCena('o tempo e o lugar'),
    CARGAS,
    abrirCarga,
    valor => { cargaSessao = valor; }
  );
}

function abrirCarga(id) {
  abrirCenaLista(id, cargaPorId, cena => { cargaSessao = cena; }, pintarCarga, telaCargas);
}

export function pintarCarga() {
  pintarCenaLista(cargaSessao, {
    rota: 'carga',
    aoLista: telaCargas,
    repintar: pintarCarga,
    avaliar: avaliarCarga,
    registrar: registrarCarga,
    tituloFim: 'Carga contada!'
  });
}

export function telaBoletins() {
  listarCena(
    'boletim',
    '📰 O boletim',
    subCena('a lista e a leitura'),
    BOLETINS,
    abrirBoletim,
    valor => { boletimSessao = valor; }
  );
}

function abrirBoletim(id) {
  abrirCenaLista(id, boletimPorId, cena => { boletimSessao = cena; }, pintarBoletim, telaBoletins);
}

export function pintarBoletim() {
  pintarCenaLista(boletimSessao, {
    rota: 'boletim',
    aoLista: telaBoletins,
    repintar: pintarBoletim,
    avaliar: avaliarBoletim,
    registrar: registrarBoletim,
    tituloFim: 'Boletim lido!'
  });
}

export function telaDonos() {
  listarCena(
    'dono',
    '🪪 Quem aprova',
    subCena('a pasta e o merge'),
    DONOS,
    abrirDono,
    valor => { donoSessao = valor; }
  );
}

function abrirDono(id) {
  abrirCenaLista(id, donoPorId, cena => { donoSessao = cena; }, pintarDono, telaDonos);
}

export function pintarDono() {
  pintarCenaLista(donoSessao, {
    rota: 'dono',
    aoLista: telaDonos,
    repintar: pintarDono,
    avaliar: avaliarDono,
    registrar: registrarDono,
    tituloFim: 'Dono combinado!'
  });
}

export let brechaSessao = null;
export let mudaSessao = null;
export let gauchoSessao = null;
export let radarSessao = null;
export let aplausoSessao = null;
export let gripeSessao = null;
export let pmSessao = null;
export let laudoSessao = null;
export let rumoSessao = null;
export let acessoSessao = null;
export let licencaSessao = null;
export let jargaoSessao = null;
export let bandeiraSessao = null;
export let geloSessao = null;
export let limiteSessao = null;
export let canarioSessao = null;
export let despedidaSessao = null;
export let repeticaoSessao = null;
export let cargaSessao = null;
export let boletimSessao = null;
export let donoSessao = null;

export function telasDeCombinados() {
  return {
    brecha: telaBrechas,
    muda: telaMudas,
    gaucho: telaGauchos,
    radar: telaRadares,
    aplauso: telaAplausos,
    gripe: telaGripes,
    pm: telaPms,
    laudo: telaLaudos,
    rumo: telaRumos,
    acesso: telaAcessos,
    licenca: telaLicencas,
    jargao: telaJargoes,
    bandeira: telaBandeiras,
    gelo: telaGelos,
    limite: telaLimites,
    canario: telaCanarios,
    despedida: telaDespedidas,
    repeticao: telaRepeticoes,
    carga: telaCargas,
    boletim: telaBoletins,
    dono: telaDonos
  };
}

export function rotasDeCombinados() {
  return {
    brecha: () => (brechaSessao && !brechaSessao.concluido ? pintarBrecha() : telaBrechas()),
    muda: () => (mudaSessao && !mudaSessao.concluido ? pintarMuda() : telaMudas()),
    gaucho: () => (gauchoSessao && !gauchoSessao.concluido ? pintarGaucho() : telaGauchos()),
    radar: () => (radarSessao && !radarSessao.concluido ? pintarRadar() : telaRadares()),
    aplauso: () => (aplausoSessao && !aplausoSessao.concluido ? pintarAplauso() : telaAplausos()),
    gripe: () => (gripeSessao && !gripeSessao.concluido ? pintarGripe() : telaGripes()),
    pm: () => (pmSessao && !pmSessao.concluido ? pintarPm() : telaPms()),
    laudo: () => (laudoSessao && !laudoSessao.concluido ? pintarLaudo() : telaLaudos()),
    rumo: () => (rumoSessao && !rumoSessao.concluido ? pintarRumo() : telaRumos()),
    acesso: () => (acessoSessao && !acessoSessao.concluido ? pintarAcesso() : telaAcessos()),
    licenca: () => (licencaSessao && !licencaSessao.concluido ? pintarLicenca() : telaLicencas()),
    jargao: () => (jargaoSessao && !jargaoSessao.concluido ? pintarJargao() : telaJargoes()),
    bandeira: () => (bandeiraSessao && !bandeiraSessao.concluido ? pintarBandeira() : telaBandeiras()),
    gelo: () => (geloSessao && !geloSessao.concluido ? pintarGelo() : telaGelos()),
    limite: () => (limiteSessao && !limiteSessao.concluido ? pintarLimite() : telaLimites()),
    canario: () => (canarioSessao && !canarioSessao.concluido ? pintarCanario() : telaCanarios()),
    despedida: () => (despedidaSessao && !despedidaSessao.concluido ? pintarDespedida() : telaDespedidas()),
    repeticao: () => (repeticaoSessao && !repeticaoSessao.concluido ? pintarRepeticao() : telaRepeticoes()),
    carga: () => (cargaSessao && !cargaSessao.concluido ? pintarCarga() : telaCargas()),
    boletim: () => (boletimSessao && !boletimSessao.concluido ? pintarBoletim() : telaBoletins()),
    dono: () => (donoSessao && !donoSessao.concluido ? pintarDono() : telaDonos())
  };
}
