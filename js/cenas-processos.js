// Cenas de falhas de processo e de recursos, do impasse ao cadeado.

import { registrarImpasse, registrarDominio, registrarMorta, registrarPonteiro, registrarEleicao, registrarFreio, registrarPausa, registrarDeriva, registrarDescritor, registrarReserva, registrarVarredura, registrarPorta, registrarInodo, registrarSaida, registrarManada, registrarGotejo, registrarFrio, registrarCadeado } from './game.js';
import { T } from './nucleo.js';
import { subCena, listarCena, abrirCenaLista, pintarCenaLista } from './motor-cenas.js';

export function telaImpasses() {
  listarCena(
    'impasse',
    '🪢 O impasse',
    subCena('a espera e a soltura'),
    T.IMPASSES,
    abrirImpasse,
    valor => { impasseSessao = valor; }
  );
}

function abrirImpasse(id) {
  abrirCenaLista(id, T.impassePorId, cena => { impasseSessao = cena; }, pintarImpasse, telaImpasses);
}

export function pintarImpasse() {
  pintarCenaLista(impasseSessao, {
    rota: 'impasse',
    aoLista: telaImpasses,
    repintar: pintarImpasse,
    avaliar: T.avaliarImpasse,
    registrar: registrarImpasse,
    tituloFim: 'Impasse solto!'
  });
}

export function telaDominios() {
  listarCena(
    'dominio',
    '🏷️ O domínio',
    subCena('a falha e o endereço'),
    T.DOMINIOS,
    abrirDominio,
    valor => { dominioSessao = valor; }
  );
}

function abrirDominio(id) {
  abrirCenaLista(id, T.dominioPorId, cena => { dominioSessao = cena; }, pintarDominio, telaDominios);
}

export function pintarDominio() {
  pintarCenaLista(dominioSessao, {
    rota: 'dominio',
    aoLista: telaDominios,
    repintar: pintarDominio,
    avaliar: T.avaliarDominio,
    registrar: registrarDominio,
    tituloFim: 'Nome no ar!'
  });
}

export function telaMortas() {
  listarCena(
    'morta',
    '📮 A carta morta',
    subCena('o desvio e o motivo'),
    T.MORTAS,
    abrirMorta,
    valor => { mortaSessao = valor; }
  );
}

function abrirMorta(id) {
  abrirCenaLista(id, T.mortaPorId, cena => { mortaSessao = cena; }, pintarMorta, telaMortas);
}

export function pintarMorta() {
  pintarCenaLista(mortaSessao, {
    rota: 'morta',
    aoLista: telaMortas,
    repintar: pintarMorta,
    avaliar: T.avaliarMorta,
    registrar: registrarMorta,
    tituloFim: 'Motivo lido!'
  });
}

export function telaPonteiros() {
  listarCena(
    'ponteiro',
    '🕰️ Os ponteiros',
    subCena('a diferença e o alinhamento'),
    T.PONTEIROS,
    abrirPonteiro,
    valor => { ponteiroSessao = valor; }
  );
}

function abrirPonteiro(id) {
  abrirCenaLista(id, T.ponteiroPorId, cena => { ponteiroSessao = cena; }, pintarPonteiro, telaPonteiros);
}

export function pintarPonteiro() {
  pintarCenaLista(ponteiroSessao, {
    rota: 'ponteiro',
    aoLista: telaPonteiros,
    repintar: pintarPonteiro,
    avaliar: T.avaliarPonteiro,
    registrar: registrarPonteiro,
    tituloFim: 'Relógios alinhados!'
  });
}

export function telaEleicoes() {
  listarCena(
    'eleicao',
    '🗳️ A eleição',
    subCena('o voto e o líder'),
    T.ELEICOES,
    abrirEleicao,
    valor => { eleicaoSessao = valor; }
  );
}

function abrirEleicao(id) {
  abrirCenaLista(id, T.eleicaoPorId, cena => { eleicaoSessao = cena; }, pintarEleicao, telaEleicoes);
}

export function pintarEleicao() {
  pintarCenaLista(eleicaoSessao, {
    rota: 'eleicao',
    aoLista: telaEleicoes,
    repintar: pintarEleicao,
    avaliar: T.avaliarEleicao,
    registrar: registrarEleicao,
    tituloFim: 'Líder eleito!'
  });
}

export function telaFreios() {
  listarCena(
    'freio',
    '🛞 O freio',
    subCena('a fila e o ritmo'),
    T.FREIOS,
    abrirFreio,
    valor => { freioSessao = valor; }
  );
}

function abrirFreio(id) {
  abrirCenaLista(id, T.freioPorId, cena => { freioSessao = cena; }, pintarFreio, telaFreios);
}

export function pintarFreio() {
  pintarCenaLista(freioSessao, {
    rota: 'freio',
    aoLista: telaFreios,
    repintar: pintarFreio,
    avaliar: T.avaliarFreio,
    registrar: registrarFreio,
    tituloFim: 'Ritmo menor!'
  });
}

export function telaPausas() {
  listarCena(
    'pausa',
    '⌛ A pausa',
    subCena('a parada e a continuação'),
    T.PAUSAS,
    abrirPausa,
    valor => { pausaSessao = valor; }
  );
}

function abrirPausa(id) {
  abrirCenaLista(id, T.pausaPorId, cena => { pausaSessao = cena; }, pintarPausa, telaPausas);
}

export function pintarPausa() {
  pintarCenaLista(pausaSessao, {
    rota: 'pausa',
    aoLista: telaPausas,
    repintar: pintarPausa,
    avaliar: T.avaliarPausa,
    registrar: registrarPausa,
    tituloFim: 'Pausa vista!'
  });
}

export function telaDerivas() {
  listarCena(
    'deriva',
    '📄 A deriva',
    subCena('a diferença e o arquivo'),
    T.DERIVAS,
    abrirDeriva,
    valor => { derivaSessao = valor; }
  );
}

function abrirDeriva(id) {
  abrirCenaLista(id, T.derivaPorId, cena => { derivaSessao = cena; }, pintarDeriva, telaDerivas);
}

export function pintarDeriva() {
  pintarCenaLista(derivaSessao, {
    rota: 'deriva',
    aoLista: telaDerivas,
    repintar: pintarDeriva,
    avaliar: T.avaliarDeriva,
    registrar: registrarDeriva,
    tituloFim: 'Configuração igual!'
  });
}

export function telaDescritores() {
  listarCena(
    'descritor',
    '📁 O descritor',
    subCena('a abertura e o fechamento'),
    T.DESCRITORES,
    abrirDescritor,
    valor => { descritorSessao = valor; }
  );
}

function abrirDescritor(id) {
  abrirCenaLista(id, T.descritorPorId, cena => { descritorSessao = cena; }, pintarDescritor, telaDescritores);
}

export function pintarDescritor() {
  pintarCenaLista(descritorSessao, {
    rota: 'descritor',
    aoLista: telaDescritores,
    repintar: pintarDescritor,
    avaliar: T.avaliarDescritor,
    registrar: registrarDescritor,
    tituloFim: 'Arquivo livre!'
  });
}

export function telaReservas() {
  listarCena(
    'reserva',
    '🪫 A reserva',
    subCena('o uso e a folga'),
    T.RESERVAS,
    abrirReserva,
    valor => { reservaSessao = valor; }
  );
}

function abrirReserva(id) {
  abrirCenaLista(id, T.reservaPorId, cena => { reservaSessao = cena; }, pintarReserva, telaReservas);
}

export function pintarReserva() {
  pintarCenaLista(reservaSessao, {
    rota: 'reserva',
    aoLista: telaReservas,
    repintar: pintarReserva,
    avaliar: T.avaliarReserva,
    registrar: registrarReserva,
    tituloFim: 'Reserva livre!'
  });
}

export function telaVarreduras() {
  listarCena(
    'varredura',
    '🧵 A varredura',
    subCena('a contagem e a junção'),
    T.VARREDURAS,
    abrirVarredura,
    valor => { varreduraSessao = valor; }
  );
}

function abrirVarredura(id) {
  abrirCenaLista(id, T.varreduraPorId, cena => { varreduraSessao = cena; }, pintarVarredura, telaVarreduras);
}

export function pintarVarredura() {
  pintarCenaLista(varreduraSessao, {
    rota: 'varredura',
    aoLista: telaVarreduras,
    repintar: pintarVarredura,
    avaliar: T.avaliarVarredura,
    registrar: registrarVarredura,
    tituloFim: 'Consulta junta!'
  });
}

export function telaPortas() {
  listarCena(
    'porta',
    '🚪 A porta',
    subCena('a batida e a escuta'),
    T.PORTAS,
    abrirPorta,
    valor => { portaSessao = valor; }
  );
}

function abrirPorta(id) {
  abrirCenaLista(id, T.portaPorId, cena => { portaSessao = cena; }, pintarPorta, telaPortas);
}

export function pintarPorta() {
  pintarCenaLista(portaSessao, {
    rota: 'porta',
    aoLista: telaPortas,
    repintar: pintarPorta,
    avaliar: T.avaliarPorta,
    registrar: registrarPorta,
    tituloFim: 'Porta aberta!'
  });
}

export function telaInodos() {
  listarCena(
    'inodo',
    '📛 O inodo',
    subCena('acaba e volta'),
    T.INODOS,
    abrirInodo,
    valor => { inodoSessao = valor; }
  );
}

function abrirInodo(id) {
  abrirCenaLista(id, T.inodoPorId, cena => { inodoSessao = cena; }, pintarInodo, telaInodos);
}

export function pintarInodo() {
  pintarCenaLista(inodoSessao, {
    rota: 'inodo',
    aoLista: telaInodos,
    repintar: pintarInodo,
    avaliar: T.avaliarInodo,
    registrar: registrarInodo,
    tituloFim: 'Nome livre!'
  });
}

export function telaSaidas() {
  listarCena(
    'saida',
    '🛎️ A saída',
    subCena('recebe e espera'),
    T.SAIDAS,
    abrirSaida,
    valor => { saidaSessao = valor; }
  );
}

function abrirSaida(id) {
  abrirCenaLista(id, T.saidaPorId, cena => { saidaSessao = cena; }, pintarSaida, telaSaidas);
}

export function pintarSaida() {
  pintarCenaLista(saidaSessao, {
    rota: 'saida',
    aoLista: telaSaidas,
    repintar: pintarSaida,
    avaliar: T.avaliarSaida,
    registrar: registrarSaida,
    tituloFim: 'Serviço quieto!'
  });
}

export function telaManadas() {
  listarCena(
    'manada',
    '🐑 A manada',
    subCena('cai e segura'),
    T.MANADAS,
    abrirManada,
    valor => { manadaSessao = valor; }
  );
}

function abrirManada(id) {
  abrirCenaLista(id, T.manadaPorId, cena => { manadaSessao = cena; }, pintarManada, telaManadas);
}

export function pintarManada() {
  pintarCenaLista(manadaSessao, {
    rota: 'manada',
    aoLista: telaManadas,
    repintar: pintarManada,
    avaliar: T.avaliarManada,
    registrar: registrarManada,
    tituloFim: 'Cache calmo!'
  });
}

export function telaGotejos() {
  listarCena(
    'gotejo',
    '💧 O gotejo',
    subCena('sobe e devolve'),
    T.GOTEJOS,
    abrirGotejo,
    valor => { gotejoSessao = valor; }
  );
}

function abrirGotejo(id) {
  abrirCenaLista(id, T.gotejoPorId, cena => { gotejoSessao = cena; }, pintarGotejo, telaGotejos);
}

export function pintarGotejo() {
  pintarCenaLista(gotejoSessao, {
    rota: 'gotejo',
    aoLista: telaGotejos,
    repintar: pintarGotejo,
    avaliar: T.avaliarGotejo,
    registrar: registrarGotejo,
    tituloFim: 'Memória quieta!'
  });
}

export function telaFrios() {
  listarCena(
    'frio',
    '🥶 O frio',
    subCena('dorme e acorda'),
    T.FRIOS,
    abrirFrio,
    valor => { frioSessao = valor; }
  );
}

function abrirFrio(id) {
  abrirCenaLista(id, T.frioPorId, cena => { frioSessao = cena; }, pintarFrio, telaFrios);
}

export function pintarFrio() {
  pintarCenaLista(frioSessao, {
    rota: 'frio',
    aoLista: telaFrios,
    repintar: pintarFrio,
    avaliar: T.avaliarFrio,
    registrar: registrarFrio,
    tituloFim: 'Função quente!'
  });
}

export function telaCadeados() {
  listarCena(
    'cadeado',
    '🔐 O cadeado',
    subCena('tenta e libera'),
    T.CADEADOS,
    abrirCadeado,
    valor => { cadeadoSessao = valor; }
  );
}

function abrirCadeado(id) {
  abrirCenaLista(id, T.cadeadoPorId, cena => { cadeadoSessao = cena; }, pintarCadeado, telaCadeados);
}

export function pintarCadeado() {
  pintarCenaLista(cadeadoSessao, {
    rota: 'cadeado',
    aoLista: telaCadeados,
    repintar: pintarCadeado,
    avaliar: T.avaliarCadeado,
    registrar: registrarCadeado,
    tituloFim: 'Leitura livre!'
  });
}

export let impasseSessao = null;
export let dominioSessao = null;
export let mortaSessao = null;
export let ponteiroSessao = null;
export let eleicaoSessao = null;
export let freioSessao = null;
export let pausaSessao = null;
export let derivaSessao = null;
export let descritorSessao = null;
export let reservaSessao = null;
export let varreduraSessao = null;
export let portaSessao = null;
export let inodoSessao = null;
export let saidaSessao = null;
export let manadaSessao = null;
export let gotejoSessao = null;
export let frioSessao = null;
export let cadeadoSessao = null;
