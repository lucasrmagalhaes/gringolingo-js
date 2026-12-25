// Cenas de observabilidade e incidentes, do histogram ao incident.

import { registrarHistogram, registrarGauge, registrarBackfill, registrarSkew, registrarHotspot, registrarTail, registrarSlo, registrarSli, registrarProbe, registrarTrace, registrarScrape, registrarRollup, registrarWebhook, registrarFanout, registrarIngest, registrarOtel, registrarSampler, registrarExemplar, registrarEgress, registrarGateway, registrarFailover, registrarOncall, registrarSeverity, registrarIncident } from './game.js';
import { T } from './nucleo.js';
import { subCena, listarCena, abrirCenaLista, pintarCenaLista } from './motor-cenas.js';

export function telaHistograms() {
  listarCena('histogram', '📊 O histogram', subCena('conta e segue'), T.HISTOGRAMS, abrirHistogram, valor => { histogramSessao = valor; });
}

function abrirHistogram(id) {
  abrirCenaLista(id, T.histogramPorId, cena => { histogramSessao = cena; }, pintarHistogram, telaHistograms);
}

export function pintarHistogram() {
  pintarCenaLista(histogramSessao, {
    rota: 'histogram', aoLista: telaHistograms, repintar: pintarHistogram,
    avaliar: T.avaliarHistogram, registrar: registrarHistogram, tituloFim: 'Histogram no alvo!'
  });
}

export function telaGauges() {
  listarCena('gauge', '🌡️ O gauge', subCena('mostra e segue'), T.GAUGES, abrirGauge, valor => { gaugeSessao = valor; });
}

function abrirGauge(id) {
  abrirCenaLista(id, T.gaugePorId, cena => { gaugeSessao = cena; }, pintarGauge, telaGauges);
}

export function pintarGauge() {
  pintarCenaLista(gaugeSessao, {
    rota: 'gauge', aoLista: telaGauges, repintar: pintarGauge,
    avaliar: T.avaliarGauge, registrar: registrarGauge, tituloFim: 'Gauge no alvo!'
  });
}

export function telaBackfills() {
  listarCena('backfill', '🪣 O backfill', subCena('enche e segue'), T.BACKFILLS, abrirBackfill, valor => { backfillSessao = valor; });
}

function abrirBackfill(id) {
  abrirCenaLista(id, T.backfillPorId, cena => { backfillSessao = cena; }, pintarBackfill, telaBackfills);
}

export function pintarBackfill() {
  pintarCenaLista(backfillSessao, {
    rota: 'backfill', aoLista: telaBackfills, repintar: pintarBackfill,
    avaliar: T.avaliarBackfill, registrar: registrarBackfill,     tituloFim: 'Backfill no alvo!'
  });
}

export function telaSkews() {
  listarCena('skew', '📏 O skew', subCena('entorta e segue'), T.SKEWS, abrirSkew, valor => { skewSessao = valor; });
}

function abrirSkew(id) {
  abrirCenaLista(id, T.skewPorId, cena => { skewSessao = cena; }, pintarSkew, telaSkews);
}

export function pintarSkew() {
  pintarCenaLista(skewSessao, {
    rota: 'skew', aoLista: telaSkews, repintar: pintarSkew,
    avaliar: T.avaliarSkew, registrar: registrarSkew, tituloFim: 'Skew no alvo!'
  });
}

export function telaHotspots() {
  listarCena('hotspot', '🌶️ O hotspot', subCena('esquenta e segue'), T.HOTSPOTS, abrirHotspot, valor => { hotspotSessao = valor; });
}

function abrirHotspot(id) {
  abrirCenaLista(id, T.hotspotPorId, cena => { hotspotSessao = cena; }, pintarHotspot, telaHotspots);
}

export function pintarHotspot() {
  pintarCenaLista(hotspotSessao, {
    rota: 'hotspot', aoLista: telaHotspots, repintar: pintarHotspot,
    avaliar: T.avaliarHotspot, registrar: registrarHotspot, tituloFim: 'Hotspot no alvo!'
  });
}

export function telaTails() {
  listarCena('tail', '🐌 O tail', subCena('atrasa e segue'), T.TAILS, abrirTail, valor => { tailSessao = valor; });
}

function abrirTail(id) {
  abrirCenaLista(id, T.tailPorId, cena => { tailSessao = cena; }, pintarTail, telaTails);
}

export function pintarTail() {
  pintarCenaLista(tailSessao, {
    rota: 'tail', aoLista: telaTails, repintar: pintarTail,
    avaliar: T.avaliarTail, registrar: registrarTail,     tituloFim: 'Tail no alvo!'
  });
}

export function telaSlos() {
  listarCena('slo', '🎯 O slo', subCena('marca e segue'), T.SLOS, abrirSlo, valor => { sloSessao = valor; });
}

function abrirSlo(id) {
  abrirCenaLista(id, T.sloPorId, cena => { sloSessao = cena; }, pintarSlo, telaSlos);
}

export function pintarSlo() {
  pintarCenaLista(sloSessao, {
    rota: 'slo', aoLista: telaSlos, repintar: pintarSlo,
    avaliar: T.avaliarSlo, registrar: registrarSlo, tituloFim: 'Slo no alvo!'
  });
}

export function telaSlis() {
  listarCena('sli', '📐 O sli', subCena('mede e segue'), T.SLIS, abrirSli, valor => { sliSessao = valor; });
}

function abrirSli(id) {
  abrirCenaLista(id, T.sliPorId, cena => { sliSessao = cena; }, pintarSli, telaSlis);
}

export function pintarSli() {
  pintarCenaLista(sliSessao, {
    rota: 'sli', aoLista: telaSlis, repintar: pintarSli,
    avaliar: T.avaliarSli, registrar: registrarSli, tituloFim: 'Sli no alvo!'
  });
}

export function telaProbes() {
  listarCena('probe', '📡 O probe', subCena('testa e segue'), T.PROBES, abrirProbe, valor => { probeSessao = valor; });
}

function abrirProbe(id) {
  abrirCenaLista(id, T.probePorId, cena => { probeSessao = cena; }, pintarProbe, telaProbes);
}

export function pintarProbe() {
  pintarCenaLista(probeSessao, {
    rota: 'probe', aoLista: telaProbes, repintar: pintarProbe,
    avaliar: T.avaliarProbe, registrar: registrarProbe, tituloFim: 'Probe no alvo!'
  });
}

export function telaTraces() {
  listarCena('trace', '🧵 O trace', subCena('segue e fecha'), T.TRACES, abrirTrace, valor => { traceSessao = valor; });
}

function abrirTrace(id) {
  abrirCenaLista(id, T.tracePorId, cena => { traceSessao = cena; }, pintarTrace, telaTraces);
}

export function pintarTrace() {
  pintarCenaLista(traceSessao, {
    rota: 'trace', aoLista: telaTraces, repintar: pintarTrace,
    avaliar: T.avaliarTrace, registrar: registrarTrace, tituloFim: 'Trace no alvo!'
  });
}

export function telaScrapes() {
  listarCena('scrape', '🧹 O scrape', subCena('lê e fecha'), T.SCRAPES, abrirScrape, valor => { scrapeSessao = valor; });
}

function abrirScrape(id) {
  abrirCenaLista(id, T.scrapePorId, cena => { scrapeSessao = cena; }, pintarScrape, telaScrapes);
}

export function pintarScrape() {
  pintarCenaLista(scrapeSessao, {
    rota: 'scrape', aoLista: telaScrapes, repintar: pintarScrape,
    avaliar: T.avaliarScrape, registrar: registrarScrape, tituloFim: 'Scrape no alvo!'
  });
}

export function telaRollups() {
  listarCena('rollup', '🧮 O rollup', subCena('soma e fecha'), T.ROLLUPS, abrirRollup, valor => { rollupSessao = valor; });
}

function abrirRollup(id) {
  abrirCenaLista(id, T.rollupPorId, cena => { rollupSessao = cena; }, pintarRollup, telaRollups);
}

export function pintarRollup() {
  pintarCenaLista(rollupSessao, {
    rota: 'rollup', aoLista: telaRollups, repintar: pintarRollup,
    avaliar: T.avaliarRollup, registrar: registrarRollup, tituloFim: 'Rollup no alvo!'
  });
}

export function telaWebhooks() {
  listarCena('webhook', '🪝 O webhook', subCena('avisa e fecha'), T.WEBHOOKS, abrirWebhook, valor => { webhookSessao = valor; });
}

function abrirWebhook(id) {
  abrirCenaLista(id, T.webhookPorId, cena => { webhookSessao = cena; }, pintarWebhook, telaWebhooks);
}

export function pintarWebhook() {
  pintarCenaLista(webhookSessao, {
    rota: 'webhook', aoLista: telaWebhooks, repintar: pintarWebhook,
    avaliar: T.avaliarWebhook, registrar: registrarWebhook, tituloFim: 'Webhook no alvo!'
  });
}

export function telaFanouts() {
  listarCena('fanout', '🔀 O fanout', subCena('espalha e fecha'), T.FANOUTS, abrirFanout, valor => { fanoutSessao = valor; });
}

function abrirFanout(id) {
  abrirCenaLista(id, T.fanoutPorId, cena => { fanoutSessao = cena; }, pintarFanout, telaFanouts);
}

export function pintarFanout() {
  pintarCenaLista(fanoutSessao, {
    rota: 'fanout', aoLista: telaFanouts, repintar: pintarFanout,
    avaliar: T.avaliarFanout, registrar: registrarFanout, tituloFim: 'Fanout no alvo!'
  });
}

export function telaIngests() {
  listarCena('ingest', '📬 O ingest', subCena('recebe e fecha'), T.INGESTS, abrirIngest, valor => { ingestSessao = valor; });
}

function abrirIngest(id) {
  abrirCenaLista(id, T.ingestPorId, cena => { ingestSessao = cena; }, pintarIngest, telaIngests);
}

export function pintarIngest() {
  pintarCenaLista(ingestSessao, {
    rota: 'ingest', aoLista: telaIngests, repintar: pintarIngest,
    avaliar: T.avaliarIngest, registrar: registrarIngest, tituloFim: 'Ingest no alvo!'
  });
}

export function telaOtels() {
  listarCena('otel', '📤 O otel', subCena('exporta e fecha'), T.OTELS, abrirOtel, valor => { otelSessao = valor; });
}

function abrirOtel(id) {
  abrirCenaLista(id, T.otelPorId, cena => { otelSessao = cena; }, pintarOtel, telaOtels);
}

export function pintarOtel() {
  pintarCenaLista(otelSessao, {
    rota: 'otel', aoLista: telaOtels, repintar: pintarOtel,
    avaliar: T.avaliarOtel, registrar: registrarOtel, tituloFim: 'Otel no alvo!'
  });
}

export function telaSamplers() {
  listarCena('sampler', '🎚️ O sampler', subCena('escolhe e fecha'), T.SAMPLERS, abrirSampler, valor => { samplerSessao = valor; });
}

function abrirSampler(id) {
  abrirCenaLista(id, T.samplerPorId, cena => { samplerSessao = cena; }, pintarSampler, telaSamplers);
}

export function pintarSampler() {
  pintarCenaLista(samplerSessao, {
    rota: 'sampler', aoLista: telaSamplers, repintar: pintarSampler,
    avaliar: T.avaliarSampler, registrar: registrarSampler, tituloFim: 'Sampler no alvo!'
  });
}

export function telaExemplars() {
  listarCena('exemplar', '📌 O exemplar', subCena('marca e fecha'), T.EXEMPLARS, abrirExemplar, valor => { exemplarSessao = valor; });
}

function abrirExemplar(id) {
  abrirCenaLista(id, T.exemplarPorId, cena => { exemplarSessao = cena; }, pintarExemplar, telaExemplars);
}

export function pintarExemplar() {
  pintarCenaLista(exemplarSessao, {
    rota: 'exemplar', aoLista: telaExemplars, repintar: pintarExemplar,
    avaliar: T.avaliarExemplar, registrar: registrarExemplar, tituloFim: 'Exemplar no alvo!'
  });
}

export function telaEgresses() {
  listarCena('egress', '📦 O egress', subCena('solta e fecha'), T.EGRESSES, abrirEgress, valor => { egressSessao = valor; });
}

function abrirEgress(id) {
  abrirCenaLista(id, T.egressPorId, cena => { egressSessao = cena; }, pintarEgress, telaEgresses);
}

export function pintarEgress() {
  pintarCenaLista(egressSessao, {
    rota: 'egress', aoLista: telaEgresses, repintar: pintarEgress,
    avaliar: T.avaliarEgress, registrar: registrarEgress, tituloFim: 'Egress no alvo!'
  });
}

export function telaGateways() {
  listarCena('gateway', '🚪 O gateway', subCena('abre e fecha'), T.GATEWAYS, abrirGateway, valor => { gatewaySessao = valor; });
}

function abrirGateway(id) {
  abrirCenaLista(id, T.gatewayPorId, cena => { gatewaySessao = cena; }, pintarGateway, telaGateways);
}

export function pintarGateway() {
  pintarCenaLista(gatewaySessao, {
    rota: 'gateway', aoLista: telaGateways, repintar: pintarGateway,
    avaliar: T.avaliarGateway, registrar: registrarGateway, tituloFim: 'Gateway no alvo!'
  });
}

export function telaFailovers() {
  listarCena('failover', '🔄 O failover', subCena('troca e fecha'), T.FAILOVERS, abrirFailover, valor => { failoverSessao = valor; });
}

function abrirFailover(id) {
  abrirCenaLista(id, T.failoverPorId, cena => { failoverSessao = cena; }, pintarFailover, telaFailovers);
}

export function pintarFailover() {
  pintarCenaLista(failoverSessao, {
    rota: 'failover', aoLista: telaFailovers, repintar: pintarFailover,
    avaliar: T.avaliarFailover, registrar: registrarFailover, tituloFim: 'Failover no alvo!'
  });
}

export function telaOncalls() {
  listarCena('oncall', '📟 O oncall', subCena('cobre e fecha'), T.ONCALLS, abrirOncall, valor => { oncallSessao = valor; });
}

function abrirOncall(id) {
  abrirCenaLista(id, T.oncallPorId, cena => { oncallSessao = cena; }, pintarOncall, telaOncalls);
}

export function pintarOncall() {
  pintarCenaLista(oncallSessao, {
    rota: 'oncall', aoLista: telaOncalls, repintar: pintarOncall,
    avaliar: T.avaliarOncall, registrar: registrarOncall, tituloFim: 'Oncall no alvo!'
  });
}

export function telaSeverities() {
  listarCena('severity', '🚨 O severity', subCena('marca e fecha'), T.SEVERITIES, abrirSeverity, valor => { severitySessao = valor; });
}

function abrirSeverity(id) {
  abrirCenaLista(id, T.severityPorId, cena => { severitySessao = cena; }, pintarSeverity, telaSeverities);
}

export function pintarSeverity() {
  pintarCenaLista(severitySessao, {
    rota: 'severity', aoLista: telaSeverities, repintar: pintarSeverity,
    avaliar: T.avaliarSeverity, registrar: registrarSeverity, tituloFim: 'Severity no alvo!'
  });
}

export function telaIncidents() {
  listarCena('incident', '🧯 O incident', subCena('abre e fecha'), T.INCIDENTS, abrirIncident, valor => { incidentSessao = valor; });
}

function abrirIncident(id) {
  abrirCenaLista(id, T.incidentPorId, cena => { incidentSessao = cena; }, pintarIncident, telaIncidents);
}

export function pintarIncident() {
  pintarCenaLista(incidentSessao, {
    rota: 'incident', aoLista: telaIncidents, repintar: pintarIncident,
    avaliar: T.avaliarIncident, registrar: registrarIncident, tituloFim: 'Incident no alvo!'
  });
}

export let histogramSessao = null;
export let gaugeSessao = null;
export let backfillSessao = null;
export let skewSessao = null;
export let hotspotSessao = null;
export let tailSessao = null;
export let sloSessao = null;
export let sliSessao = null;
export let probeSessao = null;
export let traceSessao = null;
export let scrapeSessao = null;
export let rollupSessao = null;
export let webhookSessao = null;
export let fanoutSessao = null;
export let ingestSessao = null;
export let otelSessao = null;
export let samplerSessao = null;
export let exemplarSessao = null;
export let egressSessao = null;
export let gatewaySessao = null;
export let failoverSessao = null;
export let oncallSessao = null;
export let severitySessao = null;
export let incidentSessao = null;
