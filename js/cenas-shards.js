// Cenas de shards, votos e armazenamento, do shard ao fence.

import { registrarShard, registrarRebalance, registrarSplit, registrarWatermark, registrarBarrier, registrarAlign, registrarWitness, registrarVoter, registrarLearner, registrarChecksum, registrarBulkhead, registrarFallback, registrarTombstone, registrarPurge, registrarReclaim, registrarJournal, registrarSegment, registrarSpill, registrarStripe, registrarParity, registrarRebuild, registrarEpoch, registrarBallot, registrarFence } from './game.js';
import { T } from './nucleo.js';
import { subCena, listarCena, abrirCenaLista, pintarCenaLista } from './motor-cenas.js';

export function telaShards() {
  listarCena(
    'shard',
    '🧩 O shard',
    subCena('guarda e segue'),
    T.SHARDS,
    abrirShard,
    valor => { shardSessao = valor; }
  );
}

function abrirShard(id) {
  abrirCenaLista(id, T.shardPorId, cena => { shardSessao = cena; }, pintarShard, telaShards);
}

export function pintarShard() {
  pintarCenaLista(shardSessao, {
    rota: 'shard',
    aoLista: telaShards,
    repintar: pintarShard,
    avaliar: T.avaliarShard,
    registrar: registrarShard,
    tituloFim: 'Shard no alvo!'
  });
}

export function telaRebalances() {
  listarCena(
    'rebalance',
    '⚖️ O rebalance',
    subCena('troca e segue'),
    T.REBALANCES,
    abrirRebalance,
    valor => { rebalanceSessao = valor; }
  );
}

function abrirRebalance(id) {
  abrirCenaLista(id, T.rebalancePorId, cena => { rebalanceSessao = cena; }, pintarRebalance, telaRebalances);
}

export function pintarRebalance() {
  pintarCenaLista(rebalanceSessao, {
    rota: 'rebalance',
    aoLista: telaRebalances,
    repintar: pintarRebalance,
    avaliar: T.avaliarRebalance,
    registrar: registrarRebalance,
    tituloFim: 'Rebalance no alvo!'
  });
}

export function telaSplits() {
  listarCena(
    'split',
    '🪓 O split',
    subCena('divide e segue'),
    T.SPLITS,
    abrirSplit,
    valor => { splitSessao = valor; }
  );
}

function abrirSplit(id) {
  abrirCenaLista(id, T.splitPorId, cena => { splitSessao = cena; }, pintarSplit, telaSplits);
}

export function pintarSplit() {
  pintarCenaLista(splitSessao, {
    rota: 'split',
    aoLista: telaSplits,
    repintar: pintarSplit,
    avaliar: T.avaliarSplit,
    registrar: registrarSplit,
    tituloFim: 'Split no alvo!'
  });
}

export function telaWatermarks() {
  listarCena(
    'watermark',
    '🪧 O watermark',
    subCena('marca e segue'),
    T.WATERMARKS,
    abrirWatermark,
    valor => { watermarkSessao = valor; }
  );
}

function abrirWatermark(id) {
  abrirCenaLista(id, T.watermarkPorId, cena => { watermarkSessao = cena; }, pintarWatermark, telaWatermarks);
}

export function pintarWatermark() {
  pintarCenaLista(watermarkSessao, {
    rota: 'watermark',
    aoLista: telaWatermarks,
    repintar: pintarWatermark,
    avaliar: T.avaliarWatermark,
    registrar: registrarWatermark,
    tituloFim: 'Watermark no alvo!'
  });
}

export function telaBarriers() {
  listarCena(
    'barrier',
    '🚧 O barrier',
    subCena('espera e segue'),
    T.BARRIERS,
    abrirBarrier,
    valor => { barrierSessao = valor; }
  );
}

function abrirBarrier(id) {
  abrirCenaLista(id, T.barrierPorId, cena => { barrierSessao = cena; }, pintarBarrier, telaBarriers);
}

export function pintarBarrier() {
  pintarCenaLista(barrierSessao, {
    rota: 'barrier',
    aoLista: telaBarriers,
    repintar: pintarBarrier,
    avaliar: T.avaliarBarrier,
    registrar: registrarBarrier,
    tituloFim: 'Barrier no alvo!'
  });
}

export function telaAligns() {
  listarCena(
    'align',
    '📐 O align',
    subCena('alinha e segue'),
    T.ALIGNS,
    abrirAlign,
    valor => { alignSessao = valor; }
  );
}

function abrirAlign(id) {
  abrirCenaLista(id, T.alignPorId, cena => { alignSessao = cena; }, pintarAlign, telaAligns);
}

export function pintarAlign() {
  pintarCenaLista(alignSessao, {
    rota: 'align',
    aoLista: telaAligns,
    repintar: pintarAlign,
    avaliar: T.avaliarAlign,
    registrar: registrarAlign,
    tituloFim: 'Align no alvo!'
  });
}

export function telaWitnesses() {
  listarCena(
    'witness',
    '👁️ O witness',
    subCena('viu e segue'),
    T.WITNESSES,
    abrirWitness,
    valor => { witnessSessao = valor; }
  );
}

function abrirWitness(id) {
  abrirCenaLista(id, T.witnessPorId, cena => { witnessSessao = cena; }, pintarWitness, telaWitnesses);
}

export function pintarWitness() {
  pintarCenaLista(witnessSessao, {
    rota: 'witness',
    aoLista: telaWitnesses,
    repintar: pintarWitness,
    avaliar: T.avaliarWitness,
    registrar: registrarWitness,
    tituloFim: 'Witness no alvo!'
  });
}

export function telaVoters() {
  listarCena(
    'voter',
    '🗳️ O voter',
    subCena('vota e segue'),
    T.VOTERS,
    abrirVoter,
    valor => { voterSessao = valor; }
  );
}

function abrirVoter(id) {
  abrirCenaLista(id, T.voterPorId, cena => { voterSessao = cena; }, pintarVoter, telaVoters);
}

export function pintarVoter() {
  pintarCenaLista(voterSessao, {
    rota: 'voter',
    aoLista: telaVoters,
    repintar: pintarVoter,
    avaliar: T.avaliarVoter,
    registrar: registrarVoter,
    tituloFim: 'Voter no alvo!'
  });
}

export function telaLearners() {
  listarCena(
    'learner',
    '🎓 O learner',
    subCena('ouve e segue'),
    T.LEARNERS,
    abrirLearner,
    valor => { learnerSessao = valor; }
  );
}

function abrirLearner(id) {
  abrirCenaLista(id, T.learnerPorId, cena => { learnerSessao = cena; }, pintarLearner, telaLearners);
}

export function pintarLearner() {
  pintarCenaLista(learnerSessao, {
    rota: 'learner',
    aoLista: telaLearners,
    repintar: pintarLearner,
    avaliar: T.avaliarLearner,
    registrar: registrarLearner,
    tituloFim: 'Learner no alvo!'
  });
}

export function telaChecksums() {
  listarCena(
    'checksum',
    '🧾 O checksum',
    subCena('confere e segue'),
    T.CHECKSUMS,
    abrirChecksum,
    valor => { checksumSessao = valor; }
  );
}

function abrirChecksum(id) {
  abrirCenaLista(id, T.checksumPorId, cena => { checksumSessao = cena; }, pintarChecksum, telaChecksums);
}

export function pintarChecksum() {
  pintarCenaLista(checksumSessao, {
    rota: 'checksum',
    aoLista: telaChecksums,
    repintar: pintarChecksum,
    avaliar: T.avaliarChecksum,
    registrar: registrarChecksum,
    tituloFim: 'Checksum no alvo!'
  });
}

export function telaBulkheads() {
  listarCena(
    'bulkhead',
    '🛡️ O bulkhead',
    subCena('isola e segue'),
    T.BULKHEADS,
    abrirBulkhead,
    valor => { bulkheadSessao = valor; }
  );
}

function abrirBulkhead(id) {
  abrirCenaLista(id, T.bulkheadPorId, cena => { bulkheadSessao = cena; }, pintarBulkhead, telaBulkheads);
}

export function pintarBulkhead() {
  pintarCenaLista(bulkheadSessao, {
    rota: 'bulkhead',
    aoLista: telaBulkheads,
    repintar: pintarBulkhead,
    avaliar: T.avaliarBulkhead,
    registrar: registrarBulkhead,
    tituloFim: 'Bulkhead no alvo!'
  });
}

export function telaFallbacks() {
  listarCena(
    'fallback',
    '🛟 O fallback',
    subCena('entra e segue'),
    T.FALLBACKS,
    abrirFallback,
    valor => { fallbackSessao = valor; }
  );
}

function abrirFallback(id) {
  abrirCenaLista(id, T.fallbackPorId, cena => { fallbackSessao = cena; }, pintarFallback, telaFallbacks);
}

export function pintarFallback() {
  pintarCenaLista(fallbackSessao, {
    rota: 'fallback',
    aoLista: telaFallbacks,
    repintar: pintarFallback,
    avaliar: T.avaliarFallback,
    registrar: registrarFallback,
    tituloFim: 'Fallback no alvo!'
  });
}

export function telaTombstones() {
  listarCena(
    'tombstone',
    '🪦 O tombstone',
    subCena('marca e segue'),
    T.TOMBSTONES,
    abrirTombstone,
    valor => { tombstoneSessao = valor; }
  );
}

function abrirTombstone(id) {
  abrirCenaLista(id, T.tombstonePorId, cena => { tombstoneSessao = cena; }, pintarTombstone, telaTombstones);
}

export function pintarTombstone() {
  pintarCenaLista(tombstoneSessao, {
    rota: 'tombstone',
    aoLista: telaTombstones,
    repintar: pintarTombstone,
    avaliar: T.avaliarTombstone,
    registrar: registrarTombstone,
    tituloFim: 'Tombstone no alvo!'
  });
}

export function telaPurges() {
  listarCena(
    'purge',
    '🗑️ O purge',
    subCena('tira e segue'),
    T.PURGES,
    abrirPurge,
    valor => { purgeSessao = valor; }
  );
}

function abrirPurge(id) {
  abrirCenaLista(id, T.purgePorId, cena => { purgeSessao = cena; }, pintarPurge, telaPurges);
}

export function pintarPurge() {
  pintarCenaLista(purgeSessao, {
    rota: 'purge',
    aoLista: telaPurges,
    repintar: pintarPurge,
    avaliar: T.avaliarPurge,
    registrar: registrarPurge,
    tituloFim: 'Purge no alvo!'
  });
}

export function telaReclaims() {
  listarCena(
    'reclaim',
    '♻️ O reclaim',
    subCena('volta e segue'),
    T.RECLAIMS,
    abrirReclaim,
    valor => { reclaimSessao = valor; }
  );
}

function abrirReclaim(id) {
  abrirCenaLista(id, T.reclaimPorId, cena => { reclaimSessao = cena; }, pintarReclaim, telaReclaims);
}

export function pintarReclaim() {
  pintarCenaLista(reclaimSessao, {
    rota: 'reclaim',
    aoLista: telaReclaims,
    repintar: pintarReclaim,
    avaliar: T.avaliarReclaim,
    registrar: registrarReclaim,
    tituloFim: 'Reclaim no alvo!'
  });
}

export function telaJournals() {
  listarCena(
    'journal',
    '📓 O journal',
    subCena('anota e segue'),
    T.JOURNALS,
    abrirJournal,
    valor => { journalSessao = valor; }
  );
}

function abrirJournal(id) {
  abrirCenaLista(id, T.journalPorId, cena => { journalSessao = cena; }, pintarJournal, telaJournals);
}

export function pintarJournal() {
  pintarCenaLista(journalSessao, {
    rota: 'journal',
    aoLista: telaJournals,
    repintar: pintarJournal,
    avaliar: T.avaliarJournal,
    registrar: registrarJournal,
    tituloFim: 'Journal no alvo!'
  });
}

export function telaSegments() {
  listarCena(
    'segment',
    '🗂️ O segment',
    subCena('fecha e segue'),
    T.SEGMENTS,
    abrirSegment,
    valor => { segmentSessao = valor; }
  );
}

function abrirSegment(id) {
  abrirCenaLista(id, T.segmentPorId, cena => { segmentSessao = cena; }, pintarSegment, telaSegments);
}

export function pintarSegment() {
  pintarCenaLista(segmentSessao, {
    rota: 'segment',
    aoLista: telaSegments,
    repintar: pintarSegment,
    avaliar: T.avaliarSegment,
    registrar: registrarSegment,
    tituloFim: 'Segment no alvo!'
  });
}

export function telaSpills() {
  listarCena(
    'spill',
    '💧 O spill',
    subCena('solta e segue'),
    T.SPILLS,
    abrirSpill,
    valor => { spillSessao = valor; }
  );
}

function abrirSpill(id) {
  abrirCenaLista(id, T.spillPorId, cena => { spillSessao = cena; }, pintarSpill, telaSpills);
}

export function pintarSpill() {
  pintarCenaLista(spillSessao, {
    rota: 'spill',
    aoLista: telaSpills,
    repintar: pintarSpill,
    avaliar: T.avaliarSpill,
    registrar: registrarSpill,
    tituloFim: 'Spill no alvo!'
  });
}

export function telaStripes() {
  listarCena(
    'stripe',
    '🧵 O stripe',
    subCena('espalha e segue'),
    T.STRIPES,
    abrirStripe,
    valor => { stripeSessao = valor; }
  );
}

function abrirStripe(id) {
  abrirCenaLista(id, T.stripePorId, cena => { stripeSessao = cena; }, pintarStripe, telaStripes);
}

export function pintarStripe() {
  pintarCenaLista(stripeSessao, {
    rota: 'stripe',
    aoLista: telaStripes,
    repintar: pintarStripe,
    avaliar: T.avaliarStripe,
    registrar: registrarStripe,
    tituloFim: 'Stripe no alvo!'
  });
}

export function telaParities() {
  listarCena(
    'parity',
    '🔁 O parity',
    subCena('recupera e segue'),
    T.PARITIES,
    abrirParity,
    valor => { paritySessao = valor; }
  );
}

function abrirParity(id) {
  abrirCenaLista(id, T.parityPorId, cena => { paritySessao = cena; }, pintarParity, telaParities);
}

export function pintarParity() {
  pintarCenaLista(paritySessao, {
    rota: 'parity',
    aoLista: telaParities,
    repintar: pintarParity,
    avaliar: T.avaliarParity,
    registrar: registrarParity,
    tituloFim: 'Parity no alvo!'
  });
}

export function telaRebuilds() {
  listarCena(
    'rebuild',
    '🔨 O rebuild',
    subCena('refaz e segue'),
    T.REBUILDS,
    abrirRebuild,
    valor => { rebuildSessao = valor; }
  );
}

function abrirRebuild(id) {
  abrirCenaLista(id, T.rebuildPorId, cena => { rebuildSessao = cena; }, pintarRebuild, telaRebuilds);
}

export function pintarRebuild() {
  pintarCenaLista(rebuildSessao, {
    rota: 'rebuild',
    aoLista: telaRebuilds,
    repintar: pintarRebuild,
    avaliar: T.avaliarRebuild,
    registrar: registrarRebuild,
    tituloFim: 'Rebuild no alvo!'
  });
}

export function telaEpochs() {
  listarCena(
    'epoch',
    '🌅 O epoch',
    subCena('abre e segue'),
    T.EPOCHS,
    abrirEpoch,
    valor => { epochSessao = valor; }
  );
}

function abrirEpoch(id) {
  abrirCenaLista(id, T.epochPorId, cena => { epochSessao = cena; }, pintarEpoch, telaEpochs);
}

export function pintarEpoch() {
  pintarCenaLista(epochSessao, {
    rota: 'epoch',
    aoLista: telaEpochs,
    repintar: pintarEpoch,
    avaliar: T.avaliarEpoch,
    registrar: registrarEpoch,
    tituloFim: 'Epoch no alvo!'
  });
}

export function telaBallots() {
  listarCena(
    'ballot',
    '🗳️ O ballot',
    subCena('conta e segue'),
    T.BALLOTS,
    abrirBallot,
    valor => { ballotSessao = valor; }
  );
}

function abrirBallot(id) {
  abrirCenaLista(id, T.ballotPorId, cena => { ballotSessao = cena; }, pintarBallot, telaBallots);
}

export function pintarBallot() {
  pintarCenaLista(ballotSessao, {
    rota: 'ballot',
    aoLista: telaBallots,
    repintar: pintarBallot,
    avaliar: T.avaliarBallot,
    registrar: registrarBallot,
    tituloFim: 'Ballot no alvo!'
  });
}

export function telaFences() {
  listarCena(
    'fence',
    '🪵 A fence',
    subCena('segura e segue'),
    T.FENCES,
    abrirFence,
    valor => { fenceSessao = valor; }
  );
}

function abrirFence(id) {
  abrirCenaLista(id, T.fencePorId, cena => { fenceSessao = cena; }, pintarFence, telaFences);
}

export function pintarFence() {
  pintarCenaLista(fenceSessao, {
    rota: 'fence',
    aoLista: telaFences,
    repintar: pintarFence,
    avaliar: T.avaliarFence,
    registrar: registrarFence,
    tituloFim: 'Fence no alvo!'
  });
}

export let shardSessao = null;
export let rebalanceSessao = null;
export let splitSessao = null;
export let watermarkSessao = null;
export let barrierSessao = null;
export let alignSessao = null;
export let witnessSessao = null;
export let voterSessao = null;
export let learnerSessao = null;
export let checksumSessao = null;
export let bulkheadSessao = null;
export let fallbackSessao = null;
export let tombstoneSessao = null;
export let purgeSessao = null;
export let reclaimSessao = null;
export let journalSessao = null;
export let segmentSessao = null;
export let spillSessao = null;
export let stripeSessao = null;
export let paritySessao = null;
export let rebuildSessao = null;
export let epochSessao = null;
export let ballotSessao = null;
export let fenceSessao = null;
