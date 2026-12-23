// Cenas de WAL, lease e mensageria, do WAL ao promote.

import { registrarWal, registrarLsn, registrarCheckpoint, registrarNonce, registrarHmac, registrarEnvelope, registrarLease, registrarRenovacao, registrarVencimento, registrarOutbox, registrarInbox, registrarRelay, registrarOffset, registrarLag, registrarAck, registrarSnapshot, registrarRestore, registrarPromote } from './game.js';
import { T } from './nucleo.js';
import { subCena, listarCena, abrirCenaLista, pintarCenaLista } from './motor-cenas.js';

export function telaWals() {
  listarCena(
    'wal',
    '🪵 O wal',
    subCena('grava e segue'),
    T.WALS,
    abrirWal,
    valor => { walSessao = valor; }
  );
}

function abrirWal(id) {
  abrirCenaLista(id, T.walPorId, cena => { walSessao = cena; }, pintarWal, telaWals);
}

export function pintarWal() {
  pintarCenaLista(walSessao, {
    rota: 'wal',
    aoLista: telaWals,
    repintar: pintarWal,
    avaliar: T.avaliarWal,
    registrar: registrarWal,
    tituloFim: 'Wal no alvo!'
  });
}

export function telaLsns() {
  listarCena(
    'lsn',
    '🧷 O lsn',
    subCena('numera e segue'),
    T.LSNS,
    abrirLsn,
    valor => { lsnSessao = valor; }
  );
}

function abrirLsn(id) {
  abrirCenaLista(id, T.lsnPorId, cena => { lsnSessao = cena; }, pintarLsn, telaLsns);
}

export function pintarLsn() {
  pintarCenaLista(lsnSessao, {
    rota: 'lsn',
    aoLista: telaLsns,
    repintar: pintarLsn,
    avaliar: T.avaliarLsn,
    registrar: registrarLsn,
    tituloFim: 'Lsn no alvo!'
  });
}

export function telaCheckpoints() {
  listarCena(
    'checkpoint',
    '📍 O checkpoint',
    subCena('marca e fecha'),
    T.CHECKPOINTS,
    abrirCheckpoint,
    valor => { checkpointSessao = valor; }
  );
}

function abrirCheckpoint(id) {
  abrirCenaLista(id, T.checkpointPorId, cena => { checkpointSessao = cena; }, pintarCheckpoint, telaCheckpoints);
}

export function pintarCheckpoint() {
  pintarCenaLista(checkpointSessao, {
    rota: 'checkpoint',
    aoLista: telaCheckpoints,
    repintar: pintarCheckpoint,
    avaliar: T.avaliarCheckpoint,
    registrar: registrarCheckpoint,
    tituloFim: 'Checkpoint no alvo!'
  });
}

export function telaNonces() {
  listarCena(
    'nonce',
    '🎲 O nonce',
    subCena('entra e segue'),
    T.NONCES,
    abrirNonce,
    valor => { nonceSessao = valor; }
  );
}

function abrirNonce(id) {
  abrirCenaLista(id, T.noncePorId, cena => { nonceSessao = cena; }, pintarNonce, telaNonces);
}

export function pintarNonce() {
  pintarCenaLista(nonceSessao, {
    rota: 'nonce',
    aoLista: telaNonces,
    repintar: pintarNonce,
    avaliar: T.avaliarNonce,
    registrar: registrarNonce,
    tituloFim: 'Nonce no alvo!'
  });
}

export function telaHmacs() {
  listarCena(
    'hmac',
    '🏷️ O hmac',
    subCena('sela e segue'),
    T.HMACS,
    abrirHmac,
    valor => { hmacSessao = valor; }
  );
}

function abrirHmac(id) {
  abrirCenaLista(id, T.hmacPorId, cena => { hmacSessao = cena; }, pintarHmac, telaHmacs);
}

export function pintarHmac() {
  pintarCenaLista(hmacSessao, {
    rota: 'hmac',
    aoLista: telaHmacs,
    repintar: pintarHmac,
    avaliar: T.avaliarHmac,
    registrar: registrarHmac,
    tituloFim: 'Hmac no alvo!'
  });
}

export function telaEnvelopes() {
  listarCena(
    'envelope',
    '✉️ O envelope',
    subCena('embala e fecha'),
    T.ENVELOPES,
    abrirEnvelope,
    valor => { envelopeSessao = valor; }
  );
}

function abrirEnvelope(id) {
  abrirCenaLista(id, T.envelopePorId, cena => { envelopeSessao = cena; }, pintarEnvelope, telaEnvelopes);
}

export function pintarEnvelope() {
  pintarCenaLista(envelopeSessao, {
    rota: 'envelope',
    aoLista: telaEnvelopes,
    repintar: pintarEnvelope,
    avaliar: T.avaliarEnvelope,
    registrar: registrarEnvelope,
    tituloFim: 'Envelope no alvo!'
  });
}

export function telaLeases() {
  listarCena(
    'lease',
    '🔑 O lease',
    subCena('entra e segue'),
    T.LEASES,
    abrirLease,
    valor => { leaseSessao = valor; }
  );
}

function abrirLease(id) {
  abrirCenaLista(id, T.leasePorId, cena => { leaseSessao = cena; }, pintarLease, telaLeases);
}

export function pintarLease() {
  pintarCenaLista(leaseSessao, {
    rota: 'lease',
    aoLista: telaLeases,
    repintar: pintarLease,
    avaliar: T.avaliarLease,
    registrar: registrarLease,
    tituloFim: 'Lease no alvo!'
  });
}

export function telaRenovacoes() {
  listarCena(
    'renovacao',
    '🔄 A renovação',
    subCena('renova e segue'),
    T.RENOVACOES,
    abrirRenovacao,
    valor => { renovacaoSessao = valor; }
  );
}

function abrirRenovacao(id) {
  abrirCenaLista(id, T.renovacaoPorId, cena => { renovacaoSessao = cena; }, pintarRenovacao, telaRenovacoes);
}

export function pintarRenovacao() {
  pintarCenaLista(renovacaoSessao, {
    rota: 'renovacao',
    aoLista: telaRenovacoes,
    repintar: pintarRenovacao,
    avaliar: T.avaliarRenovacao,
    registrar: registrarRenovacao,
    tituloFim: 'Renovação no alvo!'
  });
}

export function telaVencimentos() {
  listarCena(
    'vencimento',
    '⌛ O vencimento',
    subCena('vence e segue'),
    T.VENCIMENTOS,
    abrirVencimento,
    valor => { vencimentoSessao = valor; }
  );
}

function abrirVencimento(id) {
  abrirCenaLista(id, T.vencimentoPorId, cena => { vencimentoSessao = cena; }, pintarVencimento, telaVencimentos);
}

export function pintarVencimento() {
  pintarCenaLista(vencimentoSessao, {
    rota: 'vencimento',
    aoLista: telaVencimentos,
    repintar: pintarVencimento,
    avaliar: T.avaliarVencimento,
    registrar: registrarVencimento,
    tituloFim: 'Vencimento no alvo!'
  });
}

export function telaOutboxes() {
  listarCena(
    'outbox',
    '📤 O outbox',
    subCena('entra e segue'),
    T.OUTBOXES,
    abrirOutbox,
    valor => { outboxSessao = valor; }
  );
}

function abrirOutbox(id) {
  abrirCenaLista(id, T.outboxPorId, cena => { outboxSessao = cena; }, pintarOutbox, telaOutboxes);
}

export function pintarOutbox() {
  pintarCenaLista(outboxSessao, {
    rota: 'outbox',
    aoLista: telaOutboxes,
    repintar: pintarOutbox,
    avaliar: T.avaliarOutbox,
    registrar: registrarOutbox,
    tituloFim: 'Outbox no alvo!'
  });
}

export function telaInboxes() {
  listarCena(
    'inbox',
    '📥 O inbox',
    subCena('recebe e segue'),
    T.INBOXES,
    abrirInbox,
    valor => { inboxSessao = valor; }
  );
}

function abrirInbox(id) {
  abrirCenaLista(id, T.inboxPorId, cena => { inboxSessao = cena; }, pintarInbox, telaInboxes);
}

export function pintarInbox() {
  pintarCenaLista(inboxSessao, {
    rota: 'inbox',
    aoLista: telaInboxes,
    repintar: pintarInbox,
    avaliar: T.avaliarInbox,
    registrar: registrarInbox,
    tituloFim: 'Inbox no alvo!'
  });
}

export function telaRelays() {
  listarCena(
    'relay',
    '📮 O relay',
    subCena('repassa e segue'),
    T.RELAYS,
    abrirRelay,
    valor => { relaySessao = valor; }
  );
}

function abrirRelay(id) {
  abrirCenaLista(id, T.relayPorId, cena => { relaySessao = cena; }, pintarRelay, telaRelays);
}

export function pintarRelay() {
  pintarCenaLista(relaySessao, {
    rota: 'relay',
    aoLista: telaRelays,
    repintar: pintarRelay,
    avaliar: T.avaliarRelay,
    registrar: registrarRelay,
    tituloFim: 'Relay no alvo!'
  });
}

export function telaOffsets() {
  listarCena(
    'offset',
    '📏 O offset',
    subCena('marca e segue'),
    T.OFFSETS,
    abrirOffset,
    valor => { offsetSessao = valor; }
  );
}

function abrirOffset(id) {
  abrirCenaLista(id, T.offsetPorId, cena => { offsetSessao = cena; }, pintarOffset, telaOffsets);
}

export function pintarOffset() {
  pintarCenaLista(offsetSessao, {
    rota: 'offset',
    aoLista: telaOffsets,
    repintar: pintarOffset,
    avaliar: T.avaliarOffset,
    registrar: registrarOffset,
    tituloFim: 'Offset no alvo!'
  });
}

export function telaLags() {
  listarCena(
    'lag',
    '🐢 O lag',
    subCena('atrasa e segue'),
    T.LAGS,
    abrirLag,
    valor => { lagSessao = valor; }
  );
}

function abrirLag(id) {
  abrirCenaLista(id, T.lagPorId, cena => { lagSessao = cena; }, pintarLag, telaLags);
}

export function pintarLag() {
  pintarCenaLista(lagSessao, {
    rota: 'lag',
    aoLista: telaLags,
    repintar: pintarLag,
    avaliar: T.avaliarLag,
    registrar: registrarLag,
    tituloFim: 'Lag no alvo!'
  });
}

export function telaAcks() {
  listarCena(
    'ack',
    '✅ O ack',
    subCena('confirma e segue'),
    T.ACKS,
    abrirAck,
    valor => { ackSessao = valor; }
  );
}

function abrirAck(id) {
  abrirCenaLista(id, T.ackPorId, cena => { ackSessao = cena; }, pintarAck, telaAcks);
}

export function pintarAck() {
  pintarCenaLista(ackSessao, {
    rota: 'ack',
    aoLista: telaAcks,
    repintar: pintarAck,
    avaliar: T.avaliarAck,
    registrar: registrarAck,
    tituloFim: 'Ack no alvo!'
  });
}

export function telaSnapshots() {
  listarCena(
    'snapshot',
    '📷 O snapshot',
    subCena('guarda e segue'),
    T.SNAPSHOTS,
    abrirSnapshot,
    valor => { snapshotSessao = valor; }
  );
}

function abrirSnapshot(id) {
  abrirCenaLista(id, T.snapshotPorId, cena => { snapshotSessao = cena; }, pintarSnapshot, telaSnapshots);
}

export function pintarSnapshot() {
  pintarCenaLista(snapshotSessao, {
    rota: 'snapshot',
    aoLista: telaSnapshots,
    repintar: pintarSnapshot,
    avaliar: T.avaliarSnapshot,
    registrar: registrarSnapshot,
    tituloFim: 'Snapshot no alvo!'
  });
}

export function telaRestores() {
  listarCena(
    'restore',
    '↩️ O restore',
    subCena('devolve e segue'),
    T.RESTORES,
    abrirRestore,
    valor => { restoreSessao = valor; }
  );
}

function abrirRestore(id) {
  abrirCenaLista(id, T.restorePorId, cena => { restoreSessao = cena; }, pintarRestore, telaRestores);
}

export function pintarRestore() {
  pintarCenaLista(restoreSessao, {
    rota: 'restore',
    aoLista: telaRestores,
    repintar: pintarRestore,
    avaliar: T.avaliarRestore,
    registrar: registrarRestore,
    tituloFim: 'Restore no alvo!'
  });
}

export function telaPromotes() {
  listarCena(
    'promote',
    '🚀 O promote',
    subCena('eleva e segue'),
    T.PROMOTES,
    abrirPromote,
    valor => { promoteSessao = valor; }
  );
}

function abrirPromote(id) {
  abrirCenaLista(id, T.promotePorId, cena => { promoteSessao = cena; }, pintarPromote, telaPromotes);
}

export function pintarPromote() {
  pintarCenaLista(promoteSessao, {
    rota: 'promote',
    aoLista: telaPromotes,
    repintar: pintarPromote,
    avaliar: T.avaliarPromote,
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
