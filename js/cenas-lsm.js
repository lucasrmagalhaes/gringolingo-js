// Cenas do motor de armazenamento, do flush ao evict.

import { registrarFlush, registrarMemtable, registrarExtent, registrarManifest, registrarHedge, registrarDebounce, registrarSstable, registrarLatch, registrarThrottle, registrarIterator, registrarPager, registrarEvict } from './game.js';
import { FLUSHES, flushPorId, avaliarFlush, MEMTABLES, memtablePorId, avaliarMemtable, EXTENTS, extentPorId, avaliarExtent } from './flush.js';
import { MANIFESTS, manifestPorId, avaliarManifest, HEDGES, hedgePorId, avaliarHedge, DEBOUNCES, debouncePorId, avaliarDebounce } from './manifest.js';
import { SSTABLES, sstablePorId, avaliarSstable, LATCHES, latchPorId, avaliarLatch, THROTTLES, throttlePorId, avaliarThrottle } from './sstable.js';
import { ITERATORS, iteratorPorId, avaliarIterator, PAGERS, pagerPorId, avaliarPager, EVICTS, evictPorId, avaliarEvict } from './iterator.js';
import { subCena, listarCena, abrirCenaLista, pintarCenaLista } from './motor-cenas.js';

export function telaFlushes() {
  listarCena(
    'flush',
    '🚰 O flush',
    subCena('desce e segue'),
    FLUSHES,
    abrirFlush,
    valor => { flushSessao = valor; }
  );
}

function abrirFlush(id) {
  abrirCenaLista(id, flushPorId, cena => { flushSessao = cena; }, pintarFlush, telaFlushes);
}

export function pintarFlush() {
  pintarCenaLista(flushSessao, {
    rota: 'flush',
    aoLista: telaFlushes,
    repintar: pintarFlush,
    avaliar: avaliarFlush,
    registrar: registrarFlush,
    tituloFim: 'Flush no alvo!'
  });
}

export function telaMemtables() {
  listarCena(
    'memtable',
    '📥 A memtable',
    subCena('guarda e segue'),
    MEMTABLES,
    abrirMemtable,
    valor => { memtableSessao = valor; }
  );
}

function abrirMemtable(id) {
  abrirCenaLista(id, memtablePorId, cena => { memtableSessao = cena; }, pintarMemtable, telaMemtables);
}

export function pintarMemtable() {
  pintarCenaLista(memtableSessao, {
    rota: 'memtable',
    aoLista: telaMemtables,
    repintar: pintarMemtable,
    avaliar: avaliarMemtable,
    registrar: registrarMemtable,
    tituloFim: 'Memtable no alvo!'
  });
}

export function telaExtents() {
  listarCena(
    'extent',
    '📚 O extent',
    subCena('junta e segue'),
    EXTENTS,
    abrirExtent,
    valor => { extentSessao = valor; }
  );
}

function abrirExtent(id) {
  abrirCenaLista(id, extentPorId, cena => { extentSessao = cena; }, pintarExtent, telaExtents);
}

export function pintarExtent() {
  pintarCenaLista(extentSessao, {
    rota: 'extent',
    aoLista: telaExtents,
    repintar: pintarExtent,
    avaliar: avaliarExtent,
    registrar: registrarExtent,
    tituloFim: 'Extent no alvo!'
  });
}

export function telaManifests() {
  listarCena(
    'manifest',
    '📜 O manifest',
    subCena('lista e segue'),
    MANIFESTS,
    abrirManifest,
    valor => { manifestSessao = valor; }
  );
}

function abrirManifest(id) {
  abrirCenaLista(id, manifestPorId, cena => { manifestSessao = cena; }, pintarManifest, telaManifests);
}

export function pintarManifest() {
  pintarCenaLista(manifestSessao, {
    rota: 'manifest',
    aoLista: telaManifests,
    repintar: pintarManifest,
    avaliar: avaliarManifest,
    registrar: registrarManifest,
    tituloFim: 'Manifest no alvo!'
  });
}

export function telaHedges() {
  listarCena(
    'hedge',
    '🐇 O hedge',
    subCena('cobre e segue'),
    HEDGES,
    abrirHedge,
    valor => { hedgeSessao = valor; }
  );
}

function abrirHedge(id) {
  abrirCenaLista(id, hedgePorId, cena => { hedgeSessao = cena; }, pintarHedge, telaHedges);
}

export function pintarHedge() {
  pintarCenaLista(hedgeSessao, {
    rota: 'hedge',
    aoLista: telaHedges,
    repintar: pintarHedge,
    avaliar: avaliarHedge,
    registrar: registrarHedge,
    tituloFim: 'Hedge no alvo!'
  });
}

export function telaDebounces() {
  listarCena(
    'debounce',
    '⏲️ O debounce',
    subCena('espera e segue'),
    DEBOUNCES,
    abrirDebounce,
    valor => { debounceSessao = valor; }
  );
}

function abrirDebounce(id) {
  abrirCenaLista(id, debouncePorId, cena => { debounceSessao = cena; }, pintarDebounce, telaDebounces);
}

export function pintarDebounce() {
  pintarCenaLista(debounceSessao, {
    rota: 'debounce',
    aoLista: telaDebounces,
    repintar: pintarDebounce,
    avaliar: avaliarDebounce,
    registrar: registrarDebounce,
    tituloFim: 'Debounce no alvo!'
  });
}

export function telaSstables() {
  listarCena(
    'sstable',
    '🧱 O sstable',
    subCena('ordena e segue'),
    SSTABLES,
    abrirSstable,
    valor => { sstableSessao = valor; }
  );
}

function abrirSstable(id) {
  abrirCenaLista(id, sstablePorId, cena => { sstableSessao = cena; }, pintarSstable, telaSstables);
}

export function pintarSstable() {
  pintarCenaLista(sstableSessao, {
    rota: 'sstable',
    aoLista: telaSstables,
    repintar: pintarSstable,
    avaliar: avaliarSstable,
    registrar: registrarSstable,
    tituloFim: 'Sstable no alvo!'
  });
}

export function telaLatches() {
  listarCena(
    'latch',
    '🔒 O latch',
    subCena('segura e segue'),
    LATCHES,
    abrirLatch,
    valor => { latchSessao = valor; }
  );
}

function abrirLatch(id) {
  abrirCenaLista(id, latchPorId, cena => { latchSessao = cena; }, pintarLatch, telaLatches);
}

export function pintarLatch() {
  pintarCenaLista(latchSessao, {
    rota: 'latch',
    aoLista: telaLatches,
    repintar: pintarLatch,
    avaliar: avaliarLatch,
    registrar: registrarLatch,
    tituloFim: 'Latch no alvo!'
  });
}

export function telaThrottles() {
  listarCena(
    'throttle',
    '🚥 O throttle',
    subCena('limita e segue'),
    THROTTLES,
    abrirThrottle,
    valor => { throttleSessao = valor; }
  );
}

function abrirThrottle(id) {
  abrirCenaLista(id, throttlePorId, cena => { throttleSessao = cena; }, pintarThrottle, telaThrottles);
}

export function pintarThrottle() {
  pintarCenaLista(throttleSessao, {
    rota: 'throttle',
    aoLista: telaThrottles,
    repintar: pintarThrottle,
    avaliar: avaliarThrottle,
    registrar: registrarThrottle,
    tituloFim: 'Throttle no alvo!'
  });
}

export function telaIterators() {
  listarCena(
    'iterator',
    '🐾 O iterator',
    subCena('anda e segue'),
    ITERATORS,
    abrirIterator,
    valor => { iteratorSessao = valor; }
  );
}

function abrirIterator(id) {
  abrirCenaLista(id, iteratorPorId, cena => { iteratorSessao = cena; }, pintarIterator, telaIterators);
}

export function pintarIterator() {
  pintarCenaLista(iteratorSessao, {
    rota: 'iterator',
    aoLista: telaIterators,
    repintar: pintarIterator,
    avaliar: avaliarIterator,
    registrar: registrarIterator,
    tituloFim: 'Iterator no alvo!'
  });
}

export function telaPagers() {
  listarCena(
    'pager',
    '📑 O pager',
    subCena('carrega e segue'),
    PAGERS,
    abrirPager,
    valor => { pagerSessao = valor; }
  );
}

function abrirPager(id) {
  abrirCenaLista(id, pagerPorId, cena => { pagerSessao = cena; }, pintarPager, telaPagers);
}

export function pintarPager() {
  pintarCenaLista(pagerSessao, {
    rota: 'pager',
    aoLista: telaPagers,
    repintar: pintarPager,
    avaliar: avaliarPager,
    registrar: registrarPager,
    tituloFim: 'Pager no alvo!'
  });
}

export function telaEvicts() {
  listarCena(
    'evict',
    '💨 O evict',
    subCena('solta e segue'),
    EVICTS,
    abrirEvict,
    valor => { evictSessao = valor; }
  );
}

function abrirEvict(id) {
  abrirCenaLista(id, evictPorId, cena => { evictSessao = cena; }, pintarEvict, telaEvicts);
}

export function pintarEvict() {
  pintarCenaLista(evictSessao, {
    rota: 'evict',
    aoLista: telaEvicts,
    repintar: pintarEvict,
    avaliar: avaliarEvict,
    registrar: registrarEvict,
    tituloFim: 'Evict no alvo!'
  });
}

export let flushSessao = null;
export let memtableSessao = null;
export let extentSessao = null;
export let manifestSessao = null;
export let hedgeSessao = null;
export let debounceSessao = null;
export let sstableSessao = null;
export let latchSessao = null;
export let throttleSessao = null;
export let iteratorSessao = null;
export let pagerSessao = null;
export let evictSessao = null;

export function telasDeLsm() {
  return {
    flush: telaFlushes,
    memtable: telaMemtables,
    extent: telaExtents,
    manifest: telaManifests,
    hedge: telaHedges,
    debounce: telaDebounces,
    sstable: telaSstables,
    latch: telaLatches,
    throttle: telaThrottles,
    iterator: telaIterators,
    pager: telaPagers,
    evict: telaEvicts
  };
}

export function rotasDeLsm() {
  return {
    flush: () => (flushSessao && !flushSessao.concluido ? pintarFlush() : telaFlushes()),
    memtable: () => (memtableSessao && !memtableSessao.concluido ? pintarMemtable() : telaMemtables()),
    extent: () => (extentSessao && !extentSessao.concluido ? pintarExtent() : telaExtents()),
    manifest: () => (manifestSessao && !manifestSessao.concluido ? pintarManifest() : telaManifests()),
    hedge: () => (hedgeSessao && !hedgeSessao.concluido ? pintarHedge() : telaHedges()),
    debounce: () => (debounceSessao && !debounceSessao.concluido ? pintarDebounce() : telaDebounces()),
    sstable: () => (sstableSessao && !sstableSessao.concluido ? pintarSstable() : telaSstables()),
    latch: () => (latchSessao && !latchSessao.concluido ? pintarLatch() : telaLatches()),
    throttle: () => (throttleSessao && !throttleSessao.concluido ? pintarThrottle() : telaThrottles()),
    iterator: () => (iteratorSessao && !iteratorSessao.concluido ? pintarIterator() : telaIterators()),
    pager: () => (pagerSessao && !pagerSessao.concluido ? pintarPager() : telaPagers()),
    evict: () => (evictSessao && !evictSessao.concluido ? pintarEvict() : telaEvicts())
  };
}
