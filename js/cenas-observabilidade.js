// Cenas de observabilidade e incidentes, do histogram ao incident.

import { registrarHistogram, registrarGauge, registrarBackfill, registrarSkew, registrarHotspot, registrarTail, registrarSlo, registrarSli, registrarProbe, registrarTrace, registrarScrape, registrarRollup, registrarWebhook, registrarFanout, registrarIngest, registrarOtel, registrarSampler, registrarExemplar, registrarEgress, registrarGateway, registrarFailover, registrarOncall, registrarSeverity, registrarIncident } from './game.js';
import { HISTOGRAMS, histogramPorId, avaliarHistogram, GAUGES, gaugePorId, avaliarGauge, BACKFILLS, backfillPorId, avaliarBackfill } from './histogram.js';
import { SKEWS, skewPorId, avaliarSkew, HOTSPOTS, hotspotPorId, avaliarHotspot, TAILS, tailPorId, avaliarTail } from './skew.js';
import { SLOS, sloPorId, avaliarSlo, SLIS, sliPorId, avaliarSli, PROBES, probePorId, avaliarProbe } from './slo.js';
import { TRACES, tracePorId, avaliarTrace, SCRAPES, scrapePorId, avaliarScrape, ROLLUPS, rollupPorId, avaliarRollup } from './trace.js';
import { WEBHOOKS, webhookPorId, avaliarWebhook, FANOUTS, fanoutPorId, avaliarFanout, INGESTS, ingestPorId, avaliarIngest } from './webhook.js';
import { OTELS, otelPorId, avaliarOtel, SAMPLERS, samplerPorId, avaliarSampler, EXEMPLARS, exemplarPorId, avaliarExemplar } from './otel.js';
import { EGRESSES, egressPorId, avaliarEgress, GATEWAYS, gatewayPorId, avaliarGateway, FAILOVERS, failoverPorId, avaliarFailover } from './egress.js';
import { ONCALLS, oncallPorId, avaliarOncall, SEVERITIES, severityPorId, avaliarSeverity, INCIDENTS, incidentPorId, avaliarIncident } from './oncall.js';
import { subCena, listarCena, abrirCenaLista, pintarCenaLista } from './motor-cenas.js';

export function telaHistograms() {
  listarCena('histogram', '📊 O histogram', subCena('conta e segue'), HISTOGRAMS, abrirHistogram, valor => { histogramSessao = valor; });
}

function abrirHistogram(id) {
  abrirCenaLista(id, histogramPorId, cena => { histogramSessao = cena; }, pintarHistogram, telaHistograms);
}

export function pintarHistogram() {
  pintarCenaLista(histogramSessao, {
    rota: 'histogram', aoLista: telaHistograms, repintar: pintarHistogram,
    avaliar: avaliarHistogram, registrar: registrarHistogram, tituloFim: 'Histogram no alvo!'
  });
}

export function telaGauges() {
  listarCena('gauge', '🌡️ O gauge', subCena('mostra e segue'), GAUGES, abrirGauge, valor => { gaugeSessao = valor; });
}

function abrirGauge(id) {
  abrirCenaLista(id, gaugePorId, cena => { gaugeSessao = cena; }, pintarGauge, telaGauges);
}

export function pintarGauge() {
  pintarCenaLista(gaugeSessao, {
    rota: 'gauge', aoLista: telaGauges, repintar: pintarGauge,
    avaliar: avaliarGauge, registrar: registrarGauge, tituloFim: 'Gauge no alvo!'
  });
}

export function telaBackfills() {
  listarCena('backfill', '🪣 O backfill', subCena('enche e segue'), BACKFILLS, abrirBackfill, valor => { backfillSessao = valor; });
}

function abrirBackfill(id) {
  abrirCenaLista(id, backfillPorId, cena => { backfillSessao = cena; }, pintarBackfill, telaBackfills);
}

export function pintarBackfill() {
  pintarCenaLista(backfillSessao, {
    rota: 'backfill', aoLista: telaBackfills, repintar: pintarBackfill,
    avaliar: avaliarBackfill, registrar: registrarBackfill,     tituloFim: 'Backfill no alvo!'
  });
}

export function telaSkews() {
  listarCena('skew', '📏 O skew', subCena('entorta e segue'), SKEWS, abrirSkew, valor => { skewSessao = valor; });
}

function abrirSkew(id) {
  abrirCenaLista(id, skewPorId, cena => { skewSessao = cena; }, pintarSkew, telaSkews);
}

export function pintarSkew() {
  pintarCenaLista(skewSessao, {
    rota: 'skew', aoLista: telaSkews, repintar: pintarSkew,
    avaliar: avaliarSkew, registrar: registrarSkew, tituloFim: 'Skew no alvo!'
  });
}

export function telaHotspots() {
  listarCena('hotspot', '🌶️ O hotspot', subCena('esquenta e segue'), HOTSPOTS, abrirHotspot, valor => { hotspotSessao = valor; });
}

function abrirHotspot(id) {
  abrirCenaLista(id, hotspotPorId, cena => { hotspotSessao = cena; }, pintarHotspot, telaHotspots);
}

export function pintarHotspot() {
  pintarCenaLista(hotspotSessao, {
    rota: 'hotspot', aoLista: telaHotspots, repintar: pintarHotspot,
    avaliar: avaliarHotspot, registrar: registrarHotspot, tituloFim: 'Hotspot no alvo!'
  });
}

export function telaTails() {
  listarCena('tail', '🐌 O tail', subCena('atrasa e segue'), TAILS, abrirTail, valor => { tailSessao = valor; });
}

function abrirTail(id) {
  abrirCenaLista(id, tailPorId, cena => { tailSessao = cena; }, pintarTail, telaTails);
}

export function pintarTail() {
  pintarCenaLista(tailSessao, {
    rota: 'tail', aoLista: telaTails, repintar: pintarTail,
    avaliar: avaliarTail, registrar: registrarTail,     tituloFim: 'Tail no alvo!'
  });
}

export function telaSlos() {
  listarCena('slo', '🎯 O slo', subCena('marca e segue'), SLOS, abrirSlo, valor => { sloSessao = valor; });
}

function abrirSlo(id) {
  abrirCenaLista(id, sloPorId, cena => { sloSessao = cena; }, pintarSlo, telaSlos);
}

export function pintarSlo() {
  pintarCenaLista(sloSessao, {
    rota: 'slo', aoLista: telaSlos, repintar: pintarSlo,
    avaliar: avaliarSlo, registrar: registrarSlo, tituloFim: 'Slo no alvo!'
  });
}

export function telaSlis() {
  listarCena('sli', '📐 O sli', subCena('mede e segue'), SLIS, abrirSli, valor => { sliSessao = valor; });
}

function abrirSli(id) {
  abrirCenaLista(id, sliPorId, cena => { sliSessao = cena; }, pintarSli, telaSlis);
}

export function pintarSli() {
  pintarCenaLista(sliSessao, {
    rota: 'sli', aoLista: telaSlis, repintar: pintarSli,
    avaliar: avaliarSli, registrar: registrarSli, tituloFim: 'Sli no alvo!'
  });
}

export function telaProbes() {
  listarCena('probe', '📡 O probe', subCena('testa e segue'), PROBES, abrirProbe, valor => { probeSessao = valor; });
}

function abrirProbe(id) {
  abrirCenaLista(id, probePorId, cena => { probeSessao = cena; }, pintarProbe, telaProbes);
}

export function pintarProbe() {
  pintarCenaLista(probeSessao, {
    rota: 'probe', aoLista: telaProbes, repintar: pintarProbe,
    avaliar: avaliarProbe, registrar: registrarProbe, tituloFim: 'Probe no alvo!'
  });
}

export function telaTraces() {
  listarCena('trace', '🧵 O trace', subCena('segue e fecha'), TRACES, abrirTrace, valor => { traceSessao = valor; });
}

function abrirTrace(id) {
  abrirCenaLista(id, tracePorId, cena => { traceSessao = cena; }, pintarTrace, telaTraces);
}

export function pintarTrace() {
  pintarCenaLista(traceSessao, {
    rota: 'trace', aoLista: telaTraces, repintar: pintarTrace,
    avaliar: avaliarTrace, registrar: registrarTrace, tituloFim: 'Trace no alvo!'
  });
}

export function telaScrapes() {
  listarCena('scrape', '🧹 O scrape', subCena('lê e fecha'), SCRAPES, abrirScrape, valor => { scrapeSessao = valor; });
}

function abrirScrape(id) {
  abrirCenaLista(id, scrapePorId, cena => { scrapeSessao = cena; }, pintarScrape, telaScrapes);
}

export function pintarScrape() {
  pintarCenaLista(scrapeSessao, {
    rota: 'scrape', aoLista: telaScrapes, repintar: pintarScrape,
    avaliar: avaliarScrape, registrar: registrarScrape, tituloFim: 'Scrape no alvo!'
  });
}

export function telaRollups() {
  listarCena('rollup', '🧮 O rollup', subCena('soma e fecha'), ROLLUPS, abrirRollup, valor => { rollupSessao = valor; });
}

function abrirRollup(id) {
  abrirCenaLista(id, rollupPorId, cena => { rollupSessao = cena; }, pintarRollup, telaRollups);
}

export function pintarRollup() {
  pintarCenaLista(rollupSessao, {
    rota: 'rollup', aoLista: telaRollups, repintar: pintarRollup,
    avaliar: avaliarRollup, registrar: registrarRollup, tituloFim: 'Rollup no alvo!'
  });
}

export function telaWebhooks() {
  listarCena('webhook', '🪝 O webhook', subCena('avisa e fecha'), WEBHOOKS, abrirWebhook, valor => { webhookSessao = valor; });
}

function abrirWebhook(id) {
  abrirCenaLista(id, webhookPorId, cena => { webhookSessao = cena; }, pintarWebhook, telaWebhooks);
}

export function pintarWebhook() {
  pintarCenaLista(webhookSessao, {
    rota: 'webhook', aoLista: telaWebhooks, repintar: pintarWebhook,
    avaliar: avaliarWebhook, registrar: registrarWebhook, tituloFim: 'Webhook no alvo!'
  });
}

export function telaFanouts() {
  listarCena('fanout', '🔀 O fanout', subCena('espalha e fecha'), FANOUTS, abrirFanout, valor => { fanoutSessao = valor; });
}

function abrirFanout(id) {
  abrirCenaLista(id, fanoutPorId, cena => { fanoutSessao = cena; }, pintarFanout, telaFanouts);
}

export function pintarFanout() {
  pintarCenaLista(fanoutSessao, {
    rota: 'fanout', aoLista: telaFanouts, repintar: pintarFanout,
    avaliar: avaliarFanout, registrar: registrarFanout, tituloFim: 'Fanout no alvo!'
  });
}

export function telaIngests() {
  listarCena('ingest', '📬 O ingest', subCena('recebe e fecha'), INGESTS, abrirIngest, valor => { ingestSessao = valor; });
}

function abrirIngest(id) {
  abrirCenaLista(id, ingestPorId, cena => { ingestSessao = cena; }, pintarIngest, telaIngests);
}

export function pintarIngest() {
  pintarCenaLista(ingestSessao, {
    rota: 'ingest', aoLista: telaIngests, repintar: pintarIngest,
    avaliar: avaliarIngest, registrar: registrarIngest, tituloFim: 'Ingest no alvo!'
  });
}

export function telaOtels() {
  listarCena('otel', '📤 O otel', subCena('exporta e fecha'), OTELS, abrirOtel, valor => { otelSessao = valor; });
}

function abrirOtel(id) {
  abrirCenaLista(id, otelPorId, cena => { otelSessao = cena; }, pintarOtel, telaOtels);
}

export function pintarOtel() {
  pintarCenaLista(otelSessao, {
    rota: 'otel', aoLista: telaOtels, repintar: pintarOtel,
    avaliar: avaliarOtel, registrar: registrarOtel, tituloFim: 'Otel no alvo!'
  });
}

export function telaSamplers() {
  listarCena('sampler', '🎚️ O sampler', subCena('escolhe e fecha'), SAMPLERS, abrirSampler, valor => { samplerSessao = valor; });
}

function abrirSampler(id) {
  abrirCenaLista(id, samplerPorId, cena => { samplerSessao = cena; }, pintarSampler, telaSamplers);
}

export function pintarSampler() {
  pintarCenaLista(samplerSessao, {
    rota: 'sampler', aoLista: telaSamplers, repintar: pintarSampler,
    avaliar: avaliarSampler, registrar: registrarSampler, tituloFim: 'Sampler no alvo!'
  });
}

export function telaExemplars() {
  listarCena('exemplar', '📌 O exemplar', subCena('marca e fecha'), EXEMPLARS, abrirExemplar, valor => { exemplarSessao = valor; });
}

function abrirExemplar(id) {
  abrirCenaLista(id, exemplarPorId, cena => { exemplarSessao = cena; }, pintarExemplar, telaExemplars);
}

export function pintarExemplar() {
  pintarCenaLista(exemplarSessao, {
    rota: 'exemplar', aoLista: telaExemplars, repintar: pintarExemplar,
    avaliar: avaliarExemplar, registrar: registrarExemplar, tituloFim: 'Exemplar no alvo!'
  });
}

export function telaEgresses() {
  listarCena('egress', '📦 O egress', subCena('solta e fecha'), EGRESSES, abrirEgress, valor => { egressSessao = valor; });
}

function abrirEgress(id) {
  abrirCenaLista(id, egressPorId, cena => { egressSessao = cena; }, pintarEgress, telaEgresses);
}

export function pintarEgress() {
  pintarCenaLista(egressSessao, {
    rota: 'egress', aoLista: telaEgresses, repintar: pintarEgress,
    avaliar: avaliarEgress, registrar: registrarEgress, tituloFim: 'Egress no alvo!'
  });
}

export function telaGateways() {
  listarCena('gateway', '🚪 O gateway', subCena('abre e fecha'), GATEWAYS, abrirGateway, valor => { gatewaySessao = valor; });
}

function abrirGateway(id) {
  abrirCenaLista(id, gatewayPorId, cena => { gatewaySessao = cena; }, pintarGateway, telaGateways);
}

export function pintarGateway() {
  pintarCenaLista(gatewaySessao, {
    rota: 'gateway', aoLista: telaGateways, repintar: pintarGateway,
    avaliar: avaliarGateway, registrar: registrarGateway, tituloFim: 'Gateway no alvo!'
  });
}

export function telaFailovers() {
  listarCena('failover', '🔄 O failover', subCena('troca e fecha'), FAILOVERS, abrirFailover, valor => { failoverSessao = valor; });
}

function abrirFailover(id) {
  abrirCenaLista(id, failoverPorId, cena => { failoverSessao = cena; }, pintarFailover, telaFailovers);
}

export function pintarFailover() {
  pintarCenaLista(failoverSessao, {
    rota: 'failover', aoLista: telaFailovers, repintar: pintarFailover,
    avaliar: avaliarFailover, registrar: registrarFailover, tituloFim: 'Failover no alvo!'
  });
}

export function telaOncalls() {
  listarCena('oncall', '📟 O oncall', subCena('cobre e fecha'), ONCALLS, abrirOncall, valor => { oncallSessao = valor; });
}

function abrirOncall(id) {
  abrirCenaLista(id, oncallPorId, cena => { oncallSessao = cena; }, pintarOncall, telaOncalls);
}

export function pintarOncall() {
  pintarCenaLista(oncallSessao, {
    rota: 'oncall', aoLista: telaOncalls, repintar: pintarOncall,
    avaliar: avaliarOncall, registrar: registrarOncall, tituloFim: 'Oncall no alvo!'
  });
}

export function telaSeverities() {
  listarCena('severity', '🚨 O severity', subCena('marca e fecha'), SEVERITIES, abrirSeverity, valor => { severitySessao = valor; });
}

function abrirSeverity(id) {
  abrirCenaLista(id, severityPorId, cena => { severitySessao = cena; }, pintarSeverity, telaSeverities);
}

export function pintarSeverity() {
  pintarCenaLista(severitySessao, {
    rota: 'severity', aoLista: telaSeverities, repintar: pintarSeverity,
    avaliar: avaliarSeverity, registrar: registrarSeverity, tituloFim: 'Severity no alvo!'
  });
}

export function telaIncidents() {
  listarCena('incident', '🧯 O incident', subCena('abre e fecha'), INCIDENTS, abrirIncident, valor => { incidentSessao = valor; });
}

function abrirIncident(id) {
  abrirCenaLista(id, incidentPorId, cena => { incidentSessao = cena; }, pintarIncident, telaIncidents);
}

export function pintarIncident() {
  pintarCenaLista(incidentSessao, {
    rota: 'incident', aoLista: telaIncidents, repintar: pintarIncident,
    avaliar: avaliarIncident, registrar: registrarIncident, tituloFim: 'Incident no alvo!'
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

export function telasDeObservabilidade() {
  return {
    histogram: telaHistograms,
    gauge: telaGauges,
    backfill: telaBackfills,
    skew: telaSkews,
    hotspot: telaHotspots,
    tail: telaTails,
    slo: telaSlos,
    sli: telaSlis,
    probe: telaProbes,
    trace: telaTraces,
    scrape: telaScrapes,
    rollup: telaRollups,
    webhook: telaWebhooks,
    fanout: telaFanouts,
    ingest: telaIngests,
    otel: telaOtels,
    sampler: telaSamplers,
    exemplar: telaExemplars,
    egress: telaEgresses,
    gateway: telaGateways,
    failover: telaFailovers,
    oncall: telaOncalls,
    severity: telaSeverities,
    incident: telaIncidents
  };
}

export function rotasDeObservabilidade() {
  return {
    histogram: () => (histogramSessao && !histogramSessao.concluido ? pintarHistogram() : telaHistograms()),
    gauge: () => (gaugeSessao && !gaugeSessao.concluido ? pintarGauge() : telaGauges()),
    backfill: () => (backfillSessao && !backfillSessao.concluido ? pintarBackfill() : telaBackfills()),
    skew: () => (skewSessao && !skewSessao.concluido ? pintarSkew() : telaSkews()),
    hotspot: () => (hotspotSessao && !hotspotSessao.concluido ? pintarHotspot() : telaHotspots()),
    tail: () => (tailSessao && !tailSessao.concluido ? pintarTail() : telaTails()),
    slo: () => (sloSessao && !sloSessao.concluido ? pintarSlo() : telaSlos()),
    sli: () => (sliSessao && !sliSessao.concluido ? pintarSli() : telaSlis()),
    probe: () => (probeSessao && !probeSessao.concluido ? pintarProbe() : telaProbes()),
    trace: () => (traceSessao && !traceSessao.concluido ? pintarTrace() : telaTraces()),
    scrape: () => (scrapeSessao && !scrapeSessao.concluido ? pintarScrape() : telaScrapes()),
    rollup: () => (rollupSessao && !rollupSessao.concluido ? pintarRollup() : telaRollups()),
    webhook: () => (webhookSessao && !webhookSessao.concluido ? pintarWebhook() : telaWebhooks()),
    fanout: () => (fanoutSessao && !fanoutSessao.concluido ? pintarFanout() : telaFanouts()),
    ingest: () => (ingestSessao && !ingestSessao.concluido ? pintarIngest() : telaIngests()),
    otel: () => (otelSessao && !otelSessao.concluido ? pintarOtel() : telaOtels()),
    sampler: () => (samplerSessao && !samplerSessao.concluido ? pintarSampler() : telaSamplers()),
    exemplar: () => (exemplarSessao && !exemplarSessao.concluido ? pintarExemplar() : telaExemplars()),
    egress: () => (egressSessao && !egressSessao.concluido ? pintarEgress() : telaEgresses()),
    gateway: () => (gatewaySessao && !gatewaySessao.concluido ? pintarGateway() : telaGateways()),
    failover: () => (failoverSessao && !failoverSessao.concluido ? pintarFailover() : telaFailovers()),
    oncall: () => (oncallSessao && !oncallSessao.concluido ? pintarOncall() : telaOncalls()),
    severity: () => (severitySessao && !severitySessao.concluido ? pintarSeverity() : telaSeverities()),
    incident: () => (incidentSessao && !incidentSessao.concluido ? pintarIncident() : telaIncidents())
  };
}
