import test, { describe } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import './ambiente.js';
import { lerModulo } from './fonte-app.js';
import { comDependencias, importsFixos as importsNoDisco, listas, montarIndex, montarSw } from '../atualizar-sw.js';

const { TREINOS } = await import('../js/hub.js');
const { temParte, precisaDoCatalogo } = await import('../js/partes.js');
const { importsFixos } = await import('../js/util.js');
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

describe('resgate de arquivo velho', () => {
  const resgate = ler('js/resgate.js');

  test('roda antes do app, já está guardado e não toca no progresso', () => {
    const html = ler('index.html');
    assert.ok(html.indexOf('src="js/resgate.js"') > 0);
    assert.ok(html.indexOf('src="js/resgate.js"') < html.indexOf('src="js/app.js"'));
    assert.ok(listas().essenciais.includes('js/resgate.js'));
    assert.equal(resgate.includes('localStorage.'), false);
  });

  test('tenta uma vez só, para não recarregar sem parar', () => {
    assert.match(resgate, /navigator\.onLine === false \|\| sessionStorage\.getItem\(CHAVE\)/);
    assert.match(resgate, /sessionStorage\.setItem\(CHAVE, '1'\)/);
  });
});

describe('tentar de novo quando um arquivo não chega', () => {
  test('a conferência enxerga os mesmos imports que a lista do sw.js', () => {
    const { essenciais, treinos } = listas();
    for (const nome of [...essenciais, ...treinos].filter(n => n.endsWith('.js'))) {
      assert.deepEqual(importsFixos(ler(nome)).map(n => 'js/' + n.slice(2)), importsNoDisco(nome), nome);
    }
    assert.ok(importsFixos(ler('js/cenas-lsm.js')).includes('./sstable.js'));
  });

  test('o que ficou de fora da conferência é só o que a abertura já trouxe', () => {
    const pre = [...ler('index.html').matchAll(/rel="modulepreload" href="([^"]+)"/g)].map(m => m[1]);
    const { essenciais } = listas();
    for (const nome of pre) assert.ok(essenciais.includes(nome), nome);
    assert.match(ler('js/util.js'), /await conferir\(endereco\.href, [^]*?return import\(endereco\);/);
  });

  test('o aviso do treino refaz o mesmo pedido, com ou sem internet', () => {
    const nucleo = lerModulo('nucleo.js');
    assert.match(nucleo, /avisarParteAusente\(erro, \(\) => abrirDepois\(buscar, args\)\)/);
    assert.equal(nucleo.match(/\{ tentar(?:, recarregar: true)? \}\);/g).length, 2);
    for (const rotulo of ['TENTAR DE NOVO', 'RECARREGAR', 'FECHAR']) assert.ok(nucleo.includes(`'${rotulo}'`), rotulo);
  });

  test('o dicionário avisa que o banco não veio e deixa tentar de novo', () => {
    assert.match(lerModulo('telas-dicionario.js'), /if \(!bancoCarregado\(\)\) aviso\.replaceChildren\(avisoSemBanco\(carregar\)\)/);
  });
});
