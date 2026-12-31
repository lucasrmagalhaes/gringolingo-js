import test, { describe } from 'node:test';
import assert from 'node:assert/strict';
import './ambiente.js';
import { fonteDoApp, fatia } from './fonte-app.js';

const { TREINOS, TRILHAS, treinosDaTrilha, faladasDaTrilha } = await import('../js/hub.js');
const { catalogoFaladas } = await import('../js/turno.js');
const { poolSurpresa } = await import('../js/facil.js');
const app = fonteDoApp();
const dia = treinosDaTrilha(TREINOS, 'dia');
const tecnica = treinosDaTrilha(TREINOS, 'tecnica');

describe('trilha técnica separada do dia a dia', () => {
  test('cada treino está em uma trilha só, e nenhum sumiu', () => {
    assert.deepEqual(TRILHAS.map(t => t.id), ['dia', 'tecnica']);
    assert.equal(dia.length + tecnica.length, TREINOS.length);
    assert.deepEqual([...dia, ...tecnica].map(t => t.id).sort(), TREINOS.map(t => t.id).sort());
  });

  test('servidor e banco ficam na técnica; conversa, viagem e entrevista, no dia a dia', () => {
    for (const id of ['flush', 'merkle', 'incident', 'manual', 'rebase', 'tecnico', 'termo', 'foco']) {
      assert.ok(tecnica.some(t => t.id === id), id);
    }
    for (const id of ['nivel', 'viagem', 'gripe', 'salario', 'social', 'enfase', 'desafio', 'retro', 'deslize']) {
      assert.ok(dia.some(t => t.id === id), id);
    }
    assert.equal(TREINOS.filter(t => t.categoria === 'cotidiano').every(t => t.trilha === 'dia'), true);
  });

  test('a categoria não muda, para a conta de cada grupo continuar igual', () => {
    assert.equal(TREINOS.find(t => t.id === 'flush').categoria, 'trabalho');
    assert.equal(TREINOS.find(t => t.id === 'banco').categoria, 'entrevista');
  });

  test('os três minutos não misturam as trilhas nem perdem frase', () => {
    const todas = catalogoFaladas();
    const comuns = faladasDaTrilha(todas, 'dia');
    const tecnicas = faladasDaTrilha(todas, 'tecnica');
    assert.equal(comuns.length + tecnicas.length, todas.length);
    assert.ok(comuns.length > 100);
    for (const origem of ['Flush', 'Bug', 'Review', 'Trabalho', 'Conta', 'Carta morta', 'Órfão']) {
      assert.equal(comuns.some(f => f.origem === origem), false, origem);
    }
    for (const origem of ['Viagem', 'Frase', 'História', 'Chimarrão']) {
      assert.equal(tecnicas.some(f => f.origem === origem), false, origem);
    }
  });

  test('a surpresa do dia vem do dia a dia', () => {
    assert.equal(poolSurpresa(TREINOS).some(t => t.trilha === 'tecnica'), false);
  });

  test('a busca e os favoritos olham as duas trilhas', () => {
    assert.match(fatia(app, 'function treinosVisiveis', 'function cartaoDoTreino'), /filtroHub\.busca \|\| filtroHub\.estrela \? TREINOS : treinosAbertos\(\)/);
    assert.match(fatia(app, 'function unidadesHub', 'function unidadeAtual'), /treinosAbertos\(\)/);
  });
});
