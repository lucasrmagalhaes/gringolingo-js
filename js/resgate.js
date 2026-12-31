// Se o app não abrir porque sobrou arquivo velho no aparelho, busca a versão nova uma vez.
// Mexe só nos arquivos guardados. O progresso fica no localStorage e não é tocado.

(() => {
  const CHAVE = 'gringolingo:resgate';
  const abriu = () => !!document.getElementById('app')?.childElementCount;
  let tentando = false;

  function avisar() {
    const app = document.getElementById('app');
    if (!app || abriu()) return;
    const texto = document.createElement('p');
    texto.setAttribute('role', 'alert');
    texto.textContent = 'O app não abriu. Seu progresso continua neste aparelho. Confira a internet e tente de novo.';
    const botao = document.createElement('button');
    botao.className = 'btn btn-verde';
    botao.type = 'button';
    botao.textContent = 'TENTAR DE NOVO';
    botao.addEventListener('click', () => {
      sessionStorage.removeItem(CHAVE);
      location.reload();
    });
    app.append(texto, botao);
  }

  // Devolve true quando a versão nova assumiu. Aí ela mesma já apagou os arquivos velhos.
  async function assumirVersaoNova(registro) {
    await registro.update();
    const novo = registro.installing || registro.waiting;
    if (!novo) return false;
    return new Promise(responder => {
      const seguir = () => {
        if (novo.state === 'installed') novo.postMessage('atualizar');
        if (novo.state === 'activated') responder(true);
        if (novo.state === 'redundant') responder(false);
      };
      novo.addEventListener('statechange', seguir);
      setTimeout(() => responder(false), 30000);
      seguir();
    });
  }

  async function resgatar() {
    if (tentando || abriu()) return;
    tentando = true;
    if (navigator.onLine === false || sessionStorage.getItem(CHAVE)) {
      avisar();
      return;
    }
    sessionStorage.setItem(CHAVE, '1');
    try {
      const registro = await navigator.serviceWorker?.getRegistration();
      if (!registro || !(await assumirVersaoNova(registro))) {
        for (const nome of await caches.keys()) {
          if (nome.startsWith('gringolingo-')) await caches.delete(nome);
        }
      }
    } catch { /* recarregar já resolve a maior parte dos casos */ }
    location.reload();
  }

  window.addEventListener('error', evento => {
    const doArquivo = evento.target?.tagName === 'SCRIPT' && evento.target.type === 'module';
    if (doArquivo || evento.error instanceof SyntaxError) resgatar();
  }, true);
  window.addEventListener('load', () => {
    if (abriu()) sessionStorage.removeItem(CHAVE);
  });
})();
