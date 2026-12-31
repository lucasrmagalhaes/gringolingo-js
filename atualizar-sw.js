// Refaz as listas e a marca de conteúdo do sw.js, e a lista de módulos do index.html. Rode depois de mudar qualquer arquivo do app:
//   node atualizar-sw.js
// A marca muda junto com o conteúdo, e é ela que faz o aparelho de quem já usa o app buscar a versão nova.

import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const RAIZ = new URL('./', import.meta.url);
const ler = nome => readFileSync(new URL(nome, RAIZ));

// O que abre a tela inicial, as lições, as revisões e o perfil.
const BASE = ['index.html', 'manifest.webmanifest', 'css/style.css', 'css/fontes/nunito-latin.woff2', 'js/resgate.js'];
const EXTRAS = ['js/dicionario-dados.js', 'css/pagina.css', 'icones/icone-192.png', 'icones/icone-512.png', 'icones/icone-maskable-512.png', 'icones/apple-touch-icon.png'];

export function importsFixos(nome) {
  const texto = ler(nome).toString();
  const pasta = nome.slice(0, nome.lastIndexOf('/') + 1);
  return [...texto.matchAll(/^(?:import|export)\s(?:[^;'"]*\sfrom\s+)?'\.\/([^']+)'/gm)].map(m => pasta + m[1]);
}

export function comDependencias(inicio, vistos = new Set()) {
  if (vistos.has(inicio)) return vistos;
  vistos.add(inicio);
  for (const nome of importsFixos(inicio)) comDependencias(nome, vistos);
  return vistos;
}

export function listas() {
  const essenciais = [...BASE, ...[...comDependencias('js/app.js')].sort()];
  const treinos = readdirSync(new URL('js/', RAIZ))
    .filter(nome => nome.endsWith('.js'))
    .map(nome => 'js/' + nome)
    .filter(nome => !essenciais.includes(nome) && !EXTRAS.includes(nome))
    .sort();
  const nuvem = readdirSync(new URL('js/vendor/', RAIZ)).filter(nome => nome.endsWith('.js')).map(nome => 'js/vendor/' + nome).sort();
  return { essenciais, treinos, opcionais: [...EXTRAS.slice(0, 1), ...nuvem, ...EXTRAS.slice(1)] };
}

export function marcaDoConteudo({ essenciais, treinos, opcionais } = listas()) {
  const soma = createHash('sha256');
  for (const nome of [...essenciais, ...treinos, ...opcionais]) soma.update(nome + '\0').update(ler(nome));
  return soma.digest('hex').slice(0, 10);
}

export function montarSw(atual, l = listas()) {
  const lista = nomes => '[\n' + nomes.map(nome => `  './${nome}'`).join(',\n') + '\n]';
  const trocar = (texto, padrao, novo) => {
    if (!padrao.test(texto)) throw new Error(`o sw.js perdeu o trecho ${padrao}`);
    return texto.replace(padrao, () => novo);
  };
  let texto = trocar(atual, /const CONTEUDO = '[^']*';/, `const CONTEUDO = '${marcaDoConteudo(l)}';`);
  texto = trocar(texto, /const ESSENCIAIS = \[[^\]]*\];/, `const ESSENCIAIS = ${lista(['', ...l.essenciais])};`);
  texto = trocar(texto, /const TREINOS = \[[^\]]*\];/, `const TREINOS = ${lista(l.treinos)};`);
  return trocar(texto, /const OPCIONAIS = \[[^\]]*\];/, `const OPCIONAIS = ${lista(l.opcionais)};`);
}

// O navegador pede os módulos da abertura todos de uma vez, sem descobrir um por um.
export function montarIndex(atual, l = listas()) {
  const padrao = /(<!-- início dos módulos[^>]*-->\n)[^]*?(<!-- fim dos módulos -->)/;
  if (!padrao.test(atual)) throw new Error('o index.html perdeu a marca dos módulos');
  const linhas = l.essenciais.filter(nome => nome.startsWith('js/') && nome !== 'js/resgate.js')
    .map(nome => `<link rel="modulepreload" href="${nome}">\n`).join('');
  return atual.replace(padrao, (_, a, b) => a + linhas + b);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  writeFileSync(new URL('index.html', RAIZ), montarIndex(ler('index.html').toString()));
  const novo = montarSw(ler('sw.js').toString());
  writeFileSync(new URL('sw.js', RAIZ), novo);
  console.log('sw.js atualizado:', novo.match(/const CONTEUDO = '([^']*)'/)[1]);
}
