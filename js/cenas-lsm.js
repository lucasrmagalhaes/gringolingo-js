// Cenas do motor de armazenamento, do flush ao evict.

import { registrarFlush, registrarMemtable, registrarExtent, registrarManifest, registrarHedge, registrarDebounce, registrarSstable, registrarLatch, registrarThrottle, registrarIterator, registrarPager, registrarEvict } from './game.js';
import { T } from './nucleo.js';
import { subCena, listarCena, abrirCenaLista, pintarCenaLista } from './motor-cenas.js';

export function telaFlushes() {
  listarCena(
    'flush',
    '🚰 O flush',
    subCena('desce e segue'),
    T.FLUSHES,
    abrirFlush,
    valor => { flushSessao = valor; }
  );
}

function abrirFlush(id) {
  abrirCenaLista(id, T.flushPorId, cena => { flushSessao = cena; }, pintarFlush, telaFlushes);
}

export function pintarFlush() {
  pintarCenaLista(flushSessao, {
    rota: 'flush',
    aoLista: telaFlushes,
    repintar: pintarFlush,
    avaliar: T.avaliarFlush,
    registrar: registrarFlush,
    tituloFim: 'Flush no alvo!'
  });
}

export function telaMemtables() {
  listarCena(
    'memtable',
    '📥 A memtable',
    subCena('guarda e segue'),
    T.MEMTABLES,
    abrirMemtable,
    valor => { memtableSessao = valor; }
  );
}

function abrirMemtable(id) {
  abrirCenaLista(id, T.memtablePorId, cena => { memtableSessao = cena; }, pintarMemtable, telaMemtables);
}

export function pintarMemtable() {
  pintarCenaLista(memtableSessao, {
    rota: 'memtable',
    aoLista: telaMemtables,
    repintar: pintarMemtable,
    avaliar: T.avaliarMemtable,
    registrar: registrarMemtable,
    tituloFim: 'Memtable no alvo!'
  });
}

export function telaExtents() {
  listarCena(
    'extent',
    '📚 O extent',
    subCena('junta e segue'),
    T.EXTENTS,
    abrirExtent,
    valor => { extentSessao = valor; }
  );
}

function abrirExtent(id) {
  abrirCenaLista(id, T.extentPorId, cena => { extentSessao = cena; }, pintarExtent, telaExtents);
}

export function pintarExtent() {
  pintarCenaLista(extentSessao, {
    rota: 'extent',
    aoLista: telaExtents,
    repintar: pintarExtent,
    avaliar: T.avaliarExtent,
    registrar: registrarExtent,
    tituloFim: 'Extent no alvo!'
  });
}

export function telaManifests() {
  listarCena(
    'manifest',
    '📜 O manifest',
    subCena('lista e segue'),
    T.MANIFESTS,
    abrirManifest,
    valor => { manifestSessao = valor; }
  );
}

function abrirManifest(id) {
  abrirCenaLista(id, T.manifestPorId, cena => { manifestSessao = cena; }, pintarManifest, telaManifests);
}

export function pintarManifest() {
  pintarCenaLista(manifestSessao, {
    rota: 'manifest',
    aoLista: telaManifests,
    repintar: pintarManifest,
    avaliar: T.avaliarManifest,
    registrar: registrarManifest,
    tituloFim: 'Manifest no alvo!'
  });
}

export function telaHedges() {
  listarCena(
    'hedge',
    '🐇 O hedge',
    subCena('cobre e segue'),
    T.HEDGES,
    abrirHedge,
    valor => { hedgeSessao = valor; }
  );
}

function abrirHedge(id) {
  abrirCenaLista(id, T.hedgePorId, cena => { hedgeSessao = cena; }, pintarHedge, telaHedges);
}

export function pintarHedge() {
  pintarCenaLista(hedgeSessao, {
    rota: 'hedge',
    aoLista: telaHedges,
    repintar: pintarHedge,
    avaliar: T.avaliarHedge,
    registrar: registrarHedge,
    tituloFim: 'Hedge no alvo!'
  });
}

export function telaDebounces() {
  listarCena(
    'debounce',
    '⏲️ O debounce',
    subCena('espera e segue'),
    T.DEBOUNCES,
    abrirDebounce,
    valor => { debounceSessao = valor; }
  );
}

function abrirDebounce(id) {
  abrirCenaLista(id, T.debouncePorId, cena => { debounceSessao = cena; }, pintarDebounce, telaDebounces);
}

export function pintarDebounce() {
  pintarCenaLista(debounceSessao, {
    rota: 'debounce',
    aoLista: telaDebounces,
    repintar: pintarDebounce,
    avaliar: T.avaliarDebounce,
    registrar: registrarDebounce,
    tituloFim: 'Debounce no alvo!'
  });
}

export function telaSstables() {
  listarCena(
    'sstable',
    '🧱 O sstable',
    subCena('ordena e segue'),
    T.SSTABLES,
    abrirSstable,
    valor => { sstableSessao = valor; }
  );
}

function abrirSstable(id) {
  abrirCenaLista(id, T.sstablePorId, cena => { sstableSessao = cena; }, pintarSstable, telaSstables);
}

export function pintarSstable() {
  pintarCenaLista(sstableSessao, {
    rota: 'sstable',
    aoLista: telaSstables,
    repintar: pintarSstable,
    avaliar: T.avaliarSstable,
    registrar: registrarSstable,
    tituloFim: 'Sstable no alvo!'
  });
}

export function telaLatches() {
  listarCena(
    'latch',
    '🔒 O latch',
    subCena('segura e segue'),
    T.LATCHES,
    abrirLatch,
    valor => { latchSessao = valor; }
  );
}

function abrirLatch(id) {
  abrirCenaLista(id, T.latchPorId, cena => { latchSessao = cena; }, pintarLatch, telaLatches);
}

export function pintarLatch() {
  pintarCenaLista(latchSessao, {
    rota: 'latch',
    aoLista: telaLatches,
    repintar: pintarLatch,
    avaliar: T.avaliarLatch,
    registrar: registrarLatch,
    tituloFim: 'Latch no alvo!'
  });
}

export function telaThrottles() {
  listarCena(
    'throttle',
    '🚥 O throttle',
    subCena('limita e segue'),
    T.THROTTLES,
    abrirThrottle,
    valor => { throttleSessao = valor; }
  );
}

function abrirThrottle(id) {
  abrirCenaLista(id, T.throttlePorId, cena => { throttleSessao = cena; }, pintarThrottle, telaThrottles);
}

export function pintarThrottle() {
  pintarCenaLista(throttleSessao, {
    rota: 'throttle',
    aoLista: telaThrottles,
    repintar: pintarThrottle,
    avaliar: T.avaliarThrottle,
    registrar: registrarThrottle,
    tituloFim: 'Throttle no alvo!'
  });
}

export function telaIterators() {
  listarCena(
    'iterator',
    '🐾 O iterator',
    subCena('anda e segue'),
    T.ITERATORS,
    abrirIterator,
    valor => { iteratorSessao = valor; }
  );
}

function abrirIterator(id) {
  abrirCenaLista(id, T.iteratorPorId, cena => { iteratorSessao = cena; }, pintarIterator, telaIterators);
}

export function pintarIterator() {
  pintarCenaLista(iteratorSessao, {
    rota: 'iterator',
    aoLista: telaIterators,
    repintar: pintarIterator,
    avaliar: T.avaliarIterator,
    registrar: registrarIterator,
    tituloFim: 'Iterator no alvo!'
  });
}

export function telaPagers() {
  listarCena(
    'pager',
    '📑 O pager',
    subCena('carrega e segue'),
    T.PAGERS,
    abrirPager,
    valor => { pagerSessao = valor; }
  );
}

function abrirPager(id) {
  abrirCenaLista(id, T.pagerPorId, cena => { pagerSessao = cena; }, pintarPager, telaPagers);
}

export function pintarPager() {
  pintarCenaLista(pagerSessao, {
    rota: 'pager',
    aoLista: telaPagers,
    repintar: pintarPager,
    avaliar: T.avaliarPager,
    registrar: registrarPager,
    tituloFim: 'Pager no alvo!'
  });
}

export function telaEvicts() {
  listarCena(
    'evict',
    '💨 O evict',
    subCena('solta e segue'),
    T.EVICTS,
    abrirEvict,
    valor => { evictSessao = valor; }
  );
}

function abrirEvict(id) {
  abrirCenaLista(id, T.evictPorId, cena => { evictSessao = cena; }, pintarEvict, telaEvicts);
}

export function pintarEvict() {
  pintarCenaLista(evictSessao, {
    rota: 'evict',
    aoLista: telaEvicts,
    repintar: pintarEvict,
    avaliar: T.avaliarEvict,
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
