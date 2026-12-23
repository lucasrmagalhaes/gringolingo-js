// Com cookies e dados de site bloqueados, só de ler `localStorage` o navegador
// lança erro, e o app nem abria. Aqui entra uma cópia em memória: tudo funciona
// nesta visita e nada fica salvo. Precisa ser o primeiro import do app.js.

export function criarMemoria() {
  const dados = new Map();
  return {
    get length() { return dados.size; },
    key: i => [...dados.keys()][i] ?? null,
    getItem: k => dados.get(String(k)) ?? null,
    setItem: (k, v) => { dados.set(String(k), String(v)); },
    removeItem: k => { dados.delete(String(k)); },
    clear: () => dados.clear()
  };
}

export function garantirArmazenamento(janela) {
  try {
    if (janela.localStorage) return true;
  } catch {}
  Object.defineProperty(janela, 'localStorage', { value: criarMemoria(), configurable: true });
  return false;
}

garantirArmazenamento(window);
