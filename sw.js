const VERSAO = 'gringolingo-v163';
// Listas e marca são escritas por atualizar-sw.js. Não edite à mão.
const CONTEUDO = 'fa1eb220a5';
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
  if (evento.data === 'quanto-falta' || evento.data === 'baixar-tudo') {
    const porta = evento.ports[0];
    if (porta) evento.waitUntil(prepararOffline(evento.data === 'baixar-tudo', m => porta.postMessage(m)));
  }
});
