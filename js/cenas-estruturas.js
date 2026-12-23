// Cenas de estruturas e CRDT, do bloom ao causal.

import { registrarBloom, registrarCuco, registrarEsboco, registrarMerkle, registrarRadix, registrarTrie, registrarGossip, registrarPhi, registrarAccrual, registrarHint, registrarVacuum, registrarFreeze, registrarBitmap, registrarRoaring, registrarHyper, registrarCrdt, registrarLww, registrarOrset, registrarVector, registrarDot, registrarCausal } from './game.js';
import { T } from './nucleo.js';
import { subCena, listarCena, abrirCenaLista, pintarCenaLista } from './motor-cenas.js';

export function telaBlooms() {
  listarCena(
    'bloom',
    '🌸 O bloom',
    subCena('marca e segue'),
    T.BLOOMS,
    abrirBloom,
    valor => { bloomSessao = valor; }
  );
}

function abrirBloom(id) {
  abrirCenaLista(id, T.bloomPorId, cena => { bloomSessao = cena; }, pintarBloom, telaBlooms);
}

export function pintarBloom() {
  pintarCenaLista(bloomSessao, {
    rota: 'bloom',
    aoLista: telaBlooms,
    repintar: pintarBloom,
    avaliar: T.avaliarBloom,
    registrar: registrarBloom,
    tituloFim: 'Bloom no alvo!'
  });
}

export function telaCucos() {
  listarCena(
    'cuco',
    '🪺 O cuco',
    subCena('move e segue'),
    T.CUCOS,
    abrirCuco,
    valor => { cucoSessao = valor; }
  );
}

function abrirCuco(id) {
  abrirCenaLista(id, T.cucoPorId, cena => { cucoSessao = cena; }, pintarCuco, telaCucos);
}

export function pintarCuco() {
  pintarCenaLista(cucoSessao, {
    rota: 'cuco',
    aoLista: telaCucos,
    repintar: pintarCuco,
    avaliar: T.avaliarCuco,
    registrar: registrarCuco,
    tituloFim: 'Cuco no alvo!'
  });
}

export function telaEsbocos() {
  listarCena(
    'esboco',
    '✏️ O esboço',
    subCena('conta e segue'),
    T.ESBOCOS,
    abrirEsboco,
    valor => { esbocoSessao = valor; }
  );
}

function abrirEsboco(id) {
  abrirCenaLista(id, T.esbocoPorId, cena => { esbocoSessao = cena; }, pintarEsboco, telaEsbocos);
}

export function pintarEsboco() {
  pintarCenaLista(esbocoSessao, {
    rota: 'esboco',
    aoLista: telaEsbocos,
    repintar: pintarEsboco,
    avaliar: T.avaliarEsboco,
    registrar: registrarEsboco,
    tituloFim: 'Esboço no alvo!'
  });
}

export function telaMerkles() {
  listarCena(
    'merkle',
    '🌳 O merkle',
    subCena('sela e segue'),
    T.MERKLES,
    abrirMerkle,
    valor => { merkleSessao = valor; }
  );
}

function abrirMerkle(id) {
  abrirCenaLista(id, T.merklePorId, cena => { merkleSessao = cena; }, pintarMerkle, telaMerkles);
}

export function pintarMerkle() {
  pintarCenaLista(merkleSessao, {
    rota: 'merkle',
    aoLista: telaMerkles,
    repintar: pintarMerkle,
    avaliar: T.avaliarMerkle,
    registrar: registrarMerkle,
    tituloFim: 'Merkle no alvo!'
  });
}

export function telaRadixes() {
  listarCena(
    'radix',
    '✂️ O radix',
    subCena('corta e segue'),
    T.RADIXES,
    abrirRadix,
    valor => { radixSessao = valor; }
  );
}

function abrirRadix(id) {
  abrirCenaLista(id, T.radixPorId, cena => { radixSessao = cena; }, pintarRadix, telaRadixes);
}

export function pintarRadix() {
  pintarCenaLista(radixSessao, {
    rota: 'radix',
    aoLista: telaRadixes,
    repintar: pintarRadix,
    avaliar: T.avaliarRadix,
    registrar: registrarRadix,
    tituloFim: 'Radix no alvo!'
  });
}

export function telaTries() {
  listarCena(
    'trie',
    '🔤 O trie',
    subCena('guarda e segue'),
    T.TRIES,
    abrirTrie,
    valor => { trieSessao = valor; }
  );
}

function abrirTrie(id) {
  abrirCenaLista(id, T.triePorId, cena => { trieSessao = cena; }, pintarTrie, telaTries);
}

export function pintarTrie() {
  pintarCenaLista(trieSessao, {
    rota: 'trie',
    aoLista: telaTries,
    repintar: pintarTrie,
    avaliar: T.avaliarTrie,
    registrar: registrarTrie,
    tituloFim: 'Trie no alvo!'
  });
}

export function telaGossips() {
  listarCena(
    'gossip',
    '📣 O gossip',
    subCena('troca e segue'),
    T.GOSSIPS,
    abrirGossip,
    valor => { gossipSessao = valor; }
  );
}

function abrirGossip(id) {
  abrirCenaLista(id, T.gossipPorId, cena => { gossipSessao = cena; }, pintarGossip, telaGossips);
}

export function pintarGossip() {
  pintarCenaLista(gossipSessao, {
    rota: 'gossip',
    aoLista: telaGossips,
    repintar: pintarGossip,
    avaliar: T.avaliarGossip,
    registrar: registrarGossip,
    tituloFim: 'Gossip no alvo!'
  });
}

export function telaPhis() {
  listarCena(
    'phi',
    '📉 O phi',
    subCena('sobe e segue'),
    T.PHIS,
    abrirPhi,
    valor => { phiSessao = valor; }
  );
}

function abrirPhi(id) {
  abrirCenaLista(id, T.phiPorId, cena => { phiSessao = cena; }, pintarPhi, telaPhis);
}

export function pintarPhi() {
  pintarCenaLista(phiSessao, {
    rota: 'phi',
    aoLista: telaPhis,
    repintar: pintarPhi,
    avaliar: T.avaliarPhi,
    registrar: registrarPhi,
    tituloFim: 'Phi no alvo!'
  });
}

export function telaAccruals() {
  listarCena(
    'accrual',
    '🧺 O accrual',
    subCena('soma e segue'),
    T.ACCRUALS,
    abrirAccrual,
    valor => { accrualSessao = valor; }
  );
}

function abrirAccrual(id) {
  abrirCenaLista(id, T.accrualPorId, cena => { accrualSessao = cena; }, pintarAccrual, telaAccruals);
}

export function pintarAccrual() {
  pintarCenaLista(accrualSessao, {
    rota: 'accrual',
    aoLista: telaAccruals,
    repintar: pintarAccrual,
    avaliar: T.avaliarAccrual,
    registrar: registrarAccrual,
    tituloFim: 'Accrual no alvo!'
  });
}

export function telaHints() {
  listarCena(
    'hint',
    '🔖 O hint',
    subCena('aponta e segue'),
    T.HINTS,
    abrirHint,
    valor => { hintSessao = valor; }
  );
}

function abrirHint(id) {
  abrirCenaLista(id, T.hintPorId, cena => { hintSessao = cena; }, pintarHint, telaHints);
}

export function pintarHint() {
  pintarCenaLista(hintSessao, {
    rota: 'hint',
    aoLista: telaHints,
    repintar: pintarHint,
    avaliar: T.avaliarHint,
    registrar: registrarHint,
    tituloFim: 'Hint no alvo!'
  });
}

export function telaVacuums() {
  listarCena(
    'vacuum',
    '🧹 O vacuum',
    subCena('limpa e segue'),
    T.VACUUMS,
    abrirVacuum,
    valor => { vacuumSessao = valor; }
  );
}

function abrirVacuum(id) {
  abrirCenaLista(id, T.vacuumPorId, cena => { vacuumSessao = cena; }, pintarVacuum, telaVacuums);
}

export function pintarVacuum() {
  pintarCenaLista(vacuumSessao, {
    rota: 'vacuum',
    aoLista: telaVacuums,
    repintar: pintarVacuum,
    avaliar: T.avaliarVacuum,
    registrar: registrarVacuum,
    tituloFim: 'Vacuum no alvo!'
  });
}

export function telaFreezes() {
  listarCena(
    'freeze',
    '🧊 O freeze',
    subCena('trava e segue'),
    T.FREEZES,
    abrirFreeze,
    valor => { freezeSessao = valor; }
  );
}

function abrirFreeze(id) {
  abrirCenaLista(id, T.freezePorId, cena => { freezeSessao = cena; }, pintarFreeze, telaFreezes);
}

export function pintarFreeze() {
  pintarCenaLista(freezeSessao, {
    rota: 'freeze',
    aoLista: telaFreezes,
    repintar: pintarFreeze,
    avaliar: T.avaliarFreeze,
    registrar: registrarFreeze,
    tituloFim: 'Freeze no alvo!'
  });
}

export function telaBitmaps() {
  listarCena(
    'bitmap',
    '🗺️ O bitmap',
    subCena('marca e segue'),
    T.BITMAPS,
    abrirBitmap,
    valor => { bitmapSessao = valor; }
  );
}

function abrirBitmap(id) {
  abrirCenaLista(id, T.bitmapPorId, cena => { bitmapSessao = cena; }, pintarBitmap, telaBitmaps);
}

export function pintarBitmap() {
  pintarCenaLista(bitmapSessao, {
    rota: 'bitmap',
    aoLista: telaBitmaps,
    repintar: pintarBitmap,
    avaliar: T.avaliarBitmap,
    registrar: registrarBitmap,
    tituloFim: 'Bitmap no alvo!'
  });
}

export function telaRoarings() {
  listarCena(
    'roaring',
    '🦁 O roaring',
    subCena('junta e segue'),
    T.ROARINGS,
    abrirRoaring,
    valor => { roaringSessao = valor; }
  );
}

function abrirRoaring(id) {
  abrirCenaLista(id, T.roaringPorId, cena => { roaringSessao = cena; }, pintarRoaring, telaRoarings);
}

export function pintarRoaring() {
  pintarCenaLista(roaringSessao, {
    rota: 'roaring',
    aoLista: telaRoarings,
    repintar: pintarRoaring,
    avaliar: T.avaliarRoaring,
    registrar: registrarRoaring,
    tituloFim: 'Roaring no alvo!'
  });
}

export function telaHypers() {
  listarCena(
    'hyper',
    '🧮 O hyper',
    subCena('estima e segue'),
    T.HYPERS,
    abrirHyper,
    valor => { hyperSessao = valor; }
  );
}

function abrirHyper(id) {
  abrirCenaLista(id, T.hyperPorId, cena => { hyperSessao = cena; }, pintarHyper, telaHypers);
}

export function pintarHyper() {
  pintarCenaLista(hyperSessao, {
    rota: 'hyper',
    aoLista: telaHypers,
    repintar: pintarHyper,
    avaliar: T.avaliarHyper,
    registrar: registrarHyper,
    tituloFim: 'Hyper no alvo!'
  });
}

export function telaCrdts() {
  listarCena(
    'crdt',
    '🔀 O crdt',
    subCena('junta e segue'),
    T.CRDTS,
    abrirCrdt,
    valor => { crdtSessao = valor; }
  );
}

function abrirCrdt(id) {
  abrirCenaLista(id, T.crdtPorId, cena => { crdtSessao = cena; }, pintarCrdt, telaCrdts);
}

export function pintarCrdt() {
  pintarCenaLista(crdtSessao, {
    rota: 'crdt',
    aoLista: telaCrdts,
    repintar: pintarCrdt,
    avaliar: T.avaliarCrdt,
    registrar: registrarCrdt,
    tituloFim: 'Crdt no alvo!'
  });
}

export function telaLwws() {
  listarCena(
    'lww',
    '🕰️ O lww',
    subCena('vence e segue'),
    T.LWWS,
    abrirLww,
    valor => { lwwSessao = valor; }
  );
}

function abrirLww(id) {
  abrirCenaLista(id, T.lwwPorId, cena => { lwwSessao = cena; }, pintarLww, telaLwws);
}

export function pintarLww() {
  pintarCenaLista(lwwSessao, {
    rota: 'lww',
    aoLista: telaLwws,
    repintar: pintarLww,
    avaliar: T.avaliarLww,
    registrar: registrarLww,
    tituloFim: 'Lww no alvo!'
  });
}

export function telaOrsets() {
  listarCena(
    'orset',
    '📦 O orset',
    subCena('guarda e segue'),
    T.ORSETS,
    abrirOrset,
    valor => { orsetSessao = valor; }
  );
}

function abrirOrset(id) {
  abrirCenaLista(id, T.orsetPorId, cena => { orsetSessao = cena; }, pintarOrset, telaOrsets);
}

export function pintarOrset() {
  pintarCenaLista(orsetSessao, {
    rota: 'orset',
    aoLista: telaOrsets,
    repintar: pintarOrset,
    avaliar: T.avaliarOrset,
    registrar: registrarOrset,
    tituloFim: 'Orset no alvo!'
  });
}

export function telaVectors() {
  listarCena(
    'vector',
    '🧭 O vector',
    subCena('marca e segue'),
    T.VECTORS,
    abrirVector,
    valor => { vectorSessao = valor; }
  );
}

function abrirVector(id) {
  abrirCenaLista(id, T.vectorPorId, cena => { vectorSessao = cena; }, pintarVector, telaVectors);
}

export function pintarVector() {
  pintarCenaLista(vectorSessao, {
    rota: 'vector',
    aoLista: telaVectors,
    repintar: pintarVector,
    avaliar: T.avaliarVector,
    registrar: registrarVector,
    tituloFim: 'Vector no alvo!'
  });
}

export function telaDots() {
  listarCena(
    'dot',
    '⚫ O dot',
    subCena('nomeia e segue'),
    T.DOTS,
    abrirDot,
    valor => { dotSessao = valor; }
  );
}

function abrirDot(id) {
  abrirCenaLista(id, T.dotPorId, cena => { dotSessao = cena; }, pintarDot, telaDots);
}

export function pintarDot() {
  pintarCenaLista(dotSessao, {
    rota: 'dot',
    aoLista: telaDots,
    repintar: pintarDot,
    avaliar: T.avaliarDot,
    registrar: registrarDot,
    tituloFim: 'Dot no alvo!'
  });
}

export function telaCausals() {
  listarCena(
    'causal',
    '🔗 O causal',
    subCena('chega e segue'),
    T.CAUSALS,
    abrirCausal,
    valor => { causalSessao = valor; }
  );
}

function abrirCausal(id) {
  abrirCenaLista(id, T.causalPorId, cena => { causalSessao = cena; }, pintarCausal, telaCausals);
}

export function pintarCausal() {
  pintarCenaLista(causalSessao, {
    rota: 'causal',
    aoLista: telaCausals,
    repintar: pintarCausal,
    avaliar: T.avaliarCausal,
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
