import test, { describe } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { modulosDoApp, lerModulo, separar, setterDe, remontar, posicao, fatia } from './fonte-app.js';

const sw = readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
const nomes = modulosDoApp();
const textos = new Map(nomes.map(nome => [nome, lerModulo(nome)]));

function importados(texto) {
  return [...texto.matchAll(/^import \{([^}]*)\} from '\.\/([^']+)';/gm)].map(([, lista, de]) => ({
    de,
    nomes: lista.split(',').map(p => p.trim()).filter(Boolean).map(p => {
      const [original, local] = p.split(' as ');
      return { original, local: local ?? original };
    })
  }));
}

function exporta(arquivo, nome) {
  const texto = lerModulo(arquivo);
  return new RegExp(`^export (?:async )?(?:function|let|const|class) ${nome}\\b`, 'm').test(texto) ||
    [...texto.matchAll(/^export \{([^}]*)\}/gm)].some(([, l]) => l.split(',').some(p => p.trim().split(' as ').pop() === nome));
}

// Nome importado só pode ser lido. Escrever nele só dá erro na hora do clique.
function escritasEmImportado(texto) {
  const corpo = texto.replace(/^import .*$/gm, '');
  return importados(texto).flatMap(i => i.nomes).map(n => n.local).filter(nome =>
    new RegExp(`(?<![\\w.$'"-])(?<!(?:const|let|var) )${nome}(?:\\s*(?:[-+*/%|&?]{0,2}=)(?![=>])|\\+\\+|--)|(?:\\+\\+|--)${nome}\\b`).test(corpo));
}

describe('módulos do app', () => {
  test('nenhum módulo novo passa de 800 linhas', () => {
    for (const [nome, texto] of textos) {
      if (nome === 'app.js') continue;
      const linhas = texto.trimEnd().split('\n').length;
      assert.ok(linhas <= 800, `${nome} tem ${linhas} linhas`);
    }
  });

  test('o app.js só tem a abertura e a navegação', () => {
    const chaves = separar(textos.get('app.js'), 'app.js').map(p => p.chave);
    assert.deepEqual(chaves, ['@pointerdown', 'iniciar', '@iniciar']);
  });

  test('todo nome importado existe no módulo de origem', () => {
    for (const [nome, texto] of textos) {
      for (const { de, nomes: lista } of importados(texto)) {
        for (const { original } of lista) {
          assert.ok(exporta(de, original), `${nome} importa ${original}, que ${de} não exporta`);
        }
      }
    }
  });

  test('nenhum módulo escreve em nome importado', () => {
    for (const [nome, texto] of textos) assert.deepEqual(escritasEmImportado(texto), [], nome);
    const de = "import { telaAtiva } from './nucleo.js';\n";
    assert.deepEqual(escritasEmImportado(de + "telaAtiva = 'x';"), ['telaAtiva']);
    assert.deepEqual(escritasEmImportado(de + 'telaAtiva++;'), ['telaAtiva']);
    assert.deepEqual(escritasEmImportado(de + "if (telaAtiva === 'x') f(telaAtiva);"), []);
  });

  test('nenhum nome vem de dois lugares no mesmo módulo', () => {
    for (const [nome, texto] of textos) {
      const locais = importados(texto).flatMap(i => i.nomes).map(n => n.local);
      const todos = [...locais, ...separar(texto, nome).map(p => p.chave)];
      assert.deepEqual(todos.filter((n, i) => todos.indexOf(n) !== i), [], nome);
    }
  });

  test('todo módulo do app abre offline e é visto pelos testes do código', () => {
    const essenciais = fatia(sw, 'const ESSENCIAIS', 'const TREINOS');
    for (const nome of nomes) assert.ok(essenciais.includes(`'./js/${nome}'`), nome);
    for (const nome of readdirSync(new URL('../js/', import.meta.url)).filter(n => n.endsWith('.js'))) {
      if (nomes.includes(nome)) continue;
      const deTela = importados(lerModulo(nome)).filter(i => nomes.includes(i.de)).map(i => i.de);
      assert.deepEqual(deTela, [], `${nome} usa módulo de tela, mas o nome dele não entra em fonte-app.js`);
    }
  });
});

describe('auxiliar que remonta o código do app', () => {
  const um = { nome: 'a.js', texto: "import { x } from './b.js';\n\nexport let n = 0;\n\nexport function definirN(valor) {\n  n = valor;\n}\n\nfunction um() {\n  return n;\n}\n" };
  const dois = { nome: 'b.js', texto: '// nota\nexport function dois() {\n  return 2;\n}\n' };

  test('junta na ordem pedida, sem export, import nem setter', () => {
    assert.equal(remontar([um, dois], ['n', 'dois', 'um']),
      'let n = 0;\n\n// nota\nfunction dois() {\n  return 2;\n}\n\nfunction um() {\n  return n;\n}\n');
    assert.equal(setterDe(separar(um.texto, 'a.js')[1]), 'n');
  });

  test('acusa declaração que falta, sobra, se repete ou sai da ordem', () => {
    assert.throws(() => remontar([um], ['n', 'um', 'dois']), /sumiu do app: dois/);
    assert.throws(() => remontar([um, dois], ['n', 'um']), /dois não está em/);
    assert.throws(() => remontar([um, dois, { ...dois, nome: 'c.js' }], ['n', 'um', 'dois']), /dois lugares/);
    assert.throws(() => remontar([um, dois], ['um', 'n', 'dois']), /fora da ordem/);
    assert.throws(() => separar('alerta();\n', 'd.js'), /topo desconhecida/);
  });

  test('acusa setter que grava na variável errada e código que sumiria do texto', () => {
    const trocado = um.texto.replace('n = valor', 'm = valor').replace('let n = 0;', 'let n = 0;\n\nlet m = 0;');
    assert.throws(() => remontar([{ nome: 'a.js', texto: trocado }], ['n', 'm', 'um']), /definirN não está em/);
    assert.throws(() => separar("import { x } from './b.js'; alerta();\n", 'e.js'), /mais que o import/);
    assert.throws(() => separar("let a = 1;\nimport './b.js';\n", 'f.js'), /import depois/);
    assert.throws(() => separar('let a = 1;\n// fim\n', 'g.js'), /comentário solto/);
  });

  test('marca ausente é erro, não trecho vazio', () => {
    assert.throws(() => posicao('abc', 'z'), /marca ausente/);
    assert.throws(() => fatia('abc', 'a', 'z'), /marca ausente/);
    assert.throws(() => fatia('abc', 'c', 'a'), /vem antes/);
    assert.equal(fatia('abc', 'a', 'c'), 'ab');
  });
});
