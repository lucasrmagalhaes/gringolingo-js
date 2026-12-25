import test, { describe } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import './ambiente.js';
import { fonteDoApp } from './fonte-app.js';

const { abertoNoAppAndroid } = await import('../js/android.js');
const ler = arquivo => readFileSync(new URL('../' + arquivo, import.meta.url), 'utf8');

const REFERRER = 'android-app://com.lucasrmagalhaes.gringolingo/';
const ANDROID = 'Mozilla/5.0 (Linux; Android 15) Chrome/143 Mobile';

function janela({ referrer = '', host = 'gringolingo.vercel.app', ua = ANDROID, cheia = false, sessao = new Map() } = {}) {
  return {
    document: { referrer },
    location: { hostname: host },
    navigator: { userAgent: ua },
    matchMedia: () => ({ matches: cheia }),
    sessionStorage: { getItem: k => sessao.get(k) ?? null, setItem: (k, v) => sessao.set(k, v) }
  };
}

describe('reconhecer o app da Play Store', () => {
  test('pelo referrer, e continua valendo depois de navegar', () => {
    const sessao = new Map();
    assert.equal(abertoNoAppAndroid(janela({ referrer: REFERRER, sessao })), true);
    assert.equal(abertoNoAppAndroid(janela({ sessao })), true);
  });

  test('sem referrer, pela tela cheia no Android e no endereço do app', () => {
    assert.equal(abertoNoAppAndroid(janela({ cheia: true })), true);
    assert.equal(abertoNoAppAndroid(janela({ cheia: true, host: 'lucasrmagalhaes.github.io' })), false);
    assert.equal(abertoNoAppAndroid(janela({ cheia: true, ua: 'Windows NT 10.0' })), false);
  });

  test('o site no navegador e outros apps não contam', () => {
    assert.equal(abertoNoAppAndroid(janela()), false);
    assert.equal(abertoNoAppAndroid(janela({ referrer: 'android-app://com.google.android.gm/' })), false);
  });

  test('sessionStorage bloqueado não derruba o app', () => {
    const j = janela({ referrer: REFERRER });
    Object.defineProperty(j, 'sessionStorage', { get() { throw new Error('bloqueado'); } });
    assert.equal(abertoNoAppAndroid(j), true);
  });
});

describe('páginas públicas da Play Store', () => {
  test('política e exclusão existem, citam o app e apontam uma para a outra', () => {
    const politica = ler('privacidade.html');
    const exclusao = ler('excluir-conta.html');
    assert.match(politica, /<h1>Política de privacidade do GringoLingo<\/h1>/);
    assert.match(exclusao, /<h1>Excluir a conta do GringoLingo<\/h1>/);
    assert.ok(politica.includes('href="excluir-conta.html"'));
    assert.ok(exclusao.includes('href="privacidade.html"'));
    for (const pagina of [politica, exclusao]) assert.match(pagina, /href="mailto:[^"@]+@[^"]+"/);
    const app = fonteDoApp();
    assert.ok(app.includes("href: 'privacidade.html'") && app.includes("href: 'excluir-conta.html'"));
  });
});
