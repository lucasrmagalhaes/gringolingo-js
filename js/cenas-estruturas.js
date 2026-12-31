// Cenas de estruturas e CRDT, do bloom ao causal.

import { registrarBloom, registrarCuco, registrarEsboco, registrarMerkle, registrarRadix, registrarTrie, registrarGossip, registrarPhi, registrarAccrual, registrarHint, registrarVacuum, registrarFreeze, registrarBitmap, registrarRoaring, registrarHyper, registrarCrdt, registrarLww, registrarOrset, registrarVector, registrarDot, registrarCausal } from './game.js';
import { BLOOMS, bloomPorId, avaliarBloom, CUCOS, cucoPorId, avaliarCuco, ESBOCOS, esbocoPorId, avaliarEsboco } from './bloom.js';
import { MERKLES, merklePorId, avaliarMerkle, RADIXES, radixPorId, avaliarRadix, TRIES, triePorId, avaliarTrie } from './merkle.js';
import { GOSSIPS, gossipPorId, avaliarGossip, PHIS, phiPorId, avaliarPhi, ACCRUALS, accrualPorId, avaliarAccrual } from './gossip.js';
import { HINTS, hintPorId, avaliarHint, VACUUMS, vacuumPorId, avaliarVacuum, FREEZES, freezePorId, avaliarFreeze } from './hint.js';
import { BITMAPS, bitmapPorId, avaliarBitmap, ROARINGS, roaringPorId, avaliarRoaring, HYPERS, hyperPorId, avaliarHyper } from './bitmap.js';
import { CRDTS, crdtPorId, avaliarCrdt, LWWS, lwwPorId, avaliarLww, ORSETS, orsetPorId, avaliarOrset } from './crdt.js';
import { VECTORS, vectorPorId, avaliarVector, DOTS, dotPorId, avaliarDot, CAUSALS, causalPorId, avaliarCausal } from './vector.js';
import { subCena, listarCena, abrirCenaLista, pintarCenaLista } from './motor-cenas.js';

export function telaBlooms() {
  listarCena(
    'bloom',
    '🌸 O bloom',
    subCena('marca e segue'),
    BLOOMS,
    abrirBloom,
    valor => { bloomSessao = valor; }
  );
}

function abrirBloom(id) {
  abrirCenaLista(id, bloomPorId, cena => { bloomSessao = cena; }, pintarBloom, telaBlooms);
}

export function pintarBloom() {
  pintarCenaLista(bloomSessao, {
    rota: 'bloom',
    aoLista: telaBlooms,
    repintar: pintarBloom,
    avaliar: avaliarBloom,
    registrar: registrarBloom,
    tituloFim: 'Bloom no alvo!'
  });
}

export function telaCucos() {
  listarCena(
    'cuco',
    '🪺 O cuco',
    subCena('move e segue'),
    CUCOS,
    abrirCuco,
    valor => { cucoSessao = valor; }
  );
}

function abrirCuco(id) {
  abrirCenaLista(id, cucoPorId, cena => { cucoSessao = cena; }, pintarCuco, telaCucos);
}

export function pintarCuco() {
  pintarCenaLista(cucoSessao, {
    rota: 'cuco',
    aoLista: telaCucos,
    repintar: pintarCuco,
    avaliar: avaliarCuco,
    registrar: registrarCuco,
    tituloFim: 'Cuco no alvo!'
  });
}

export function telaEsbocos() {
  listarCena(
    'esboco',
    '✏️ O esboço',
    subCena('conta e segue'),
    ESBOCOS,
    abrirEsboco,
    valor => { esbocoSessao = valor; }
  );
}

function abrirEsboco(id) {
  abrirCenaLista(id, esbocoPorId, cena => { esbocoSessao = cena; }, pintarEsboco, telaEsbocos);
}

export function pintarEsboco() {
  pintarCenaLista(esbocoSessao, {
    rota: 'esboco',
    aoLista: telaEsbocos,
    repintar: pintarEsboco,
    avaliar: avaliarEsboco,
    registrar: registrarEsboco,
    tituloFim: 'Esboço no alvo!'
  });
}

export function telaMerkles() {
  listarCena(
    'merkle',
    '🌳 O merkle',
    subCena('sela e segue'),
    MERKLES,
    abrirMerkle,
    valor => { merkleSessao = valor; }
  );
}

function abrirMerkle(id) {
  abrirCenaLista(id, merklePorId, cena => { merkleSessao = cena; }, pintarMerkle, telaMerkles);
}

export function pintarMerkle() {
  pintarCenaLista(merkleSessao, {
    rota: 'merkle',
    aoLista: telaMerkles,
    repintar: pintarMerkle,
    avaliar: avaliarMerkle,
    registrar: registrarMerkle,
    tituloFim: 'Merkle no alvo!'
  });
}

export function telaRadixes() {
  listarCena(
    'radix',
    '✂️ O radix',
    subCena('corta e segue'),
    RADIXES,
    abrirRadix,
    valor => { radixSessao = valor; }
  );
}

function abrirRadix(id) {
  abrirCenaLista(id, radixPorId, cena => { radixSessao = cena; }, pintarRadix, telaRadixes);
}

export function pintarRadix() {
  pintarCenaLista(radixSessao, {
    rota: 'radix',
    aoLista: telaRadixes,
    repintar: pintarRadix,
    avaliar: avaliarRadix,
    registrar: registrarRadix,
    tituloFim: 'Radix no alvo!'
  });
}

export function telaTries() {
  listarCena(
    'trie',
    '🔤 O trie',
    subCena('guarda e segue'),
    TRIES,
    abrirTrie,
    valor => { trieSessao = valor; }
  );
}

function abrirTrie(id) {
  abrirCenaLista(id, triePorId, cena => { trieSessao = cena; }, pintarTrie, telaTries);
}

export function pintarTrie() {
  pintarCenaLista(trieSessao, {
    rota: 'trie',
    aoLista: telaTries,
    repintar: pintarTrie,
    avaliar: avaliarTrie,
    registrar: registrarTrie,
    tituloFim: 'Trie no alvo!'
  });
}

export function telaGossips() {
  listarCena(
    'gossip',
    '📣 O gossip',
    subCena('troca e segue'),
    GOSSIPS,
    abrirGossip,
    valor => { gossipSessao = valor; }
  );
}

function abrirGossip(id) {
  abrirCenaLista(id, gossipPorId, cena => { gossipSessao = cena; }, pintarGossip, telaGossips);
}

export function pintarGossip() {
  pintarCenaLista(gossipSessao, {
    rota: 'gossip',
    aoLista: telaGossips,
    repintar: pintarGossip,
    avaliar: avaliarGossip,
    registrar: registrarGossip,
    tituloFim: 'Gossip no alvo!'
  });
}

export function telaPhis() {
  listarCena(
    'phi',
    '📉 O phi',
    subCena('sobe e segue'),
    PHIS,
    abrirPhi,
    valor => { phiSessao = valor; }
  );
}

function abrirPhi(id) {
  abrirCenaLista(id, phiPorId, cena => { phiSessao = cena; }, pintarPhi, telaPhis);
}

export function pintarPhi() {
  pintarCenaLista(phiSessao, {
    rota: 'phi',
    aoLista: telaPhis,
    repintar: pintarPhi,
    avaliar: avaliarPhi,
    registrar: registrarPhi,
    tituloFim: 'Phi no alvo!'
  });
}

export function telaAccruals() {
  listarCena(
    'accrual',
    '🧺 O accrual',
    subCena('soma e segue'),
    ACCRUALS,
    abrirAccrual,
    valor => { accrualSessao = valor; }
  );
}

function abrirAccrual(id) {
  abrirCenaLista(id, accrualPorId, cena => { accrualSessao = cena; }, pintarAccrual, telaAccruals);
}

export function pintarAccrual() {
  pintarCenaLista(accrualSessao, {
    rota: 'accrual',
    aoLista: telaAccruals,
    repintar: pintarAccrual,
    avaliar: avaliarAccrual,
    registrar: registrarAccrual,
    tituloFim: 'Accrual no alvo!'
  });
}

export function telaHints() {
  listarCena(
    'hint',
    '🔖 O hint',
    subCena('aponta e segue'),
    HINTS,
    abrirHint,
    valor => { hintSessao = valor; }
  );
}

function abrirHint(id) {
  abrirCenaLista(id, hintPorId, cena => { hintSessao = cena; }, pintarHint, telaHints);
}

export function pintarHint() {
  pintarCenaLista(hintSessao, {
    rota: 'hint',
    aoLista: telaHints,
    repintar: pintarHint,
    avaliar: avaliarHint,
    registrar: registrarHint,
    tituloFim: 'Hint no alvo!'
  });
}

export function telaVacuums() {
  listarCena(
    'vacuum',
    '🧹 O vacuum',
    subCena('limpa e segue'),
    VACUUMS,
    abrirVacuum,
    valor => { vacuumSessao = valor; }
  );
}

function abrirVacuum(id) {
  abrirCenaLista(id, vacuumPorId, cena => { vacuumSessao = cena; }, pintarVacuum, telaVacuums);
}

export function pintarVacuum() {
  pintarCenaLista(vacuumSessao, {
    rota: 'vacuum',
    aoLista: telaVacuums,
    repintar: pintarVacuum,
    avaliar: avaliarVacuum,
    registrar: registrarVacuum,
    tituloFim: 'Vacuum no alvo!'
  });
}

export function telaFreezes() {
  listarCena(
    'freeze',
    '🧊 O freeze',
    subCena('trava e segue'),
    FREEZES,
    abrirFreeze,
    valor => { freezeSessao = valor; }
  );
}

function abrirFreeze(id) {
  abrirCenaLista(id, freezePorId, cena => { freezeSessao = cena; }, pintarFreeze, telaFreezes);
}

export function pintarFreeze() {
  pintarCenaLista(freezeSessao, {
    rota: 'freeze',
    aoLista: telaFreezes,
    repintar: pintarFreeze,
    avaliar: avaliarFreeze,
    registrar: registrarFreeze,
    tituloFim: 'Freeze no alvo!'
  });
}

export function telaBitmaps() {
  listarCena(
    'bitmap',
    '🗺️ O bitmap',
    subCena('marca e segue'),
    BITMAPS,
    abrirBitmap,
    valor => { bitmapSessao = valor; }
  );
}

function abrirBitmap(id) {
  abrirCenaLista(id, bitmapPorId, cena => { bitmapSessao = cena; }, pintarBitmap, telaBitmaps);
}

export function pintarBitmap() {
  pintarCenaLista(bitmapSessao, {
    rota: 'bitmap',
    aoLista: telaBitmaps,
    repintar: pintarBitmap,
    avaliar: avaliarBitmap,
    registrar: registrarBitmap,
    tituloFim: 'Bitmap no alvo!'
  });
}

export function telaRoarings() {
  listarCena(
    'roaring',
    '🦁 O roaring',
    subCena('junta e segue'),
    ROARINGS,
    abrirRoaring,
    valor => { roaringSessao = valor; }
  );
}

function abrirRoaring(id) {
  abrirCenaLista(id, roaringPorId, cena => { roaringSessao = cena; }, pintarRoaring, telaRoarings);
}

export function pintarRoaring() {
  pintarCenaLista(roaringSessao, {
    rota: 'roaring',
    aoLista: telaRoarings,
    repintar: pintarRoaring,
    avaliar: avaliarRoaring,
    registrar: registrarRoaring,
    tituloFim: 'Roaring no alvo!'
  });
}

export function telaHypers() {
  listarCena(
    'hyper',
    '🧮 O hyper',
    subCena('estima e segue'),
    HYPERS,
    abrirHyper,
    valor => { hyperSessao = valor; }
  );
}

function abrirHyper(id) {
  abrirCenaLista(id, hyperPorId, cena => { hyperSessao = cena; }, pintarHyper, telaHypers);
}

export function pintarHyper() {
  pintarCenaLista(hyperSessao, {
    rota: 'hyper',
    aoLista: telaHypers,
    repintar: pintarHyper,
    avaliar: avaliarHyper,
    registrar: registrarHyper,
    tituloFim: 'Hyper no alvo!'
  });
}

export function telaCrdts() {
  listarCena(
    'crdt',
    '🔀 O crdt',
    subCena('junta e segue'),
    CRDTS,
    abrirCrdt,
    valor => { crdtSessao = valor; }
  );
}

function abrirCrdt(id) {
  abrirCenaLista(id, crdtPorId, cena => { crdtSessao = cena; }, pintarCrdt, telaCrdts);
}

export function pintarCrdt() {
  pintarCenaLista(crdtSessao, {
    rota: 'crdt',
    aoLista: telaCrdts,
    repintar: pintarCrdt,
    avaliar: avaliarCrdt,
    registrar: registrarCrdt,
    tituloFim: 'Crdt no alvo!'
  });
}

export function telaLwws() {
  listarCena(
    'lww',
    '🕰️ O lww',
    subCena('vence e segue'),
    LWWS,
    abrirLww,
    valor => { lwwSessao = valor; }
  );
}

function abrirLww(id) {
  abrirCenaLista(id, lwwPorId, cena => { lwwSessao = cena; }, pintarLww, telaLwws);
}

export function pintarLww() {
  pintarCenaLista(lwwSessao, {
    rota: 'lww',
    aoLista: telaLwws,
    repintar: pintarLww,
    avaliar: avaliarLww,
    registrar: registrarLww,
    tituloFim: 'Lww no alvo!'
  });
}

export function telaOrsets() {
  listarCena(
    'orset',
    '📦 O orset',
    subCena('guarda e segue'),
    ORSETS,
    abrirOrset,
    valor => { orsetSessao = valor; }
  );
}

function abrirOrset(id) {
  abrirCenaLista(id, orsetPorId, cena => { orsetSessao = cena; }, pintarOrset, telaOrsets);
}

export function pintarOrset() {
  pintarCenaLista(orsetSessao, {
    rota: 'orset',
    aoLista: telaOrsets,
    repintar: pintarOrset,
    avaliar: avaliarOrset,
    registrar: registrarOrset,
    tituloFim: 'Orset no alvo!'
  });
}

export function telaVectors() {
  listarCena(
    'vector',
    '🧭 O vector',
    subCena('marca e segue'),
    VECTORS,
    abrirVector,
    valor => { vectorSessao = valor; }
  );
}

function abrirVector(id) {
  abrirCenaLista(id, vectorPorId, cena => { vectorSessao = cena; }, pintarVector, telaVectors);
}

export function pintarVector() {
  pintarCenaLista(vectorSessao, {
    rota: 'vector',
    aoLista: telaVectors,
    repintar: pintarVector,
    avaliar: avaliarVector,
    registrar: registrarVector,
    tituloFim: 'Vector no alvo!'
  });
}

export function telaDots() {
  listarCena(
    'dot',
    '⚫ O dot',
    subCena('nomeia e segue'),
    DOTS,
    abrirDot,
    valor => { dotSessao = valor; }
  );
}

function abrirDot(id) {
  abrirCenaLista(id, dotPorId, cena => { dotSessao = cena; }, pintarDot, telaDots);
}

export function pintarDot() {
  pintarCenaLista(dotSessao, {
    rota: 'dot',
    aoLista: telaDots,
    repintar: pintarDot,
    avaliar: avaliarDot,
    registrar: registrarDot,
    tituloFim: 'Dot no alvo!'
  });
}

export function telaCausals() {
  listarCena(
    'causal',
    '🔗 O causal',
    subCena('chega e segue'),
    CAUSALS,
    abrirCausal,
    valor => { causalSessao = valor; }
  );
}

function abrirCausal(id) {
  abrirCenaLista(id, causalPorId, cena => { causalSessao = cena; }, pintarCausal, telaCausals);
}

export function pintarCausal() {
  pintarCenaLista(causalSessao, {
    rota: 'causal',
    aoLista: telaCausals,
    repintar: pintarCausal,
    avaliar: avaliarCausal,
    registrar: registrarCausal,
    tituloFim: 'Causal no alvo!'
  });
}

export let bloomSessao = null;
export let cucoSessao = null;
export let esbocoSessao = null;
export let merkleSessao = null;
export let radixSessao = null;
export let trieSessao = null;
export let gossipSessao = null;
export let phiSessao = null;
export let accrualSessao = null;
export let hintSessao = null;
export let vacuumSessao = null;
export let freezeSessao = null;
export let bitmapSessao = null;
export let roaringSessao = null;
export let hyperSessao = null;
export let crdtSessao = null;
export let lwwSessao = null;
export let orsetSessao = null;
export let vectorSessao = null;
export let dotSessao = null;
export let causalSessao = null;

export function telasDeEstruturas() {
  return {
    bloom: telaBlooms,
    cuco: telaCucos,
    esboco: telaEsbocos,
    merkle: telaMerkles,
    radix: telaRadixes,
    trie: telaTries,
    gossip: telaGossips,
    phi: telaPhis,
    accrual: telaAccruals,
    hint: telaHints,
    vacuum: telaVacuums,
    freeze: telaFreezes,
    bitmap: telaBitmaps,
    roaring: telaRoarings,
    hyper: telaHypers,
    crdt: telaCrdts,
    lww: telaLwws,
    orset: telaOrsets,
    vector: telaVectors,
    dot: telaDots,
    causal: telaCausals
  };
}

export function rotasDeEstruturas() {
  return {
    bloom: () => (bloomSessao && !bloomSessao.concluido ? pintarBloom() : telaBlooms()),
    cuco: () => (cucoSessao && !cucoSessao.concluido ? pintarCuco() : telaCucos()),
    esboco: () => (esbocoSessao && !esbocoSessao.concluido ? pintarEsboco() : telaEsbocos()),
    merkle: () => (merkleSessao && !merkleSessao.concluido ? pintarMerkle() : telaMerkles()),
    radix: () => (radixSessao && !radixSessao.concluido ? pintarRadix() : telaRadixes()),
    trie: () => (trieSessao && !trieSessao.concluido ? pintarTrie() : telaTries()),
    gossip: () => (gossipSessao && !gossipSessao.concluido ? pintarGossip() : telaGossips()),
    phi: () => (phiSessao && !phiSessao.concluido ? pintarPhi() : telaPhis()),
    accrual: () => (accrualSessao && !accrualSessao.concluido ? pintarAccrual() : telaAccruals()),
    hint: () => (hintSessao && !hintSessao.concluido ? pintarHint() : telaHints()),
    vacuum: () => (vacuumSessao && !vacuumSessao.concluido ? pintarVacuum() : telaVacuums()),
    freeze: () => (freezeSessao && !freezeSessao.concluido ? pintarFreeze() : telaFreezes()),
    bitmap: () => (bitmapSessao && !bitmapSessao.concluido ? pintarBitmap() : telaBitmaps()),
    roaring: () => (roaringSessao && !roaringSessao.concluido ? pintarRoaring() : telaRoarings()),
    hyper: () => (hyperSessao && !hyperSessao.concluido ? pintarHyper() : telaHypers()),
    crdt: () => (crdtSessao && !crdtSessao.concluido ? pintarCrdt() : telaCrdts()),
    lww: () => (lwwSessao && !lwwSessao.concluido ? pintarLww() : telaLwws()),
    orset: () => (orsetSessao && !orsetSessao.concluido ? pintarOrset() : telaOrsets()),
    vector: () => (vectorSessao && !vectorSessao.concluido ? pintarVector() : telaVectors()),
    dot: () => (dotSessao && !dotSessao.concluido ? pintarDot() : telaDots()),
    causal: () => (causalSessao && !causalSessao.concluido ? pintarCausal() : telaCausals())
  };
}
