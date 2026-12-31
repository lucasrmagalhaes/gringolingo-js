// Cada parte dos treinos de fala e os nomes que ela abre. Ela só é baixada quando um deles é pedido.
// Aqui não entra import de tela no topo, para a lista ficar disponível sem trazer as telas.

import { importar } from './util.js';

const PARTES = [
  [() => importar('./cenas-cotidiano.js').then(m => [m.telasDeCotidiano(), m.rotasDeCotidiano()]), 'modelo furo colega palestra duvida sinal falha mentoria linha slack gestor sistema codigo salario projeto final rotina socorro social viagem termo'],
  [() => importar('./cenas-reuniao.js').then(m => [m.telasDeReuniao(), m.rotasDeReuniao()]), 'requisito metrica aprendizado estimativa consenso retro chegada ligacao decisao par plantao demo prazo relato cortesia aquecer star atendimento'],
  [() => importar('./treinos-montados.js').then(m => [m.telasDeMontados(), m.rotasDeMontados()]), 'simulado papo completa foco sombra caderno junta abertas mes surpresa'],
  [() => importar('./cenas-carreira.js').then(m => [m.telasDeCarreira(), m.rotasDeCarreira()]), 'futuro cultura aumento rota vivo produto fecho mapa duro proposta narrar banco recusa'],
  [() => importar('./treinos-passeio.js').then(m => [m.telasDePasseio(), m.rotasDePasseio()]), 'passeio sotaque desafio mistura'],
  [() => importar('./cenas-equipe.js').then(m => [m.telasDeEquipe(), m.rotasDeEquipe()]), 'sprint seguro meetup rodada migra estreia poker leigo recruta culpa raio oferta pedido cobertura loom grafico handoff elevador'],
  [() => importar('./cenas-vida.js').then(m => [m.telasDeVida(), m.rotasDeVida()]), 'pista calma folga respeito debito indicacao ux forum visto facil stack sabado'],
  [() => importar('./cenas-combinados.js').then(m => [m.telasDeCombinados(), m.rotasDeCombinados()]), 'brecha muda gaucho radar aplauso gripe pm laudo rumo acesso licenca jargao bandeira gelo limite canario despedida repeticao carga boletim dono'],
  [() => importar('./cenas-entrega.js').then(m => [m.telasDeEntrega(), m.rotasDeEntrega()]), 'manual verde certificado rebase consulta replica ensaio disco pagina squash circuito job colheita sessao tanque'],
  [() => importar('./cenas-operacao.js').then(m => [m.telasDeOperacao(), m.rotasDeOperacao()]), 'sonda semente registro rastro parada pod lint origem link cpu copia estouro'],
  [() => importar('./cenas-processos.js').then(m => [m.telasDeProcessos(), m.rotasDeProcessos()]), 'impasse dominio morta ponteiro eleicao freio pausa deriva descritor reserva varredura porta inodo saida manada gotejo frio cadeado'],
  [() => importar('./cenas-limites.js').then(m => [m.telasDeLimites(), m.rotasDeLimites()]), 'cota ciclo zumbi cisao rajada brasa datagrama passe carimbo pilha cano giro compacta diario vagao corrida indice percentil'],
  [() => importar('./cenas-integridade.js').then(m => [m.telasDeIntegridade(), m.rotasDeIntegridade()]), 'segredo fantasma inteiro filtro ordem prova orfao aceno gasto instavel duplicado apagao replay eco leque'],
  [() => importar('./cenas-filas.js').then(m => [m.telasDeFilas(), m.rotasDeFilas()]), 'saga caixa apagado espera cursor fila disjuntor aluguel pulso piscina balde cerca tremor portaria cola anteparo descarte cronometro'],
  [() => importar('./cenas-acesso.js').then(m => [m.telasDeAcesso(), m.rotasDeAcesso()]), 'amostra nicho lacre semaforo barreira trinco recuo vigia ampulheta carona veneno farol ancora malha fenda cofre audiencia revogacao'],
  [() => importar('./cenas-consenso.js').then(m => [m.telasDeConsenso(), m.rotasDeConsenso()]), 'quorum maioria arbitro lider mandato seguidor orquestrador coreografia compensacao primario espelho ascensao travessia retaguarda contorno rumor reparo deixa'],
  [() => importar('./cenas-isolamento.js').then(m => [m.telasDeIsolamento(), m.rotasDeIsolamento()]), 'floco epoca vetor sujeira instantaneo serial fome inversao idade sidecar embaixador adaptador bizantino particao general'],
  [() => importar('./cenas-registro.js').then(m => [m.telasDeRegistro(), m.rotasDeRegistro()]), 'wal lsn checkpoint nonce hmac envelope lease renovacao vencimento outbox inbox relay offset lag ack snapshot restore promote'],
  [() => importar('./cenas-estruturas.js').then(m => [m.telasDeEstruturas(), m.rotasDeEstruturas()]), 'bloom cuco esboco merkle radix trie gossip phi accrual hint vacuum freeze bitmap roaring hyper crdt lww orset vector dot causal'],
  [() => importar('./cenas-shards.js').then(m => [m.telasDeShards(), m.rotasDeShards()]), 'shard rebalance split watermark barrier align witness voter learner checksum bulkhead fallback tombstone purge reclaim journal segment spill stripe parity rebuild epoch ballot fence'],
  [() => importar('./cenas-lsm.js').then(m => [m.telasDeLsm(), m.rotasDeLsm()]), 'flush memtable extent manifest hedge debounce sstable latch throttle iterator pager evict'],
  [() => importar('./cenas-observabilidade.js').then(m => [m.telasDeObservabilidade(), m.rotasDeObservabilidade()]), 'histogram gauge backfill skew hotspot tail slo sli probe trace scrape rollup webhook fanout ingest otel sampler exemplar egress gateway failover oncall severity incident']
];

const POR_NOME = new Map(PARTES.flatMap(([carregar, nomes]) => nomes.split(' ').map(nome => [nome, carregar])));

// Estes misturam frases de todos os treinos e precisam do catálogo inteiro.
const COM_CATALOGO = new Set(['mistura', 'foco']);

export function precisaDoCatalogo(nome) {
  return COM_CATALOGO.has(nome);
}

export function temParte(nome) {
  return POR_NOME.has(nome);
}

export async function carregarParte(nome) {
  const [telas, rotas] = await POR_NOME.get(nome)();
  return { telas, rotas };
}
