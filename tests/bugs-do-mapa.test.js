import test, { describe } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import './ambiente.js';

const { montarExercicio } = await import('../js/exercises.js');
const { salvarPapo, lerPapo, apagarPapo, conversaDoPapo } = await import('../js/conversa.js');
const { resetarEstado } = await import('../js/game.js');
const { criarMemoria, garantirArmazenamento } = await import('../js/armazem.js');

const app = readFileSync(new URL('../js/app.js', import.meta.url), 'utf8');

function funcao(nome) {
  const inicio = app.search(new RegExp(`^(async )?function ${nome}\\(`, 'm'));
  assert.ok(inicio >= 0, `${nome} sumiu do app.js`);
  return app.slice(inicio, app.indexOf('\n}\n', inicio));
}

function buscar(el, classe) {
  if (el.classList?.contains(classe)) return el;
  for (const filho of el.children) {
    const achado = buscar(filho, classe);
    if (achado) return achado;
  }
  return null;
}

function teclarEnter(tipo, { repeat = false, corrigirAntes = false } = {}) {
  let enters = 0;
  let evitado = false;
  const visao = montarExercicio({ tipo, item: { en: 'hello', pt: 'olá' } }, {
    aoMudar() {}, aoAuto() {}, aoPular() {}, aoEnter() { enters++; }
  });
  const campo = buscar(visao.el, 'entrada');
  campo.value = 'hello';
  if (corrigirAntes) visao.corrigir();
  campo.ouvintes.keydown.forEach(fn => fn({ key: 'Enter', repeat, preventDefault() { evitado = true; } }));
  return { enters, evitado };
}

describe('Enter corrige sem pular o retorno', () => {
  for (const tipo of ['digitar', 'falar']) {
    test(`${tipo}: o Enter é consumido e corrige uma vez`, () => {
      assert.deepEqual(teclarEnter(tipo), { enters: 1, evitado: true });
    });

    test(`${tipo}: segurar o Enter não corrige de novo`, () => {
      assert.equal(teclarEnter(tipo, { repeat: true }).enters, 0);
    });
  }

  test('falar: depois da correção, o Enter fica livre para o CONTINUAR', () => {
    assert.deepEqual(teclarEnter('falar', { corrigirAntes: true }), { enters: 0, evitado: false });
  });

  test('os atalhos da lição ignoram um Enter já consumido', () => {
    assert.match(funcao('ligarAtalhos'), /if \(e\.defaultPrevented \|\|/);
  });
});

describe('Parceiro: LIMPAR vale mesmo com um pedido no ar', () => {
  test('apagar o papo muda a conversa', () => {
    const antes = conversaDoPapo();
    salvarPapo([{ papel: 'voce', texto: 'hi' }]);
    assert.equal(conversaDoPapo(), antes);
    apagarPapo();
    assert.notEqual(conversaDoPapo(), antes);
    assert.deepEqual(lerPapo(), []);
  });

  test('apagar os dados da conta também', () => {
    const antes = conversaDoPapo();
    resetarEstado();
    assert.notEqual(conversaDoPapo(), antes);
  });

  test('a resposta antiga é descartada antes de ser salva', () => {
    const corpo = funcao('telaParceiro');
    const confere = corpo.indexOf('if (conversa !== conversaDoPapo()) return;');
    assert.ok(confere > corpo.indexOf('await pedirParceiro('));
    assert.ok(confere < corpo.indexOf("papel: 'louro'"));
  });
});

describe('armazenamento bloqueado', () => {
  test('troca o localStorage que lança erro por um em memória', () => {
    const janela = {};
    Object.defineProperty(janela, 'localStorage', { configurable: true, get() { throw new Error('SecurityError'); } });
    assert.equal(garantirArmazenamento(janela), false);
    janela.localStorage.setItem('a', 1);
    assert.equal(janela.localStorage.getItem('a'), '1');
  });

  test('não mexe no localStorage que funciona', () => {
    const original = criarMemoria();
    const janela = { localStorage: original };
    assert.equal(garantirArmazenamento(janela), true);
    assert.equal(janela.localStorage, original);
  });

  test('a cópia em memória se comporta como o original', () => {
    const m = criarMemoria();
    assert.equal(m.getItem('x'), null);
    m.setItem('x', 'y');
    assert.equal(m.length, 1);
    assert.equal(m.key(0), 'x');
    m.removeItem('x');
    assert.equal(m.length, 0);
  });

  test('é o primeiro import do app', () => {
    assert.ok(app.startsWith("import './armazem.js';"));
  });
});

describe('resultado, desafio e lembrete', () => {
  test('TENTAR DE NOVO repete o chefão e a história pelo caminho certo', () => {
    const corpo = funcao('repetirSessao');
    assert.match(corpo, /s\.chefao\) iniciarChefao\(s\.unidade\)/);
    assert.match(corpo, /s\.historia\) iniciarHistoria\(s\.unidade, s\.historia\)/);
    assert.match(funcao('telaResultado'), /repetirSessao\(s\)/);
  });

  test('o link de desafio reconhece a história', () => {
    assert.match(funcao('decodificarDesafio'), /'historia:' \+ unidade\?\.id/);
    assert.match(funcao('bannerDesafio'), /repetirSessao\(alvo\)/);
  });

  test('toda tela de resultado se registra para a volta', () => {
    for (const nome of ['telaResultado', 'telaChefaoPerdido', 'telaFimRelampago', 'pintarFim']) {
      assert.match(funcao(nome), new RegExp(`mostrarResultado = \\(\\) => ${nome}\\(`));
    }
  });

  test('redesenhar o relâmpago não registra a partida de novo', () => {
    assert.doesNotMatch(funcao('telaFimRelampago'), /registrarRelampago/);
  });

  test('desligar o lembrete cancela o aviso marcado', () => {
    assert.match(funcao('cartaoLembrete'), /estado\.lembrete = null;\s+salvar\(\);\s+agendarLembrete\(\);/);
    assert.match(funcao('agendarLembrete'), /setTimeout\(\(\) => \{\s+if \(!estado\.lembrete\) return;/);
  });
});
