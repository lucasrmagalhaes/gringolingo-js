export function h(tag, attrs = {}, ...filhos) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') el.className = v;
    else if (k === 'style') el.style.cssText = v;
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v);
  }
  filhos.flat(Infinity).forEach(f => {
    if (f !== '' && f != null) el.append(f);
  });
  return el;
}

export function embaralhar(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function amostra(arr, n) {
  return embaralhar(arr).slice(0, n);
}

export function aleatorio(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// O Chrome guarda a falha de um import() e não tenta de novo até a página recarregar.
// Por isso o arquivo é conferido antes: sem internet, a falha acontece aqui e a próxima tentativa vale.
const conferidos = new Set();

// O arquivo e tudo o que ele importa: se só um deles faltar, o navegador guarda a falha do mesmo jeito.
// O que já veio na abertura fica de fora.
async function conferir(endereco, vistos) {
  if (vistos.has(endereco)) return;
  vistos.add(endereco);
  if (conferidos.has(endereco)) return;
  const resposta = await fetch(endereco);
  if (!resposta.ok) throw new Error(`${endereco} respondeu ${resposta.status}`);
  await Promise.all(importsFixos(await resposta.text()).map(nome => conferir(new URL(nome, endereco).href, vistos)));
  conferidos.add(endereco);
}

export function importsFixos(texto) {
  return [...texto.matchAll(/^(?:import|export)\s(?:[^;'"]*\sfrom\s+)?'(\.\/[^']+)'/gm)].map(m => m[1]);
}

export async function importar(caminho) {
  const endereco = new URL(caminho, import.meta.url);
  if (endereco.protocol.startsWith('http')) {
    await conferir(endereco.href, new Set(Array.from(document.querySelectorAll('link[rel="modulepreload"]'), l => l.href)));
  }
  return import(endereco);
}
