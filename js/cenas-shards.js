// Cenas de shards, votos e armazenamento, do shard ao fence.

import { registrarShard, registrarRebalance, registrarSplit, registrarWatermark, registrarBarrier, registrarAlign, registrarWitness, registrarVoter, registrarLearner, registrarChecksum, registrarBulkhead, registrarFallback, registrarTombstone, registrarPurge, registrarReclaim, registrarJournal, registrarSegment, registrarSpill, registrarStripe, registrarParity, registrarRebuild, registrarEpoch, registrarBallot, registrarFence } from './game.js';
import { SHARDS, shardPorId, avaliarShard, REBALANCES, rebalancePorId, avaliarRebalance, SPLITS, splitPorId, avaliarSplit } from './shard.js';
import { WATERMARKS, watermarkPorId, avaliarWatermark, BARRIERS, barrierPorId, avaliarBarrier, ALIGNS, alignPorId, avaliarAlign } from './watermark.js';
import { WITNESSES, witnessPorId, avaliarWitness, VOTERS, voterPorId, avaliarVoter, LEARNERS, learnerPorId, avaliarLearner } from './witness.js';
import { CHECKSUMS, checksumPorId, avaliarChecksum, BULKHEADS, bulkheadPorId, avaliarBulkhead, FALLBACKS, fallbackPorId, avaliarFallback } from './checksum.js';
import { TOMBSTONES, tombstonePorId, avaliarTombstone, PURGES, purgePorId, avaliarPurge, RECLAIMS, reclaimPorId, avaliarReclaim } from './tombstone.js';
import { JOURNALS, journalPorId, avaliarJournal, SEGMENTS, segmentPorId, avaliarSegment, SPILLS, spillPorId, avaliarSpill } from './journal.js';
import { STRIPES, stripePorId, avaliarStripe, PARITIES, parityPorId, avaliarParity, REBUILDS, rebuildPorId, avaliarRebuild } from './stripe.js';
import { EPOCHS, epochPorId, avaliarEpoch, BALLOTS, ballotPorId, avaliarBallot, FENCES, fencePorId, avaliarFence } from './epoch.js';
import { subCena, listarCena, abrirCenaLista, pintarCenaLista } from './motor-cenas.js';

export function telaShards() {
  listarCena(
    'shard',
    '🧩 O shard',
    subCena('guarda e segue'),
    SHARDS,
    abrirShard,
    valor => { shardSessao = valor; }
  );
}

function abrirShard(id) {
  abrirCenaLista(id, shardPorId, cena => { shardSessao = cena; }, pintarShard, telaShards);
}

export function pintarShard() {
  pintarCenaLista(shardSessao, {
    rota: 'shard',
    aoLista: telaShards,
    repintar: pintarShard,
    avaliar: avaliarShard,
    registrar: registrarShard,
    tituloFim: 'Shard no alvo!'
  });
}

export function telaRebalances() {
  listarCena(
    'rebalance',
    '⚖️ O rebalance',
    subCena('troca e segue'),
    REBALANCES,
    abrirRebalance,
    valor => { rebalanceSessao = valor; }
  );
}

function abrirRebalance(id) {
  abrirCenaLista(id, rebalancePorId, cena => { rebalanceSessao = cena; }, pintarRebalance, telaRebalances);
}

export function pintarRebalance() {
  pintarCenaLista(rebalanceSessao, {
    rota: 'rebalance',
    aoLista: telaRebalances,
    repintar: pintarRebalance,
    avaliar: avaliarRebalance,
    registrar: registrarRebalance,
    tituloFim: 'Rebalance no alvo!'
  });
}

export function telaSplits() {
  listarCena(
    'split',
    '🪓 O split',
    subCena('divide e segue'),
    SPLITS,
    abrirSplit,
    valor => { splitSessao = valor; }
  );
}

function abrirSplit(id) {
  abrirCenaLista(id, splitPorId, cena => { splitSessao = cena; }, pintarSplit, telaSplits);
}

export function pintarSplit() {
  pintarCenaLista(splitSessao, {
    rota: 'split',
    aoLista: telaSplits,
    repintar: pintarSplit,
    avaliar: avaliarSplit,
    registrar: registrarSplit,
    tituloFim: 'Split no alvo!'
  });
}

export function telaWatermarks() {
  listarCena(
    'watermark',
    '🪧 O watermark',
    subCena('marca e segue'),
    WATERMARKS,
    abrirWatermark,
    valor => { watermarkSessao = valor; }
  );
}

function abrirWatermark(id) {
  abrirCenaLista(id, watermarkPorId, cena => { watermarkSessao = cena; }, pintarWatermark, telaWatermarks);
}

export function pintarWatermark() {
  pintarCenaLista(watermarkSessao, {
    rota: 'watermark',
    aoLista: telaWatermarks,
    repintar: pintarWatermark,
    avaliar: avaliarWatermark,
    registrar: registrarWatermark,
    tituloFim: 'Watermark no alvo!'
  });
}

export function telaBarriers() {
  listarCena(
    'barrier',
    '🚧 O barrier',
    subCena('espera e segue'),
    BARRIERS,
    abrirBarrier,
    valor => { barrierSessao = valor; }
  );
}

function abrirBarrier(id) {
  abrirCenaLista(id, barrierPorId, cena => { barrierSessao = cena; }, pintarBarrier, telaBarriers);
}

export function pintarBarrier() {
  pintarCenaLista(barrierSessao, {
    rota: 'barrier',
    aoLista: telaBarriers,
    repintar: pintarBarrier,
    avaliar: avaliarBarrier,
    registrar: registrarBarrier,
    tituloFim: 'Barrier no alvo!'
  });
}

export function telaAligns() {
  listarCena(
    'align',
    '📐 O align',
    subCena('alinha e segue'),
    ALIGNS,
    abrirAlign,
    valor => { alignSessao = valor; }
  );
}

function abrirAlign(id) {
  abrirCenaLista(id, alignPorId, cena => { alignSessao = cena; }, pintarAlign, telaAligns);
}

export function pintarAlign() {
  pintarCenaLista(alignSessao, {
    rota: 'align',
    aoLista: telaAligns,
    repintar: pintarAlign,
    avaliar: avaliarAlign,
    registrar: registrarAlign,
    tituloFim: 'Align no alvo!'
  });
}

export function telaWitnesses() {
  listarCena(
    'witness',
    '👁️ O witness',
    subCena('viu e segue'),
    WITNESSES,
    abrirWitness,
    valor => { witnessSessao = valor; }
  );
}

function abrirWitness(id) {
  abrirCenaLista(id, witnessPorId, cena => { witnessSessao = cena; }, pintarWitness, telaWitnesses);
}

export function pintarWitness() {
  pintarCenaLista(witnessSessao, {
    rota: 'witness',
    aoLista: telaWitnesses,
    repintar: pintarWitness,
    avaliar: avaliarWitness,
    registrar: registrarWitness,
    tituloFim: 'Witness no alvo!'
  });
}

export function telaVoters() {
  listarCena(
    'voter',
    '🗳️ O voter',
    subCena('vota e segue'),
    VOTERS,
    abrirVoter,
    valor => { voterSessao = valor; }
  );
}

function abrirVoter(id) {
  abrirCenaLista(id, voterPorId, cena => { voterSessao = cena; }, pintarVoter, telaVoters);
}

export function pintarVoter() {
  pintarCenaLista(voterSessao, {
    rota: 'voter',
    aoLista: telaVoters,
    repintar: pintarVoter,
    avaliar: avaliarVoter,
    registrar: registrarVoter,
    tituloFim: 'Voter no alvo!'
  });
}

export function telaLearners() {
  listarCena(
    'learner',
    '🎓 O learner',
    subCena('ouve e segue'),
    LEARNERS,
    abrirLearner,
    valor => { learnerSessao = valor; }
  );
}

function abrirLearner(id) {
  abrirCenaLista(id, learnerPorId, cena => { learnerSessao = cena; }, pintarLearner, telaLearners);
}

export function pintarLearner() {
  pintarCenaLista(learnerSessao, {
    rota: 'learner',
    aoLista: telaLearners,
    repintar: pintarLearner,
    avaliar: avaliarLearner,
    registrar: registrarLearner,
    tituloFim: 'Learner no alvo!'
  });
}

export function telaChecksums() {
  listarCena(
    'checksum',
    '🧾 O checksum',
    subCena('confere e segue'),
    CHECKSUMS,
    abrirChecksum,
    valor => { checksumSessao = valor; }
  );
}

function abrirChecksum(id) {
  abrirCenaLista(id, checksumPorId, cena => { checksumSessao = cena; }, pintarChecksum, telaChecksums);
}

export function pintarChecksum() {
  pintarCenaLista(checksumSessao, {
    rota: 'checksum',
    aoLista: telaChecksums,
    repintar: pintarChecksum,
    avaliar: avaliarChecksum,
    registrar: registrarChecksum,
    tituloFim: 'Checksum no alvo!'
  });
}

export function telaBulkheads() {
  listarCena(
    'bulkhead',
    '🛡️ O bulkhead',
    subCena('isola e segue'),
    BULKHEADS,
    abrirBulkhead,
    valor => { bulkheadSessao = valor; }
  );
}

function abrirBulkhead(id) {
  abrirCenaLista(id, bulkheadPorId, cena => { bulkheadSessao = cena; }, pintarBulkhead, telaBulkheads);
}

export function pintarBulkhead() {
  pintarCenaLista(bulkheadSessao, {
    rota: 'bulkhead',
    aoLista: telaBulkheads,
    repintar: pintarBulkhead,
    avaliar: avaliarBulkhead,
    registrar: registrarBulkhead,
    tituloFim: 'Bulkhead no alvo!'
  });
}

export function telaFallbacks() {
  listarCena(
    'fallback',
    '🛟 O fallback',
    subCena('entra e segue'),
    FALLBACKS,
    abrirFallback,
    valor => { fallbackSessao = valor; }
  );
}

function abrirFallback(id) {
  abrirCenaLista(id, fallbackPorId, cena => { fallbackSessao = cena; }, pintarFallback, telaFallbacks);
}

export function pintarFallback() {
  pintarCenaLista(fallbackSessao, {
    rota: 'fallback',
    aoLista: telaFallbacks,
    repintar: pintarFallback,
    avaliar: avaliarFallback,
    registrar: registrarFallback,
    tituloFim: 'Fallback no alvo!'
  });
}

export function telaTombstones() {
  listarCena(
    'tombstone',
    '🪦 O tombstone',
    subCena('marca e segue'),
    TOMBSTONES,
    abrirTombstone,
    valor => { tombstoneSessao = valor; }
  );
}

function abrirTombstone(id) {
  abrirCenaLista(id, tombstonePorId, cena => { tombstoneSessao = cena; }, pintarTombstone, telaTombstones);
}

export function pintarTombstone() {
  pintarCenaLista(tombstoneSessao, {
    rota: 'tombstone',
    aoLista: telaTombstones,
    repintar: pintarTombstone,
    avaliar: avaliarTombstone,
    registrar: registrarTombstone,
    tituloFim: 'Tombstone no alvo!'
  });
}

export function telaPurges() {
  listarCena(
    'purge',
    '🗑️ O purge',
    subCena('tira e segue'),
    PURGES,
    abrirPurge,
    valor => { purgeSessao = valor; }
  );
}

function abrirPurge(id) {
  abrirCenaLista(id, purgePorId, cena => { purgeSessao = cena; }, pintarPurge, telaPurges);
}

export function pintarPurge() {
  pintarCenaLista(purgeSessao, {
    rota: 'purge',
    aoLista: telaPurges,
    repintar: pintarPurge,
    avaliar: avaliarPurge,
    registrar: registrarPurge,
    tituloFim: 'Purge no alvo!'
  });
}

export function telaReclaims() {
  listarCena(
    'reclaim',
    '♻️ O reclaim',
    subCena('volta e segue'),
    RECLAIMS,
    abrirReclaim,
    valor => { reclaimSessao = valor; }
  );
}

function abrirReclaim(id) {
  abrirCenaLista(id, reclaimPorId, cena => { reclaimSessao = cena; }, pintarReclaim, telaReclaims);
}

export function pintarReclaim() {
  pintarCenaLista(reclaimSessao, {
    rota: 'reclaim',
    aoLista: telaReclaims,
    repintar: pintarReclaim,
    avaliar: avaliarReclaim,
    registrar: registrarReclaim,
    tituloFim: 'Reclaim no alvo!'
  });
}

export function telaJournals() {
  listarCena(
    'journal',
    '📓 O journal',
    subCena('anota e segue'),
    JOURNALS,
    abrirJournal,
    valor => { journalSessao = valor; }
  );
}

function abrirJournal(id) {
  abrirCenaLista(id, journalPorId, cena => { journalSessao = cena; }, pintarJournal, telaJournals);
}

export function pintarJournal() {
  pintarCenaLista(journalSessao, {
    rota: 'journal',
    aoLista: telaJournals,
    repintar: pintarJournal,
    avaliar: avaliarJournal,
    registrar: registrarJournal,
    tituloFim: 'Journal no alvo!'
  });
}

export function telaSegments() {
  listarCena(
    'segment',
    '🗂️ O segment',
    subCena('fecha e segue'),
    SEGMENTS,
    abrirSegment,
    valor => { segmentSessao = valor; }
  );
}

function abrirSegment(id) {
  abrirCenaLista(id, segmentPorId, cena => { segmentSessao = cena; }, pintarSegment, telaSegments);
}

export function pintarSegment() {
  pintarCenaLista(segmentSessao, {
    rota: 'segment',
    aoLista: telaSegments,
    repintar: pintarSegment,
    avaliar: avaliarSegment,
    registrar: registrarSegment,
    tituloFim: 'Segment no alvo!'
  });
}

export function telaSpills() {
  listarCena(
    'spill',
    '💧 O spill',
    subCena('solta e segue'),
    SPILLS,
    abrirSpill,
    valor => { spillSessao = valor; }
  );
}

function abrirSpill(id) {
  abrirCenaLista(id, spillPorId, cena => { spillSessao = cena; }, pintarSpill, telaSpills);
}

export function pintarSpill() {
  pintarCenaLista(spillSessao, {
    rota: 'spill',
    aoLista: telaSpills,
    repintar: pintarSpill,
    avaliar: avaliarSpill,
    registrar: registrarSpill,
    tituloFim: 'Spill no alvo!'
  });
}

export function telaStripes() {
  listarCena(
    'stripe',
    '🧵 O stripe',
    subCena('espalha e segue'),
    STRIPES,
    abrirStripe,
    valor => { stripeSessao = valor; }
  );
}

function abrirStripe(id) {
  abrirCenaLista(id, stripePorId, cena => { stripeSessao = cena; }, pintarStripe, telaStripes);
}

export function pintarStripe() {
  pintarCenaLista(stripeSessao, {
    rota: 'stripe',
    aoLista: telaStripes,
    repintar: pintarStripe,
    avaliar: avaliarStripe,
    registrar: registrarStripe,
    tituloFim: 'Stripe no alvo!'
  });
}

export function telaParities() {
  listarCena(
    'parity',
    '🔁 O parity',
    subCena('recupera e segue'),
    PARITIES,
    abrirParity,
    valor => { paritySessao = valor; }
  );
}

function abrirParity(id) {
  abrirCenaLista(id, parityPorId, cena => { paritySessao = cena; }, pintarParity, telaParities);
}

export function pintarParity() {
  pintarCenaLista(paritySessao, {
    rota: 'parity',
    aoLista: telaParities,
    repintar: pintarParity,
    avaliar: avaliarParity,
    registrar: registrarParity,
    tituloFim: 'Parity no alvo!'
  });
}

export function telaRebuilds() {
  listarCena(
    'rebuild',
    '🔨 O rebuild',
    subCena('refaz e segue'),
    REBUILDS,
    abrirRebuild,
    valor => { rebuildSessao = valor; }
  );
}

function abrirRebuild(id) {
  abrirCenaLista(id, rebuildPorId, cena => { rebuildSessao = cena; }, pintarRebuild, telaRebuilds);
}

export function pintarRebuild() {
  pintarCenaLista(rebuildSessao, {
    rota: 'rebuild',
    aoLista: telaRebuilds,
    repintar: pintarRebuild,
    avaliar: avaliarRebuild,
    registrar: registrarRebuild,
    tituloFim: 'Rebuild no alvo!'
  });
}

export function telaEpochs() {
  listarCena(
    'epoch',
    '🌅 O epoch',
    subCena('abre e segue'),
    EPOCHS,
    abrirEpoch,
    valor => { epochSessao = valor; }
  );
}

function abrirEpoch(id) {
  abrirCenaLista(id, epochPorId, cena => { epochSessao = cena; }, pintarEpoch, telaEpochs);
}

export function pintarEpoch() {
  pintarCenaLista(epochSessao, {
    rota: 'epoch',
    aoLista: telaEpochs,
    repintar: pintarEpoch,
    avaliar: avaliarEpoch,
    registrar: registrarEpoch,
    tituloFim: 'Epoch no alvo!'
  });
}

export function telaBallots() {
  listarCena(
    'ballot',
    '🗳️ O ballot',
    subCena('conta e segue'),
    BALLOTS,
    abrirBallot,
    valor => { ballotSessao = valor; }
  );
}

function abrirBallot(id) {
  abrirCenaLista(id, ballotPorId, cena => { ballotSessao = cena; }, pintarBallot, telaBallots);
}

export function pintarBallot() {
  pintarCenaLista(ballotSessao, {
    rota: 'ballot',
    aoLista: telaBallots,
    repintar: pintarBallot,
    avaliar: avaliarBallot,
    registrar: registrarBallot,
    tituloFim: 'Ballot no alvo!'
  });
}

export function telaFences() {
  listarCena(
    'fence',
    '🪵 A fence',
    subCena('segura e segue'),
    FENCES,
    abrirFence,
    valor => { fenceSessao = valor; }
  );
}

function abrirFence(id) {
  abrirCenaLista(id, fencePorId, cena => { fenceSessao = cena; }, pintarFence, telaFences);
}

export function pintarFence() {
  pintarCenaLista(fenceSessao, {
    rota: 'fence',
    aoLista: telaFences,
    repintar: pintarFence,
    avaliar: avaliarFence,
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

export function telasDeShards() {
  return {
    shard: telaShards,
    rebalance: telaRebalances,
    split: telaSplits,
    watermark: telaWatermarks,
    barrier: telaBarriers,
    align: telaAligns,
    witness: telaWitnesses,
    voter: telaVoters,
    learner: telaLearners,
    checksum: telaChecksums,
    bulkhead: telaBulkheads,
    fallback: telaFallbacks,
    tombstone: telaTombstones,
    purge: telaPurges,
    reclaim: telaReclaims,
    journal: telaJournals,
    segment: telaSegments,
    spill: telaSpills,
    stripe: telaStripes,
    parity: telaParities,
    rebuild: telaRebuilds,
    epoch: telaEpochs,
    ballot: telaBallots,
    fence: telaFences
  };
}

export function rotasDeShards() {
  return {
    shard: () => (shardSessao && !shardSessao.concluido ? pintarShard() : telaShards()),
    rebalance: () => (rebalanceSessao && !rebalanceSessao.concluido ? pintarRebalance() : telaRebalances()),
    split: () => (splitSessao && !splitSessao.concluido ? pintarSplit() : telaSplits()),
    watermark: () => (watermarkSessao && !watermarkSessao.concluido ? pintarWatermark() : telaWatermarks()),
    barrier: () => (barrierSessao && !barrierSessao.concluido ? pintarBarrier() : telaBarriers()),
    align: () => (alignSessao && !alignSessao.concluido ? pintarAlign() : telaAligns()),
    witness: () => (witnessSessao && !witnessSessao.concluido ? pintarWitness() : telaWitnesses()),
    voter: () => (voterSessao && !voterSessao.concluido ? pintarVoter() : telaVoters()),
    learner: () => (learnerSessao && !learnerSessao.concluido ? pintarLearner() : telaLearners()),
    checksum: () => (checksumSessao && !checksumSessao.concluido ? pintarChecksum() : telaChecksums()),
    bulkhead: () => (bulkheadSessao && !bulkheadSessao.concluido ? pintarBulkhead() : telaBulkheads()),
    fallback: () => (fallbackSessao && !fallbackSessao.concluido ? pintarFallback() : telaFallbacks()),
    tombstone: () => (tombstoneSessao && !tombstoneSessao.concluido ? pintarTombstone() : telaTombstones()),
    purge: () => (purgeSessao && !purgeSessao.concluido ? pintarPurge() : telaPurges()),
    reclaim: () => (reclaimSessao && !reclaimSessao.concluido ? pintarReclaim() : telaReclaims()),
    journal: () => (journalSessao && !journalSessao.concluido ? pintarJournal() : telaJournals()),
    segment: () => (segmentSessao && !segmentSessao.concluido ? pintarSegment() : telaSegments()),
    spill: () => (spillSessao && !spillSessao.concluido ? pintarSpill() : telaSpills()),
    stripe: () => (stripeSessao && !stripeSessao.concluido ? pintarStripe() : telaStripes()),
    parity: () => (paritySessao && !paritySessao.concluido ? pintarParity() : telaParities()),
    rebuild: () => (rebuildSessao && !rebuildSessao.concluido ? pintarRebuild() : telaRebuilds()),
    epoch: () => (epochSessao && !epochSessao.concluido ? pintarEpoch() : telaEpochs()),
    ballot: () => (ballotSessao && !ballotSessao.concluido ? pintarBallot() : telaBallots()),
    fence: () => (fenceSessao && !fenceSessao.concluido ? pintarFence() : telaFences())
  };
}
