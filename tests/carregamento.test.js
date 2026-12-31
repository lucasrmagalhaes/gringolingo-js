import test, { describe } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import './ambiente.js';
import { lerModulo } from './fonte-app.js';
import { comDependencias, listas, montarIndex, montarSw } from '../atualizar-sw.js';

const { TREINOS } = await import('../js/hub.js');
const { temParte, precisaDoCatalogo } = await import('../js/partes.js');
const raiz = new URL('../', import.meta.url);
const ler = nome => readFileSync(new URL(nome, raiz), 'utf8');

describe('carregamento por partes', () => {
  test('o sw.js e o index.html combinam com os arquivos', () => {
    const aviso = 'Arquivo do app mudou. Rode: node atualizar-sw.js';
    assert.equal(ler('sw.js') === montarSw(ler('sw.js')), true, aviso);
    assert.equal(ler('index.html') === montarIndex(ler('index.html')), true, aviso);
  });

  test('a abertura não traz telas de fala nem treinos', () => {
    const { essenciais } = listas();
    for (const nome of essenciais) assert.doesNotMatch(nome, /js\/(cenas-|treinos-|hub-|motor-|mapa-|telas-(conversa|frases|ouvir|painel))/);
    const bytes = essenciais.filter(n => n.endsWith('.js')).reduce((s, n) => s + statSync(new URL(n, raiz)).size, 0);
    assert.ok(bytes < 800000, `a abertura tem ${bytes} bytes de JavaScript`);
  });

  test('as lições e as revisões estão na abertura', () => {
    const { essenciais } = listas();
    for (const nome of ['telas-licao', 'telas-resultado', 'telas-revisao', 'exercises', 'data']) {
      assert.ok(essenciais.includes(`js/${nome}.js`), nome);
    }
  });

  test('todo treino do hub tem uma tela, numa parte ou no próprio hub', () => {
    const mapa = lerModulo('mapa-treinos.js');
    for (const { id } of TREINOS) {
      assert.equal(temParte(id) || new RegExp(`^    ${id}: tela`, 'm').test(mapa), true, id);
    }
  });

  test('cada parte lista exatamente os treinos que o módulo dela abre', () => {
    for (const [, arquivo, , nomes] of ler('js/partes.js').matchAll(/importar\('\.\/([^']+)'\)(.*?), '([a-zA-Z ]+)'\]/g)) {
      const listasDaParte = [...lerModulo(arquivo).matchAll(/^export function (?:telas|rotas)De\w+\(\) \{\n[^]*?\n\}/gm)].join('\n');
      const dentro = [...listasDaParte.matchAll(/^    (\w+): /gm)].map(m => m[1]);
      assert.deepEqual([...new Set(dentro)].sort(), nomes.split(' ').sort(), arquivo);
    }
  });

  test('só os treinos que misturam tudo baixam o catálogo inteiro', () => {
    const { treinos } = listas();
    const catalogo = comDependencias('js/modulos-treino.js');
    assert.ok(catalogo.size > 80);
    for (const arquivo of treinos.filter(n => /js\/(cenas|telas|treinos|hub|mapa)-/.test(n))) {
      assert.equal(comDependencias(arquivo).has('js/turno.js'), false, arquivo);
    }
    assert.equal(precisaDoCatalogo('mistura') && precisaDoCatalogo('foco'), true);
    assert.equal(precisaDoCatalogo('viagem'), false);
  });
});
