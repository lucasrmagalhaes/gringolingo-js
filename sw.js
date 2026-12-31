const VERSAO = 'gringolingo-v163';
// Listas e marca são escritas por atualizar-sw.js. Não edite à mão.
const CONTEUDO = '3ed7dda18d';
const CACHE = `${VERSAO}-${CONTEUDO}`;

// Guardado na instalação: tela inicial, lições, revisões e perfil.
const ESSENCIAIS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/style.css',
  './css/fontes/nunito-latin.woff2',
  './js/resgate.js',
  './js/android.js',
  './js/app.js',
  './js/armazem.js',
  './js/audio.js',
  './js/cenas.js',
  './js/compartilhar.js',
  './js/config.js',
  './js/conversa.js',
  './js/data.js',
  './js/dicas.js',
  './js/dicionario.js',
  './js/erros.js',
  './js/exercises.js',
  './js/facil.js',
  './js/fluencia.js',
  './js/frases.js',
  './js/game.js',
  './js/hub.js',
  './js/mascote.js',
  './js/metricas.js',
  './js/nucleo.js',
  './js/nuvem.js',
  './js/opiniao.js',
  './js/plantao.js',
  './js/semana-base.js',
  './js/telas-atalhos.js',
  './js/telas-conta.js',
  './js/telas-dicionario.js',
  './js/telas-inicio.js',
  './js/telas-licao.js',
  './js/telas-perfil.js',
  './js/telas-resultado.js',
  './js/telas-revisao.js',
  './js/telas-sistema.js',
  './js/trilha.js',
  './js/util.js',
  './js/vaga.js',
  './js/vocabulario.js'
];

// Guardado quando a pessoa abre o treino, ou de uma vez pelo botão do perfil.
const TREINOS = [
  './js/amostra.js',
  './js/ancora.js',
  './js/anteparo.js',
  './js/atraso.js',
  './js/banca.js',
  './js/bitmap.js',
  './js/bizantino.js',
  './js/bloom.js',
  './js/brecha.js',
  './js/briefing.js',
  './js/caderno.js',
  './js/call.js',
  './js/carga.js',
  './js/carona.js',
  './js/carta.js',
  './js/cenas-acesso.js',
  './js/cenas-carreira.js',
  './js/cenas-combinados.js',
  './js/cenas-consenso.js',
  './js/cenas-cotidiano.js',
  './js/cenas-entrega.js',
  './js/cenas-equipe.js',
  './js/cenas-estruturas.js',
  './js/cenas-filas.js',
  './js/cenas-integridade.js',
  './js/cenas-isolamento.js',
  './js/cenas-limites.js',
  './js/cenas-lsm.js',
  './js/cenas-observabilidade.js',
  './js/cenas-operacao.js',
  './js/cenas-processos.js',
  './js/cenas-registro.js',
  './js/cenas-reuniao.js',
  './js/cenas-shards.js',
  './js/cenas-vida.js',
  './js/cerca.js',
  './js/checksum.js',
  './js/cisao.js',
  './js/cliente.js',
  './js/cofre.js',
  './js/compacta.js',
  './js/completa.js',
  './js/corrida.js',
  './js/corte.js',
  './js/cota.js',
  './js/cotidiano.js',
  './js/crdt.js',
  './js/cultura.js',
  './js/datagrama.js',
  './js/discurso.js',
  './js/disjuntor.js',
  './js/egress.js',
  './js/ensaio.js',
  './js/entrega.js',
  './js/epoch.js',
  './js/equipe.js',
  './js/espaco.js',
  './js/espera.js',
  './js/fala-comum.js',
  './js/filtro.js',
  './js/floco.js',
  './js/flush.js',
  './js/foco.js',
  './js/folha.js',
  './js/fome.js',
  './js/futuro.js',
  './js/gestor.js',
  './js/gossip.js',
  './js/gotejo.js',
  './js/grafico.js',
  './js/guarda.js',
  './js/guia.js',
  './js/hint.js',
  './js/histogram.js',
  './js/hub-cartoes-memoria.js',
  './js/hub-cartoes-ritmo.js',
  './js/hub-cartoes-semana.js',
  './js/hub-treinos.js',
  './js/impasse.js',
  './js/inodo.js',
  './js/instavel.js',
  './js/iterator.js',
  './js/journal.js',
  './js/lar.js',
  './js/lease.js',
  './js/lider.js',
  './js/lote.js',
  './js/manifest.js',
  './js/manual.js',
  './js/mapa-treinos.js',
  './js/maquina.js',
  './js/merkle.js',
  './js/modulos-treino.js',
  './js/motor-cenas.js',
  './js/narra.js',
  './js/nonce.js',
  './js/offset.js',
  './js/oficina.js',
  './js/oncall.js',
  './js/orfao.js',
  './js/orquestra.js',
  './js/otel.js',
  './js/outbox.js',
  './js/palco.js',
  './js/partes.js',
  './js/pausa.js',
  './js/pilha.js',
  './js/piscina.js',
  './js/pista.js',
  './js/plateia.js',
  './js/ponteiro.js',
  './js/primario.js',
  './js/pronuncia.js',
  './js/pulso.js',
  './js/quorum.js',
  './js/radar.js',
  './js/raio.js',
  './js/recuo.js',
  './js/remoto.js',
  './js/replay.js',
  './js/reserva.js',
  './js/respeito.js',
  './js/rodada.js',
  './js/rollout.js',
  './js/rumor.js',
  './js/saga.js',
  './js/segredo.js',
  './js/semaforo.js',
  './js/semana.js',
  './js/shard.js',
  './js/sidecar.js',
  './js/skew.js',
  './js/slo.js',
  './js/snapshot.js',
  './js/sstable.js',
  './js/stripe.js',
  './js/sujeira.js',
  './js/tecnico.js',
  './js/telas-conversa.js',
  './js/telas-frases.js',
  './js/telas-ouvir.js',
  './js/telas-painel.js',
  './js/time.js',
  './js/tombstone.js',
  './js/trace.js',
  './js/travessia.js',
  './js/treinos-escuta.js',
  './js/treinos-fluencia.js',
  './js/treinos-montados.js',
  './js/treinos-opiniao.js',
  './js/treinos-passeio.js',
  './js/treinos-tecnico.js',
  './js/tremor.js',
  './js/turno.js',
  './js/vector.js',
  './js/visto.js',
  './js/vivo.js',
  './js/voz.js',
  './js/wal.js',
  './js/watermark.js',
  './js/webhook.js',
  './js/witness.js'
];

const OPCIONAIS = [
  './js/dicionario-dados.js',
  './js/vendor/iceberg-js-0.8.1.js',
  './js/vendor/supabase-auth-js-2.112.0.js',
  './js/vendor/supabase-functions-js-2.112.0.js',
  './js/vendor/supabase-phoenix-0.4.5.js',
  './js/vendor/supabase-postgrest-js-2.112.0.js',
  './js/vendor/supabase-realtime-js-2.112.0.js',
  './js/vendor/supabase-storage-js-2.112.0.js',
  './js/vendor/supabase.js',
  './js/vendor/tslib-2.8.1.js',
  './css/pagina.css',
  './icones/icone-192.png',
  './icones/icone-512.png',
  './icones/icone-maskable-512.png',
  './icones/apple-touch-icon.png'
];

// 'no-cache' confere com o servidor, para não guardar uma cópia velha do cache do navegador.
function buscar(caminho) {
  return new Request(caminho, { cache: 'no-cache' });
}

// O que a pessoa já tinha no aparelho continua no aparelho, em versão nova.
async function herdados() {
  const conhecidos = new Map([...TREINOS, ...OPCIONAIS].map(u => [new URL(u, self.location).pathname, u]));
  const achados = new Set();
  for (const nome of await caches.keys()) {
    if (!nome.startsWith('gringolingo-') || nome === CACHE) continue;
    for (const pedido of await (await caches.open(nome)).keys()) {
      const caminho = conhecidos.get(new URL(pedido.url).pathname);
      if (caminho) achados.add(caminho);
    }
  }
  // Quem tinha o app inteiro segue com o app inteiro, mesmo com arquivo que não existia antes.
  if (achados.size >= TREINOS.length * 0.9) TREINOS.forEach(u => achados.add(u));
  return [...achados];
}

self.addEventListener('install', evento => {
  evento.waitUntil(
    caches.open(CACHE).then(async cache => {
      await cache.addAll(ESSENCIAIS.map(buscar));
      await Promise.allSettled((await herdados()).map(u => cache.add(buscar(u))));
    })
  );
});

self.addEventListener('activate', evento => {
  evento.waitUntil(
    caches.keys()
      .then(nomes => Promise.all(nomes.filter(n => n.startsWith('gringolingo-') && n !== CACHE).map(n => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

// Se alguém publica uma correção e esquece a marca, o sw.js não muda e o navegador não percebe nada.
// Por isso o app também compara o que está guardado com o que está no ar. O que mudou fica separado,
// completo, até a pessoa aceitar ou abrir o app de novo.
const TROCA = `${CACHE}-troca`;
const PRONTA = 'troca-pronta';
let procurando = null;

async function haTroca() {
  return (await caches.has(TROCA)) && !!(await (await caches.open(TROCA)).match(PRONTA));
}

// Devolve a resposta nova, ou null se o arquivo é o mesmo ou saiu do ar.
async function versaoDiferente(cache, pedido) {
  const resposta = await fetch(buscar(pedido.url));
  if (resposta.status === 404) return null;
  if (resposta.status !== 200) throw new Error(`${pedido.url} respondeu ${resposta.status}`);
  const nova = new Uint8Array(await resposta.clone().arrayBuffer());
  const salva = new Uint8Array(await (await cache.match(pedido)).arrayBuffer());
  return nova.length === salva.length && nova.every((b, i) => b === salva[i]) ? null : resposta;
}

// Arquivo que a correção criou: sem ele, o app trocado não abriria sem internet.
async function trazerImportsNovos(cache, mudaram) {
  const vistos = new Set(mudaram.map(([p]) => p.url));
  for (const [pedido, resposta] of mudaram) {
    if (!pedido.url.endsWith('.js')) continue;
    const texto = await resposta.clone().text();
    for (const m of texto.matchAll(/^(?:import|export)\s(?:[^;'"]*\sfrom\s+)?'(\.\/[^']+)'/gm)) {
      const url = new URL(m[1], pedido.url).href;
      if (vistos.has(url) || await cache.match(url)) continue;
      vistos.add(url);
      const nova = await fetch(buscar(url));
      if (nova.status !== 200) throw new Error(`${url} respondeu ${nova.status}`);
      mudaram.push([new Request(url), nova]);
    }
  }
}

async function procurarTroca() {
  const cache = await caches.open(CACHE);
  const fila = [...await cache.keys()];
  const mudaram = [];
  const proximo = async () => {
    for (let p = fila.shift(); p; p = fila.shift()) {
      const nova = await versaoDiferente(cache, p);
      if (nova) mudaram.push([p, nova]);
    }
  };
  await Promise.all([proximo(), proximo(), proximo(), proximo()]);
  await trazerImportsNovos(cache, mudaram);
  await caches.delete(TROCA);
  if (!mudaram.length) return false;
  const troca = await caches.open(TROCA);
  for (const [pedido, nova] of mudaram) await troca.put(pedido, nova);
  await troca.put(PRONTA, new Response('ok'));
  return true;
}

// Se parar no meio, a troca continua pronta e é refeita na próxima abertura.
async function trocar() {
  if (!(await haTroca())) return;
  const cache = await caches.open(CACHE);
  const troca = await caches.open(TROCA);
  const pronta = new URL(PRONTA, self.location).href;
  for (const pedido of await troca.keys()) {
    if (pedido.url !== pronta) await cache.put(pedido, await troca.match(pedido));
  }
  await caches.delete(TROCA);
}

async function trocarSeNinguemUsa(evento) {
  if (!(await haTroca())) return;
  const abertas = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
  if (abertas.every(c => c.id === evento.resultingClientId)) await trocar();
}

async function responderTroca(procurar, responder) {
  try {
    if (procurar) {
      procurando ??= procurarTroca().finally(() => { procurando = null; });
      await procurando;
    }
    responder({ troca: await haTroca() });
  } catch {
    responder({ troca: await haTroca(), falhou: true });
  }
}

async function trocarEAvisar() {
  await procurando?.catch(() => {});
  await trocar();
  for (const c of await self.clients.matchAll({ type: 'window' })) c.postMessage('trocada');
}

function ehDaNuvem(url) {
  return url.hostname.endsWith('.supabase.co') || url.hostname.endsWith('.supabase.in');
}

function semConexao() {
  return new Response('<h1>Sem conexão</h1>', { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}

function ehAPaginaDoApp(url) {
  const raiz = new URL('./', self.location).pathname;
  return url.pathname === raiz || url.pathname === raiz + 'index.html';
}

// A página do app sai do mesmo cache dos módulos, para nunca juntar página nova com código velho.
// As outras páginas (privacidade, excluir conta) vêm da rede.
async function navegar(evento) {
  const cache = await caches.open(CACHE);
  if (ehAPaginaDoApp(new URL(evento.request.url))) {
    await trocarSeNinguemUsa(evento).catch(() => {});
    const salva = await cache.match('./index.html');
    if (salva) return salva;
  }
  try {
    return await fetch(evento.request);
  } catch {
    return (await cache.match('./index.html')) || semConexao();
  }
}

// Cada versão tem o seu cache, então o que está guardado não muda até a próxima versão.
async function doCache(evento) {
  const cache = await caches.open(CACHE);
  const salva = await cache.match(evento.request, { ignoreSearch: true });
  if (salva) return salva;
  const resposta = await fetch(evento.request);
  if (resposta && resposta.status === 200) evento.waitUntil(cache.put(evento.request, resposta.clone()));
  return resposta;
}

self.addEventListener('fetch', evento => {
  const requisicao = evento.request;
  if (requisicao.method !== 'GET') return;
  const url = new URL(requisicao.url);
  if (ehDaNuvem(url)) return;
  if (requisicao.mode === 'navigate') {
    evento.respondWith(navegar(evento));
    return;
  }
  if (url.origin === self.location.origin) {
    evento.respondWith(doCache(evento));
  }
});

async function faltando(cache) {
  const itens = [...TREINOS, ...OPCIONAIS];
  const tem = await Promise.all(itens.map(u => cache.match(u)));
  return itens.filter((_, i) => !tem[i]);
}

// Responde quanto falta para o app inteiro caber sem internet. Com 'baixar-tudo', busca o que falta.
async function prepararOffline(baixar, responder) {
  const cache = await caches.open(CACHE);
  const total = TREINOS.length + OPCIONAIS.length;
  const fila = await faltando(cache);
  let faltam = fila.length;
  if (baixar && fila.length) {
    const proximo = async () => {
      for (let u = fila.shift(); u; u = fila.shift()) {
        try {
          await cache.add(buscar(u));
          faltam--;
          responder({ total, faltam, fim: false });
        } catch { /* a conta do fim mostra o que ficou faltando */ }
      }
    };
    await Promise.all([proximo(), proximo(), proximo(), proximo()]);
  }
  responder({ total, faltam, fim: true });
}

self.addEventListener('message', evento => {
  if (evento.data === 'atualizar') self.skipWaiting();
  if (evento.data === 'trocar') evento.waitUntil(trocarEAvisar());
  if (evento.data === 'ha-troca' || evento.data === 'procurar-troca') {
    const porta = evento.ports[0];
    if (porta) evento.waitUntil(responderTroca(evento.data === 'procurar-troca', m => porta.postMessage(m)));
  }
  if (evento.data === 'quanto-falta' || evento.data === 'baixar-tudo') {
    const porta = evento.ports[0];
    if (porta) evento.waitUntil(prepararOffline(evento.data === 'baixar-tudo', m => porta.postMessage(m)));
  }
});
