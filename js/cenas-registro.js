// Cenas de WAL, lease e mensageria, do WAL ao promote.

import { registrarWal, registrarLsn, registrarCheckpoint, registrarNonce, registrarHmac, registrarEnvelope, registrarLease, registrarRenovacao, registrarVencimento, registrarOutbox, registrarInbox, registrarRelay, registrarOffset, registrarLag, registrarAck, registrarSnapshot, registrarRestore, registrarPromote } from './game.js';
import { WALS, walPorId, avaliarWal, LSNS, lsnPorId, avaliarLsn, CHECKPOINTS, checkpointPorId, avaliarCheckpoint } from './wal.js';
import { NONCES, noncePorId, avaliarNonce, HMACS, hmacPorId, avaliarHmac, ENVELOPES, envelopePorId, avaliarEnvelope } from './nonce.js';
import { LEASES, leasePorId, avaliarLease, RENOVACOES, renovacaoPorId, avaliarRenovacao, VENCIMENTOS, vencimentoPorId, avaliarVencimento } from './lease.js';
import { OUTBOXES, outboxPorId, avaliarOutbox, INBOXES, inboxPorId, avaliarInbox, RELAYS, relayPorId, avaliarRelay } from './outbox.js';
import { OFFSETS, offsetPorId, avaliarOffset, LAGS, lagPorId, avaliarLag, ACKS, ackPorId, avaliarAck } from './offset.js';
import { SNAPSHOTS, snapshotPorId, avaliarSnapshot, RESTORES, restorePorId, avaliarRestore, PROMOTES, promotePorId, avaliarPromote } from './snapshot.js';
import { subCena, listarCena, abrirCenaLista, pintarCenaLista } from './motor-cenas.js';

export function telaWals() {
  listarCena(
    'wal',
    '🪵 O wal',
    subCena('grava e segue'),
    WALS,
    abrirWal,
    valor => { walSessao = valor; }
  );
}

function abrirWal(id) {
  abrirCenaLista(id, walPorId, cena => { walSessao = cena; }, pintarWal, telaWals);
}

export function pintarWal() {
  pintarCenaLista(walSessao, {
    rota: 'wal',
    aoLista: telaWals,
    repintar: pintarWal,
    avaliar: avaliarWal,
    registrar: registrarWal,
    tituloFim: 'Wal no alvo!'
  });
}

export function telaLsns() {
  listarCena(
    'lsn',
    '🧷 O lsn',
    subCena('numera e segue'),
    LSNS,
    abrirLsn,
    valor => { lsnSessao = valor; }
  );
}

function abrirLsn(id) {
  abrirCenaLista(id, lsnPorId, cena => { lsnSessao = cena; }, pintarLsn, telaLsns);
}

export function pintarLsn() {
  pintarCenaLista(lsnSessao, {
    rota: 'lsn',
    aoLista: telaLsns,
    repintar: pintarLsn,
    avaliar: avaliarLsn,
    registrar: registrarLsn,
    tituloFim: 'Lsn no alvo!'
  });
}

export function telaCheckpoints() {
  listarCena(
    'checkpoint',
    '📍 O checkpoint',
    subCena('marca e fecha'),
    CHECKPOINTS,
    abrirCheckpoint,
    valor => { checkpointSessao = valor; }
  );
}

function abrirCheckpoint(id) {
  abrirCenaLista(id, checkpointPorId, cena => { checkpointSessao = cena; }, pintarCheckpoint, telaCheckpoints);
}

export function pintarCheckpoint() {
  pintarCenaLista(checkpointSessao, {
    rota: 'checkpoint',
    aoLista: telaCheckpoints,
    repintar: pintarCheckpoint,
    avaliar: avaliarCheckpoint,
    registrar: registrarCheckpoint,
    tituloFim: 'Checkpoint no alvo!'
  });
}

export function telaNonces() {
  listarCena(
    'nonce',
    '🎲 O nonce',
    subCena('entra e segue'),
    NONCES,
    abrirNonce,
    valor => { nonceSessao = valor; }
  );
}

function abrirNonce(id) {
  abrirCenaLista(id, noncePorId, cena => { nonceSessao = cena; }, pintarNonce, telaNonces);
}

export function pintarNonce() {
  pintarCenaLista(nonceSessao, {
    rota: 'nonce',
    aoLista: telaNonces,
    repintar: pintarNonce,
    avaliar: avaliarNonce,
    registrar: registrarNonce,
    tituloFim: 'Nonce no alvo!'
  });
}

export function telaHmacs() {
  listarCena(
    'hmac',
    '🏷️ O hmac',
    subCena('sela e segue'),
    HMACS,
    abrirHmac,
    valor => { hmacSessao = valor; }
  );
}

function abrirHmac(id) {
  abrirCenaLista(id, hmacPorId, cena => { hmacSessao = cena; }, pintarHmac, telaHmacs);
}

export function pintarHmac() {
  pintarCenaLista(hmacSessao, {
    rota: 'hmac',
    aoLista: telaHmacs,
    repintar: pintarHmac,
    avaliar: avaliarHmac,
    registrar: registrarHmac,
    tituloFim: 'Hmac no alvo!'
  });
}

export function telaEnvelopes() {
  listarCena(
    'envelope',
    '✉️ O envelope',
    subCena('embala e fecha'),
    ENVELOPES,
    abrirEnvelope,
    valor => { envelopeSessao = valor; }
  );
}

function abrirEnvelope(id) {
  abrirCenaLista(id, envelopePorId, cena => { envelopeSessao = cena; }, pintarEnvelope, telaEnvelopes);
}

export function pintarEnvelope() {
  pintarCenaLista(envelopeSessao, {
    rota: 'envelope',
    aoLista: telaEnvelopes,
    repintar: pintarEnvelope,
    avaliar: avaliarEnvelope,
    registrar: registrarEnvelope,
    tituloFim: 'Envelope no alvo!'
  });
}

export function telaLeases() {
  listarCena(
    'lease',
    '🔑 O lease',
    subCena('entra e segue'),
    LEASES,
    abrirLease,
    valor => { leaseSessao = valor; }
  );
}

function abrirLease(id) {
  abrirCenaLista(id, leasePorId, cena => { leaseSessao = cena; }, pintarLease, telaLeases);
}

export function pintarLease() {
  pintarCenaLista(leaseSessao, {
    rota: 'lease',
    aoLista: telaLeases,
    repintar: pintarLease,
    avaliar: avaliarLease,
    registrar: registrarLease,
    tituloFim: 'Lease no alvo!'
  });
}

export function telaRenovacoes() {
  listarCena(
    'renovacao',
    '🔄 A renovação',
    subCena('renova e segue'),
    RENOVACOES,
    abrirRenovacao,
    valor => { renovacaoSessao = valor; }
  );
}

function abrirRenovacao(id) {
  abrirCenaLista(id, renovacaoPorId, cena => { renovacaoSessao = cena; }, pintarRenovacao, telaRenovacoes);
}

export function pintarRenovacao() {
  pintarCenaLista(renovacaoSessao, {
    rota: 'renovacao',
    aoLista: telaRenovacoes,
    repintar: pintarRenovacao,
    avaliar: avaliarRenovacao,
    registrar: registrarRenovacao,
    tituloFim: 'Renovação no alvo!'
  });
}

export function telaVencimentos() {
  listarCena(
    'vencimento',
    '⌛ O vencimento',
    subCena('vence e segue'),
    VENCIMENTOS,
    abrirVencimento,
    valor => { vencimentoSessao = valor; }
  );
}

function abrirVencimento(id) {
  abrirCenaLista(id, vencimentoPorId, cena => { vencimentoSessao = cena; }, pintarVencimento, telaVencimentos);
}

export function pintarVencimento() {
  pintarCenaLista(vencimentoSessao, {
    rota: 'vencimento',
    aoLista: telaVencimentos,
    repintar: pintarVencimento,
    avaliar: avaliarVencimento,
    registrar: registrarVencimento,
    tituloFim: 'Vencimento no alvo!'
  });
}

export function telaOutboxes() {
  listarCena(
    'outbox',
    '📤 O outbox',
    subCena('entra e segue'),
    OUTBOXES,
    abrirOutbox,
    valor => { outboxSessao = valor; }
  );
}

function abrirOutbox(id) {
  abrirCenaLista(id, outboxPorId, cena => { outboxSessao = cena; }, pintarOutbox, telaOutboxes);
}

export function pintarOutbox() {
  pintarCenaLista(outboxSessao, {
    rota: 'outbox',
    aoLista: telaOutboxes,
    repintar: pintarOutbox,
    avaliar: avaliarOutbox,
    registrar: registrarOutbox,
    tituloFim: 'Outbox no alvo!'
  });
}

export function telaInboxes() {
  listarCena(
    'inbox',
    '📥 O inbox',
    subCena('recebe e segue'),
    INBOXES,
    abrirInbox,
    valor => { inboxSessao = valor; }
  );
}

function abrirInbox(id) {
  abrirCenaLista(id, inboxPorId, cena => { inboxSessao = cena; }, pintarInbox, telaInboxes);
}

export function pintarInbox() {
  pintarCenaLista(inboxSessao, {
    rota: 'inbox',
    aoLista: telaInboxes,
    repintar: pintarInbox,
    avaliar: avaliarInbox,
    registrar: registrarInbox,
    tituloFim: 'Inbox no alvo!'
  });
}

export function telaRelays() {
  listarCena(
    'relay',
    '📮 O relay',
    subCena('repassa e segue'),
    RELAYS,
    abrirRelay,
    valor => { relaySessao = valor; }
  );
}

function abrirRelay(id) {
  abrirCenaLista(id, relayPorId, cena => { relaySessao = cena; }, pintarRelay, telaRelays);
}

export function pintarRelay() {
  pintarCenaLista(relaySessao, {
    rota: 'relay',
    aoLista: telaRelays,
    repintar: pintarRelay,
    avaliar: avaliarRelay,
    registrar: registrarRelay,
    tituloFim: 'Relay no alvo!'
  });
}

export function telaOffsets() {
  listarCena(
    'offset',
    '📏 O offset',
    subCena('marca e segue'),
    OFFSETS,
    abrirOffset,
    valor => { offsetSessao = valor; }
  );
}

function abrirOffset(id) {
  abrirCenaLista(id, offsetPorId, cena => { offsetSessao = cena; }, pintarOffset, telaOffsets);
}

export function pintarOffset() {
  pintarCenaLista(offsetSessao, {
    rota: 'offset',
    aoLista: telaOffsets,
    repintar: pintarOffset,
    avaliar: avaliarOffset,
    registrar: registrarOffset,
    tituloFim: 'Offset no alvo!'
  });
}

export function telaLags() {
  listarCena(
    'lag',
    '🐢 O lag',
    subCena('atrasa e segue'),
    LAGS,
    abrirLag,
    valor => { lagSessao = valor; }
  );
}

function abrirLag(id) {
  abrirCenaLista(id, lagPorId, cena => { lagSessao = cena; }, pintarLag, telaLags);
}

export function pintarLag() {
  pintarCenaLista(lagSessao, {
    rota: 'lag',
    aoLista: telaLags,
    repintar: pintarLag,
    avaliar: avaliarLag,
    registrar: registrarLag,
    tituloFim: 'Lag no alvo!'
  });
}

export function telaAcks() {
  listarCena(
    'ack',
    '✅ O ack',
    subCena('confirma e segue'),
    ACKS,
    abrirAck,
    valor => { ackSessao = valor; }
  );
}

function abrirAck(id) {
  abrirCenaLista(id, ackPorId, cena => { ackSessao = cena; }, pintarAck, telaAcks);
}

export function pintarAck() {
  pintarCenaLista(ackSessao, {
    rota: 'ack',
    aoLista: telaAcks,
    repintar: pintarAck,
    avaliar: avaliarAck,
    registrar: registrarAck,
    tituloFim: 'Ack no alvo!'
  });
}

export function telaSnapshots() {
  listarCena(
    'snapshot',
    '📷 O snapshot',
    subCena('guarda e segue'),
    SNAPSHOTS,
    abrirSnapshot,
    valor => { snapshotSessao = valor; }
  );
}

function abrirSnapshot(id) {
  abrirCenaLista(id, snapshotPorId, cena => { snapshotSessao = cena; }, pintarSnapshot, telaSnapshots);
}

export function pintarSnapshot() {
  pintarCenaLista(snapshotSessao, {
    rota: 'snapshot',
    aoLista: telaSnapshots,
    repintar: pintarSnapshot,
    avaliar: avaliarSnapshot,
    registrar: registrarSnapshot,
    tituloFim: 'Snapshot no alvo!'
  });
}

export function telaRestores() {
  listarCena(
    'restore',
    '↩️ O restore',
    subCena('devolve e segue'),
    RESTORES,
    abrirRestore,
    valor => { restoreSessao = valor; }
  );
}

function abrirRestore(id) {
  abrirCenaLista(id, restorePorId, cena => { restoreSessao = cena; }, pintarRestore, telaRestores);
}

export function pintarRestore() {
  pintarCenaLista(restoreSessao, {
    rota: 'restore',
    aoLista: telaRestores,
    repintar: pintarRestore,
    avaliar: avaliarRestore,
    registrar: registrarRestore,
    tituloFim: 'Restore no alvo!'
  });
}

export function telaPromotes() {
  listarCena(
    'promote',
    '🚀 O promote',
    subCena('eleva e segue'),
    PROMOTES,
    abrirPromote,
    valor => { promoteSessao = valor; }
  );
}

function abrirPromote(id) {
  abrirCenaLista(id, promotePorId, cena => { promoteSessao = cena; }, pintarPromote, telaPromotes);
}

export function pintarPromote() {
  pintarCenaLista(promoteSessao, {
    rota: 'promote',
    aoLista: telaPromotes,
    repintar: pintarPromote,
    avaliar: avaliarPromote,
    registrar: registrarPromote,
    tituloFim: 'Promote no alvo!'
  });
}

export let walSessao = null;
export let lsnSessao = null;
export let checkpointSessao = null;
export let nonceSessao = null;
export let hmacSessao = null;
export let envelopeSessao = null;
export let leaseSessao = null;
export let renovacaoSessao = null;
export let vencimentoSessao = null;
export let outboxSessao = null;
export let inboxSessao = null;
export let relaySessao = null;
export let offsetSessao = null;
export let lagSessao = null;
export let ackSessao = null;
export let snapshotSessao = null;
export let restoreSessao = null;
export let promoteSessao = null;

export function telasDeRegistro() {
  return {
    wal: telaWals,
    lsn: telaLsns,
    checkpoint: telaCheckpoints,
    nonce: telaNonces,
    hmac: telaHmacs,
    envelope: telaEnvelopes,
    lease: telaLeases,
    renovacao: telaRenovacoes,
    vencimento: telaVencimentos,
    outbox: telaOutboxes,
    inbox: telaInboxes,
    relay: telaRelays,
    offset: telaOffsets,
    lag: telaLags,
    ack: telaAcks,
    snapshot: telaSnapshots,
    restore: telaRestores,
    promote: telaPromotes
  };
}

export function rotasDeRegistro() {
  return {
    wal: () => (walSessao && !walSessao.concluido ? pintarWal() : telaWals()),
    lsn: () => (lsnSessao && !lsnSessao.concluido ? pintarLsn() : telaLsns()),
    checkpoint: () => (checkpointSessao && !checkpointSessao.concluido ? pintarCheckpoint() : telaCheckpoints()),
    nonce: () => (nonceSessao && !nonceSessao.concluido ? pintarNonce() : telaNonces()),
    hmac: () => (hmacSessao && !hmacSessao.concluido ? pintarHmac() : telaHmacs()),
    envelope: () => (envelopeSessao && !envelopeSessao.concluido ? pintarEnvelope() : telaEnvelopes()),
    lease: () => (leaseSessao && !leaseSessao.concluido ? pintarLease() : telaLeases()),
    renovacao: () => (renovacaoSessao && !renovacaoSessao.concluido ? pintarRenovacao() : telaRenovacoes()),
    vencimento: () => (vencimentoSessao && !vencimentoSessao.concluido ? pintarVencimento() : telaVencimentos()),
    outbox: () => (outboxSessao && !outboxSessao.concluido ? pintarOutbox() : telaOutboxes()),
    inbox: () => (inboxSessao && !inboxSessao.concluido ? pintarInbox() : telaInboxes()),
    relay: () => (relaySessao && !relaySessao.concluido ? pintarRelay() : telaRelays()),
    offset: () => (offsetSessao && !offsetSessao.concluido ? pintarOffset() : telaOffsets()),
    lag: () => (lagSessao && !lagSessao.concluido ? pintarLag() : telaLags()),
    ack: () => (ackSessao && !ackSessao.concluido ? pintarAck() : telaAcks()),
    snapshot: () => (snapshotSessao && !snapshotSessao.concluido ? pintarSnapshot() : telaSnapshots()),
    restore: () => (restoreSessao && !restoreSessao.concluido ? pintarRestore() : telaRestores()),
    promote: () => (promoteSessao && !promoteSessao.concluido ? pintarPromote() : telaPromotes())
  };
}
