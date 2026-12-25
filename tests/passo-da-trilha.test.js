import test, { describe } from 'node:test';
import assert from 'node:assert/strict';
import './ambiente.js';
import { fonteDoApp, fatia } from './fonte-app.js';

const { CATEGORIAS, TREINOS, treinoRecomendado, estadoDoNo } = await import('../js/hub.js');
const { contaNaTrilha, treinoFeito, passoDaTrilha } = await import('../js/trilha.js');

// O mesmo corte de quatro em quatro que o hub faz.
const UNIDADES = [];
for (const c of CATEGORIAS) {
  const ts = TREINOS.filter(t => t.categoria === c.id);
  for (let i = 0; i < ts.length; i += 4) UNIDADES.push({ c, ts: ts.slice(i, i + 4), n: UNIDADES.length + 1 });
}
const unidadeDe = id => UNIDADES.find(u => u.ts.some(t => t.id === id));
const contar = ids => Object.fromEntries(TREINOS.filter(t => t.stat && ids.includes(t.id)).map(t => [t.stat, 1]));
const porFazer = (u, stats, nivel) => u.ts.filter(t => contaNaTrilha(t) && !treinoFeito(t, stats, nivel));
const passo = ({ stats = {}, nivel = null, ...resto } = {}) => passoDaTrilha(UNIDADES, {
  recomendado: treinoRecomendado(TREINOS, { nivel, stats })?.treino?.id, stats, nivel, ...resto
});
const [a, b, c, d] = UNIDADES[0].ts;

describe('passo atual da trilha', () => {
  test('sem nada feito, começa pelo recomendado', () => {
    assert.equal(passo().atual.id, 'nivel');
    assert.equal(passo({ nivel: 'B1' }).atual.id, treinoRecomendado(TREINOS, { nivel: 'B1', stats: {} }).treino.id);
  });

  test('treino aberto e não feito continua sendo o atual', () => {
    const p = passo({ aberto: c.id, stats: contar([a.id]) });
    assert.equal(p.unidade.n, 1);
    assert.equal(p.atual.id, c.id);
  });

  test('treino aberto e já feito passa a vez ao próximo da mesma unidade', () => {
    const p = passo({ aberto: a.id, stats: contar([a.id]) });
    assert.equal(p.unidade.n, 1);
    assert.equal(p.atual.id, b.id);
    assert.equal(passo({ aberto: d.id, stats: contar([a.id, d.id]) }).atual.id, b.id);
  });

  test('unidade fechada leva a outra unidade com treino por fazer', () => {
    const p = passo({ aberto: d.id, stats: contar([a.id, b.id, c.id, d.id]), nivel: 'B1' });
    assert.notEqual(p.unidade.n, 1);
    assert.ok(p.atual);
  });

  test('recomendado que já foi feito não segura a trilha', () => {
    const todosDaUnidade = unidadeDe('deslize').ts.map(t => t.id);
    const p = passo({ aberto: 'deslize', recomendado: 'deslize', stats: contar(todosDaUnidade), nivel: 'B1' });
    assert.notEqual(p.unidade.n, unidadeDe('deslize').n);
    assert.ok(p.atual);
  });

  test('o teste de nível fica feito quando há nível', () => {
    const nivel = TREINOS.find(t => t.id === 'nivel');
    assert.equal(treinoFeito(nivel, {}, null), false);
    assert.equal(treinoFeito(nivel, {}, 'A2'), true);
    assert.equal(estadoDoNo(nivel, 'nivel', {}, 'A2'), 'feito');
    assert.equal(estadoDoNo(nivel, 'nivel', {}, null), 'atual');
    const p = passo({ aberto: 'nivel', nivel: 'A2' });
    assert.equal(p.unidade.n, unidadeDe('nivel').n);
    assert.equal(p.atual.id, 'rapido');
  });

  test('resumo e semana não viram passo nem prendem a trilha', () => {
    for (const id of ['resumo', 'semana']) {
      const p = passo({ aberto: id, nivel: 'B1', stats: contar([a.id]) });
      assert.notEqual(p.atual.id, id);
      const doGrupo = unidadeDe(id);
      const escolhida = passo({ escolhida: doGrupo, aberto: id, nivel: 'B1' });
      assert.equal(escolhida.unidade, doGrupo);
      assert.equal(contaNaTrilha(escolhida.atual), true);
      const fim = passo({ escolhida: doGrupo, nivel: 'B1', stats: contar(doGrupo.ts.map(t => t.id)) });
      assert.equal(fim.atual, null);
    }
  });

  test('toda unidade escolhida mostra um passo, e só a completa fica sem', () => {
    for (const u of UNIDADES) {
      for (let feitos = 0; feitos <= u.ts.length; feitos++) {
        const stats = contar(u.ts.slice(0, feitos).map(t => t.id));
        for (const nivel of [null, 'B1']) {
          const p = passo({ escolhida: u, aberto: a.id, stats, nivel });
          const faltam = porFazer(u, stats, nivel);
          const atuais = u.ts.filter(t => estadoDoNo(t, p.atual?.id || '', stats, nivel) === 'atual');
          assert.equal(p.unidade, u);
          assert.equal(atuais.length, faltam.length ? 1 : 0, `unidade ${u.n}, ${feitos} feitos`);
        }
      }
    }
  });

  test('quem só aperta COMEÇAR passa por todos os treinos, sem parar e sem repetir', () => {
    const stats = {};
    let nivel = null;
    let aberto = '';
    const vistos = new Set();
    for (;;) {
      const { atual } = passo({ aberto, stats, nivel });
      if (!atual) break;
      assert.equal(vistos.has(atual.id), false, `repetiu ${atual.id}`);
      vistos.add(atual.id);
      aberto = atual.id;
      if (atual.id === 'nivel') nivel = 'B1';
      else stats[atual.stat] = 1;
    }
    assert.equal(vistos.size, TREINOS.filter(contaNaTrilha).length);
  });

  test('entrada vazia não quebra', () => {
    assert.deepEqual(passoDaTrilha(), { unidade: null, atual: null });
    assert.deepEqual(passoDaTrilha([]), { unidade: null, atual: null });
  });

  test('a tela usa a mesma regra no nó, no trilho e no banner', () => {
    const app = fonteDoApp();
    const lista = fatia(app, 'function pintarListaHub', 'function garantirTrilha');
    assert.match(lista, /passoAtual\(\)/);
    assert.match(lista, /treinoFeito\(t, estado\.stats, estado\.nivelFala\)/);
    const banner = fatia(app, 'function bannerUnidade', 'function blocoFluencia');
    assert.match(banner, /contaNaTrilha/);
    assert.match(banner, /treinoFeito\(t, estado\.stats, estado\.nivelFala\)/);
    const card = fatia(app, 'function cartaoDoTreino', 'function vazioDoHub');
    assert.match(card, /uniHub = -1/);
    assert.equal(app.includes('treinoDoAgora'), false);
  });
});
