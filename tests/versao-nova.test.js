import test, { describe, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { lerModulo } from './fonte-app.js';

const codigo = readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
const RAIZ = 'http://app.teste/';
const url = p => new URL(p.url ?? p, RAIZ).href;

let noAr, guardados, janelas, avisos, sw;

function cacheFalso() {
  const itens = new Map();
  return {
    itens,
    match: async p => itens.get(url(p))?.clone(),
    put: async (p, r) => { itens.set(url(p), r); },
    keys: async () => [...itens.keys()].map(u => ({ url: u })),
    delete: async p => itens.delete(url(p))
  };
}

function ligar() {
  const ouvintes = {};
  const caches = {
    open: async n => guardados.get(n) ?? guardados.set(n, cacheFalso()).get(n),
    has: async n => guardados.has(n),
    delete: async n => guardados.delete(n),
    keys: async () => [...guardados.keys()]
  };
  const self = {
    location: RAIZ + 'sw.js',
    addEventListener: (n, f) => { ouvintes[n] = f; },
    skipWaiting() {},
    clients: { matchAll: async () => janelas, claim: async () => {} }
  };
  const fetch = async p => {
    const u = url(p);
    if (noAr === null) throw new Error('sem rede');
    return u in noAr ? new Response(noAr[u]) : new Response('', { status: 404 });
  };
  const contexto = vm.createContext({ self, caches, fetch, URL, Response, Uint8Array, Map, Set, console, Request: class { constructor(u) { this.url = url(u); } } });
  vm.runInContext(codigo + '\n;globalThis.CACHE = CACHE;', contexto);
  const cache = () => guardados.get(contexto.CACHE);
  return {
    cache,
    guardar: async (u, t) => (await caches.open(contexto.CACHE)).put(u, new Response(t)),
    dizer: dado => new Promise(ok => {
      let resposta;
      let fim = Promise.resolve();
      ouvintes.message({ data: dado, ports: [{ postMessage: m => { resposta = m; } }], waitUntil: p => { fim = p; } });
      fim.then(() => ok(resposta));
    }),
    abrir: async () => {
      let r;
      ouvintes.fetch({ request: { method: 'GET', url: RAIZ, mode: 'navigate' }, resultingClientId: 'nova', respondWith: p => { r = p; }, waitUntil() {} });
      return (await r).text();
    },
    texto: async u => (await cache().match(u))?.text()
  };
}

beforeEach(async () => {
  guardados = new Map();
  avisos = [];
  janelas = [{ id: 'aberta', postMessage: m => avisos.push(m) }];
  noAr = { [RAIZ + 'index.html']: 'pagina 1', [RAIZ + 'js/a.js']: 'velho', [RAIZ + 'js/b.js']: 'igual' };
  sw = ligar();
  await sw.guardar('./index.html', 'pagina 1');
  await sw.guardar('./js/a.js', 'velho');
  await sw.guardar('./js/b.js', 'igual');
});

describe('versão nova publicada sem a marca', () => {
  test('nada mudou, nada a trocar', async () => {
    assert.equal((await sw.dizer('procurar-troca')).troca, false);
  });

  test('percebe a mudança, mas só troca quando a pessoa aceita', async () => {
    noAr[RAIZ + 'js/a.js'] = "import { c } from './c.js';\n";
    noAr[RAIZ + 'js/c.js'] = 'criado agora';
    assert.equal((await sw.dizer('procurar-troca')).troca, true);
    assert.equal(await sw.texto('./js/a.js'), 'velho');
    assert.equal(await sw.abrir(), 'pagina 1');
    assert.equal(await sw.texto('./js/a.js'), 'velho', 'outra janela aberta segura a troca');
    await sw.dizer('trocar');
    assert.match(await sw.texto('./js/a.js'), /c\.js/);
    assert.equal(await sw.texto('./js/c.js'), 'criado agora');
    assert.deepEqual(avisos, ['trocada']);
    assert.equal((await sw.dizer('ha-troca')).troca, false);
    assert.equal([...guardados.keys()].length, 1);
  });

  test('sem janela aberta, a próxima abertura já é a nova, mesmo sem internet', async () => {
    noAr[RAIZ + 'index.html'] = 'pagina 2';
    await sw.dizer('procurar-troca');
    noAr = null;
    janelas = [{ id: 'nova' }];
    assert.equal(await sw.abrir(), 'pagina 2');
  });

  test('rede que cai, arquivo que some ou import que falta não estragam o que está guardado', async () => {
    noAr[RAIZ + 'js/a.js'] = "import './nao-existe.js';\n";
    assert.deepEqual({ ...(await sw.dizer('procurar-troca')) }, { troca: false, falhou: true });
    delete noAr[RAIZ + 'js/a.js'];
    assert.equal((await sw.dizer('procurar-troca')).troca, false);
    noAr = null;
    assert.equal((await sw.dizer('procurar-troca')).falhou, true);
    assert.equal(await sw.texto('./js/a.js'), 'velho');
  });
});

test('a recarga e o aviso passam pela regra que espera o exercício acabar', () => {
  const tela = lerModulo('telas-sistema.js');
  const calmas = tela.match(/TELAS_SEM_EXERCICIO = new Set\(\[([^\]]*)\]/)[1];
  assert.doesNotMatch(calmas, /'(licao|dica|resultado|pratica|dialogo|fala|login)'/);
  assert.match(tela, /if \(tinhaControlador\) recarregarSemInterromper\(\)/);
  assert.match(tela, /=== 'trocada'\) recarregarSemInterromper\(\)/);
});
