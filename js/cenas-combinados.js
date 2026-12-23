// Cenas de avisos e combinados do time, da brecha ao dono.

import { registrarBrecha, registrarMuda, registrarGaucho, registrarRadar, registrarAplauso, registrarGripe, registrarPm, registrarLaudo, registrarRumo, registrarAcesso, registrarLicenca, registrarJargao, registrarBandeira, registrarGelo, registrarLimite, registrarCanario, registrarDespedida, registrarRepeticao, registrarCarga, registrarBoletim, registrarDono } from './game.js';
import { T } from './nucleo.js';
import { subCena, listarCena, abrirCenaLista, pintarCenaLista } from './motor-cenas.js';

export function telaBrechas() {
  listarCena(
    'brecha',
    '🔓 A falha',
    subCena('o furo e o conserto'),
    T.BRECHAS,
    abrirBrecha,
    valor => { brechaSessao = valor; }
  );
}

function abrirBrecha(id) {
  abrirCenaLista(id, T.brechaPorId, cena => { brechaSessao = cena; }, pintarBrecha, telaBrechas);
}

export function pintarBrecha() {
  pintarCenaLista(brechaSessao, {
    rota: 'brecha',
    aoLista: telaBrechas,
    repintar: pintarBrecha,
    avaliar: T.avaliarBrecha,
    registrar: registrarBrecha,
    tituloFim: 'Falha explicada!'
  });
}

export function telaMudas() {
  listarCena(
    'muda',
    '📐 A mudança',
    subCena('o pedido e a troca'),
    T.MUDAS,
    abrirMuda,
    valor => { mudaSessao = valor; }
  );
}

function abrirMuda(id) {
  abrirCenaLista(id, T.mudaPorId, cena => { mudaSessao = cena; }, pintarMuda, telaMudas);
}

export function pintarMuda() {
  pintarCenaLista(mudaSessao, {
    rota: 'muda',
    aoLista: telaMudas,
    repintar: pintarMuda,
    avaliar: T.avaliarMuda,
    registrar: registrarMuda,
    tituloFim: 'Mudança negociada!'
  });
}

export function telaGauchos() {
  listarCena(
    'gaucho',
    '🧉 O chimarrão',
    subCena('o lugar e o hábito'),
    T.GAUCHOS,
    abrirGaucho,
    valor => { gauchoSessao = valor; }
  );
}

function abrirGaucho(id) {
  abrirCenaLista(id, T.gauchoPorId, cena => { gauchoSessao = cena; }, pintarGaucho, telaGauchos);
}

export function pintarGaucho() {
  pintarCenaLista(gauchoSessao, {
    rota: 'gaucho',
    aoLista: telaGauchos,
    repintar: pintarGaucho,
    avaliar: T.avaliarGaucho,
    registrar: registrarGaucho,
    tituloFim: 'Sul contado!'
  });
}

export function telaRadares() {
  listarCena(
    'radar',
    '📡 O radar',
    subCena('o sinal e a leitura'),
    T.RADARS,
    abrirRadar,
    valor => { radarSessao = valor; }
  );
}

function abrirRadar(id) {
  abrirCenaLista(id, T.radarPorId, cena => { radarSessao = cena; }, pintarRadar, telaRadares);
}

export function pintarRadar() {
  pintarCenaLista(radarSessao, {
    rota: 'radar',
    aoLista: telaRadares,
    repintar: pintarRadar,
    avaliar: T.avaliarRadar,
    registrar: registrarRadar,
    tituloFim: 'Radar lido!'
  });
}

export function telaAplausos() {
  listarCena(
    'aplauso',
    '👏 O aplauso',
    subCena('o elogio e o nome'),
    T.APLAUSOS,
    abrirAplauso,
    valor => { aplausoSessao = valor; }
  );
}

function abrirAplauso(id) {
  abrirCenaLista(id, T.aplausoPorId, cena => { aplausoSessao = cena; }, pintarAplauso, telaAplausos);
}

export function pintarAplauso() {
  pintarCenaLista(aplausoSessao, {
    rota: 'aplauso',
    aoLista: telaAplausos,
    repintar: pintarAplauso,
    avaliar: T.avaliarAplauso,
    registrar: registrarAplauso,
    tituloFim: 'Time agradecido!'
  });
}

export function telaGripes() {
  listarCena(
    'gripe',
    '🤒 A gripe',
    subCena('o aviso e o plano'),
    T.GRIPES,
    abrirGripe,
    valor => { gripeSessao = valor; }
  );
}

function abrirGripe(id) {
  abrirCenaLista(id, T.gripePorId, cena => { gripeSessao = cena; }, pintarGripe, telaGripes);
}

export function pintarGripe() {
  pintarCenaLista(gripeSessao, {
    rota: 'gripe',
    aoLista: telaGripes,
    repintar: pintarGripe,
    avaliar: T.avaliarGripe,
    registrar: registrarGripe,
    tituloFim: 'Folga avisada!'
  });
}

export function telaPms() {
  listarCena(
    'pm',
    '📎 Com o PM',
    subCena('a data e a troca'),
    T.PMS,
    abrirPm,
    valor => { pmSessao = valor; }
  );
}

function abrirPm(id) {
  abrirCenaLista(id, T.pmPorId, cena => { pmSessao = cena; }, pintarPm, telaPms);
}

export function pintarPm() {
  pintarCenaLista(pmSessao, {
    rota: 'pm',
    aoLista: telaPms,
    repintar: pintarPm,
    avaliar: T.avaliarPm,
    registrar: registrarPm,
    tituloFim: 'Data combinada!'
  });
}

export function telaLaudos() {
  listarCena(
    'laudo',
    '📄 O laudo',
    subCena('o fato e a ação'),
    T.LAUDOS,
    abrirLaudo,
    valor => { laudoSessao = valor; }
  );
}

function abrirLaudo(id) {
  abrirCenaLista(id, T.laudoPorId, cena => { laudoSessao = cena; }, pintarLaudo, telaLaudos);
}

export function pintarLaudo() {
  pintarCenaLista(laudoSessao, {
    rota: 'laudo',
    aoLista: telaLaudos,
    repintar: pintarLaudo,
    avaliar: T.avaliarLaudo,
    registrar: registrarLaudo,
    tituloFim: 'Laudo fechado!'
  });
}

export function telaRumos() {
  listarCena(
    'rumo',
    '🔭 O rumo',
    subCena('o pedido e o passo'),
    T.RUMOS,
    abrirRumo,
    valor => { rumoSessao = valor; }
  );
}

function abrirRumo(id) {
  abrirCenaLista(id, T.rumoPorId, cena => { rumoSessao = cena; }, pintarRumo, telaRumos);
}

export function pintarRumo() {
  pintarCenaLista(rumoSessao, {
    rota: 'rumo',
    aoLista: telaRumos,
    repintar: pintarRumo,
    avaliar: T.avaliarRumo,
    registrar: registrarRumo,
    tituloFim: 'Rumo pedido!'
  });
}

export function telaAcessos() {
  listarCena(
    'acesso',
    '🔑 O acesso',
    subCena('o lugar e a ajuda'),
    T.ACESSOS,
    abrirAcesso,
    valor => { acessoSessao = valor; }
  );
}

function abrirAcesso(id) {
  abrirCenaLista(id, T.acessoPorId, cena => { acessoSessao = cena; }, pintarAcesso, telaAcessos);
}

export function pintarAcesso() {
  pintarCenaLista(acessoSessao, {
    rota: 'acesso',
    aoLista: telaAcessos,
    repintar: pintarAcesso,
    avaliar: T.avaliarAcesso,
    registrar: registrarAcesso,
    tituloFim: 'Acesso combinado!'
  });
}

export function telaLicencas() {
  listarCena(
    'licenca',
    '💳 A licença',
    subCena('o pedido e o valor'),
    T.LICENCAS,
    abrirLicenca,
    valor => { licencaSessao = valor; }
  );
}

function abrirLicenca(id) {
  abrirCenaLista(id, T.licencaPorId, cena => { licencaSessao = cena; }, pintarLicenca, telaLicencas);
}

export function pintarLicenca() {
  pintarCenaLista(licencaSessao, {
    rota: 'licenca',
    aoLista: telaLicencas,
    repintar: pintarLicenca,
    avaliar: T.avaliarLicenca,
    registrar: registrarLicenca,
    tituloFim: 'Licença pedida!'
  });
}

export function telaJargoes() {
  listarCena(
    'jargao',
    '🧾 Sem jargão',
    subCena('o simples e o efeito'),
    T.JARGOES,
    abrirJargao,
    valor => { jargaoSessao = valor; }
  );
}

function abrirJargao(id) {
  abrirCenaLista(id, T.jargaoPorId, cena => { jargaoSessao = cena; }, pintarJargao, telaJargoes);
}

export function pintarJargao() {
  pintarCenaLista(jargaoSessao, {
    rota: 'jargao',
    aoLista: telaJargoes,
    repintar: pintarJargao,
    avaliar: T.avaliarJargao,
    registrar: registrarJargao,
    tituloFim: 'Nota simples!'
  });
}

export function telaBandeiras() {
  listarCena(
    'bandeira',
    '🎚️ A bandeira',
    subCena('o plano e a saída'),
    T.BANDEIRAS,
    abrirBandeira,
    valor => { bandeiraSessao = valor; }
  );
}

function abrirBandeira(id) {
  abrirCenaLista(id, T.bandeiraPorId, cena => { bandeiraSessao = cena; }, pintarBandeira, telaBandeiras);
}

export function pintarBandeira() {
  pintarCenaLista(bandeiraSessao, {
    rota: 'bandeira',
    aoLista: telaBandeiras,
    repintar: pintarBandeira,
    avaliar: T.avaliarBandeira,
    registrar: registrarBandeira,
    tituloFim: 'Bandeira combinada!'
  });
}

export function telaGelos() {
  listarCena(
    'gelo',
    '🧊 O gelo',
    subCena('a regra e a exceção'),
    T.GELOS,
    abrirGelo,
    valor => { geloSessao = valor; }
  );
}

function abrirGelo(id) {
  abrirCenaLista(id, T.geloPorId, cena => { geloSessao = cena; }, pintarGelo, telaGelos);
}

export function pintarGelo() {
  pintarCenaLista(geloSessao, {
    rota: 'gelo',
    aoLista: telaGelos,
    repintar: pintarGelo,
    avaliar: T.avaliarGelo,
    registrar: registrarGelo,
    tituloFim: 'Gelo marcado!'
  });
}

export function telaLimites() {
  listarCena(
    'limite',
    '🚥 O limite',
    subCena('o número e a resposta'),
    T.LIMITES,
    abrirLimite,
    valor => { limiteSessao = valor; }
  );
}

function abrirLimite(id) {
  abrirCenaLista(id, T.limitePorId, cena => { limiteSessao = cena; }, pintarLimite, telaLimites);
}

export function pintarLimite() {
  pintarCenaLista(limiteSessao, {
    rota: 'limite',
    aoLista: telaLimites,
    repintar: pintarLimite,
    avaliar: T.avaliarLimite,
    registrar: registrarLimite,
    tituloFim: 'Limite dito!'
  });
}

export function telaCanarios() {
  listarCena(
    'canario',
    '🐤 O canário',
    subCena('o alvo e a saúde'),
    T.CANARIOS,
    abrirCanario,
    valor => { canarioSessao = valor; }
  );
}

function abrirCanario(id) {
  abrirCenaLista(id, T.canarioPorId, cena => { canarioSessao = cena; }, pintarCanario, telaCanarios);
}

export function pintarCanario() {
  pintarCenaLista(canarioSessao, {
    rota: 'canario',
    aoLista: telaCanarios,
    repintar: pintarCanario,
    avaliar: T.avaliarCanario,
    registrar: registrarCanario,
    tituloFim: 'Canário observado!'
  });
}

export function telaDespedidas() {
  listarCena(
    'despedida',
    '📭 A despedida',
    subCena('a data e a troca'),
    T.DESPEDIDAS,
    abrirDespedida,
    valor => { despedidaSessao = valor; }
  );
}

function abrirDespedida(id) {
  abrirCenaLista(id, T.despedidaPorId, cena => { despedidaSessao = cena; }, pintarDespedida, telaDespedidas);
}

export function pintarDespedida() {
  pintarCenaLista(despedidaSessao, {
    rota: 'despedida',
    aoLista: telaDespedidas,
    repintar: pintarDespedida,
    avaliar: T.avaliarDespedida,
    registrar: registrarDespedida,
    tituloFim: 'Despedida dita!'
  });
}

export function telaRepeticoes() {
  listarCena(
    'repeticao',
    '🪝 A repetição',
    subCena('a chegada e a segunda vez'),
    T.REPETICOES,
    abrirRepeticao,
    valor => { repeticaoSessao = valor; }
  );
}

function abrirRepeticao(id) {
  abrirCenaLista(id, T.repeticaoPorId, cena => { repeticaoSessao = cena; }, pintarRepeticao, telaRepeticoes);
}

export function pintarRepeticao() {
  pintarCenaLista(repeticaoSessao, {
    rota: 'repeticao',
    aoLista: telaRepeticoes,
    repintar: pintarRepeticao,
    avaliar: T.avaliarRepeticao,
    registrar: registrarRepeticao,
    tituloFim: 'Repetição explicada!'
  });
}

export function telaCargas() {
  listarCena(
    'carga',
    '🏋️ A carga',
    subCena('o tempo e o lugar'),
    T.CARGAS,
    abrirCarga,
    valor => { cargaSessao = valor; }
  );
}

function abrirCarga(id) {
  abrirCenaLista(id, T.cargaPorId, cena => { cargaSessao = cena; }, pintarCarga, telaCargas);
}

export function pintarCarga() {
  pintarCenaLista(cargaSessao, {
    rota: 'carga',
    aoLista: telaCargas,
    repintar: pintarCarga,
    avaliar: T.avaliarCarga,
    registrar: registrarCarga,
    tituloFim: 'Carga contada!'
  });
}

export function telaBoletins() {
  listarCena(
    'boletim',
    '📰 O boletim',
    subCena('a lista e a leitura'),
    T.BOLETINS,
    abrirBoletim,
    valor => { boletimSessao = valor; }
  );
}

function abrirBoletim(id) {
  abrirCenaLista(id, T.boletimPorId, cena => { boletimSessao = cena; }, pintarBoletim, telaBoletins);
}

export function pintarBoletim() {
  pintarCenaLista(boletimSessao, {
    rota: 'boletim',
    aoLista: telaBoletins,
    repintar: pintarBoletim,
    avaliar: T.avaliarBoletim,
    registrar: registrarBoletim,
    tituloFim: 'Boletim lido!'
  });
}

export function telaDonos() {
  listarCena(
    'dono',
    '🪪 Quem aprova',
    subCena('a pasta e o merge'),
    T.DONOS,
    abrirDono,
    valor => { donoSessao = valor; }
  );
}

function abrirDono(id) {
  abrirCenaLista(id, T.donoPorId, cena => { donoSessao = cena; }, pintarDono, telaDonos);
}

export function pintarDono() {
  pintarCenaLista(donoSessao, {
    rota: 'dono',
    aoLista: telaDonos,
    repintar: pintarDono,
    avaliar: T.avaliarDono,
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
