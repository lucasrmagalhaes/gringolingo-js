// O texto do app para os testes que leem o código. O app mora em vários módulos,
// e aqui as declarações voltam a formar um texto só, na ordem de ordem-app.json.
// Declaração que falta, sobra, se repete ou sai da ordem dentro do módulo é erro.

import { readFileSync, readdirSync } from 'node:fs';

const PASTA = new URL('../js/', import.meta.url);
const NOME_DE_MODULO = /^(app|nucleo|fala-comum|motor-cenas|mapa-treinos|(telas|treinos|cenas|hub)-[a-z-]+)\.js$/;
const DECLARACAO = /^(?:export )?(?:async )?(?:function|let|const) (\w+)/;
const IMPORT = /^import (?:[^;]* from )?'[^';]+';$/;
const SETTER = /^export function definir(\w+)\(valor\) \{\n {2}(?:return )?(\w+) = valor;\n\}$/;
const SOLTAS = new Map([
  ["document.addEventListener('pointerdown'", '@pointerdown'],
  ['iniciar();', '@iniciar']
]);

export function modulosDoApp() {
  return readdirSync(PASTA).filter(nome => NOME_DE_MODULO.test(nome)).sort();
}

export function lerModulo(nome) {
  return readFileSync(new URL(nome, PASTA), 'utf8');
}

// Cada pedaço começa numa linha sem recuo e leva os comentários que vêm antes.
export function separar(texto, nome) {
  const pedacos = [];
  let atual = null;
  let comentario = [];
  for (const linha of texto.split('\n')) {
    if (/^import /.test(linha)) {
      if (!IMPORT.test(linha)) throw new Error(`${nome}: a linha do import tem mais que o import: ${linha}`);
      if (pedacos.length) throw new Error(`${nome}: import depois de declaração: ${linha}`);
      comentario = [];
      continue;
    }
    if (/^\/\//.test(linha)) {
      atual = null;
      comentario.push(linha);
      continue;
    }
    const continua = linha === '' || /^[\s})\]]/.test(linha);
    if (continua) {
      if (atual) atual.linhas.push(linha);
      else if (linha !== '') throw new Error(`${nome}: linha fora de declaração: ${linha}`);
      continue;
    }
    const solta = [...SOLTAS].find(([inicio]) => linha.startsWith(inicio));
    const chave = linha.match(DECLARACAO)?.[1] ?? solta?.[1];
    if (!chave) throw new Error(`${nome}: instrução de topo desconhecida: ${linha}`);
    atual = { chave, linhas: [...comentario, linha] };
    comentario = [];
    pedacos.push(atual);
  }
  if (comentario.length) throw new Error(`${nome}: comentário solto no fim do arquivo`);
  return pedacos.map(p => ({ chave: p.chave, texto: p.linhas.join('\n').trimEnd() }));
}

// definirNome só conta como setter se gravar em nome. Gravando em outra variável, é defeito.
export function setterDe(pedaco) {
  const [, nome, alvo] = pedaco.texto.match(SETTER) ?? [];
  return alvo && nome === alvo[0].toUpperCase() + alvo.slice(1) ? alvo : null;
}

export function remontar(modulos, ordem) {
  const posicoes = new Map(ordem.map((chave, i) => [chave, i]));
  if (posicoes.size !== ordem.length) throw new Error('ordem-app.json tem nome repetido');
  const achados = new Map();
  for (const { nome, texto } of modulos) {
    const pedacos = separar(texto, nome);
    const daqui = new Set(pedacos.map(p => p.chave));
    let ultima = -1;
    for (const pedaco of pedacos) {
      const alvo = setterDe(pedaco);
      if (alvo && daqui.has(alvo) && !posicoes.has(pedaco.chave)) continue;
      const posicao = posicoes.get(pedaco.chave);
      if (posicao === undefined) throw new Error(`${nome}: ${pedaco.chave} não está em ordem-app.json`);
      if (achados.has(pedaco.chave)) throw new Error(`${nome}: ${pedaco.chave} está em dois lugares`);
      if (posicao < ultima) throw new Error(`${nome}: ${pedaco.chave} está fora da ordem de ordem-app.json`);
      ultima = posicao;
      achados.set(pedaco.chave, pedaco.texto.replace(/^export /m, ''));
    }
  }
  const faltam = ordem.filter(chave => !achados.has(chave));
  if (faltam.length) throw new Error(`sumiu do app: ${faltam.join(', ')}`);
  return ordem.map(chave => achados.get(chave)).join('\n\n') + '\n';
}

let guardado = null;

export function fonteDoApp() {
  if (guardado === null) {
    const ordem = JSON.parse(readFileSync(new URL('./ordem-app.json', import.meta.url), 'utf8'));
    guardado = remontar(modulosDoApp().map(nome => ({ nome, texto: lerModulo(nome) })), ordem);
  }
  return guardado;
}

// indexOf que não aceita ausência: -1 deixaria a asserção seguinte passar sem testar nada.
export function posicao(texto, marca, desde = 0) {
  const i = texto.indexOf(marca, desde);
  if (i < 0) throw new Error(`marca ausente no código do app: ${marca}`);
  return i;
}

export function fatia(texto, inicio, fim) {
  const de = posicao(texto, inicio);
  const ate = posicao(texto, fim);
  if (ate <= de) throw new Error(`${fim} vem antes de ${inicio}`);
  return texto.slice(de, ate);
}
