// Cenas de deploy, git e tarefas, do manual ao tanque.

import { registrarManual, registrarVerde, registrarCertificado, registrarRebase, registrarConsulta, registrarReplica, registrarEnsaio, registrarDisco, registrarPagina, registrarSquash, registrarCircuito, registrarJob, registrarColheita, registrarSessao, registrarTanque } from './game.js';
import { T } from './nucleo.js';
import { subCena, listarCena, abrirCenaLista, pintarCenaLista } from './motor-cenas.js';

export function telaManuais() {
  listarCena(
    'manual',
    '📘 O manual',
    subCena('o passo e a checagem'),
    T.MANUAIS,
    abrirManual,
    valor => { manualSessao = valor; }
  );
}

function abrirManual(id) {
  abrirCenaLista(id, T.manualPorId, cena => { manualSessao = cena; }, pintarManual, telaManuais);
}

export function pintarManual() {
  pintarCenaLista(manualSessao, {
    rota: 'manual',
    aoLista: telaManuais,
    repintar: pintarManual,
    avaliar: T.avaliarManual,
    registrar: registrarManual,
    tituloFim: 'Manual seguido!'
  });
}

export function telaVerdes() {
  listarCena(
    'verde',
    '🟢 O lado verde',
    subCena('o tráfego e a volta'),
    T.VERDES,
    abrirVerde,
    valor => { verdeSessao = valor; }
  );
}

function abrirVerde(id) {
  abrirCenaLista(id, T.verdePorId, cena => { verdeSessao = cena; }, pintarVerde, telaVerdes);
}

export function pintarVerde() {
  pintarCenaLista(verdeSessao, {
    rota: 'verde',
    aoLista: telaVerdes,
    repintar: pintarVerde,
    avaliar: T.avaliarVerde,
    registrar: registrarVerde,
    tituloFim: 'Lado trocado!'
  });
}

export function telaCertificados() {
  listarCena(
    'certificado',
    '🔏 O certificado',
    subCena('o prazo e o aviso'),
    T.CERTIFICADOS,
    abrirCertificado,
    valor => { certificadoSessao = valor; }
  );
}

function abrirCertificado(id) {
  abrirCenaLista(id, T.certificadoPorId, cena => { certificadoSessao = cena; }, pintarCertificado, telaCertificados);
}

export function pintarCertificado() {
  pintarCenaLista(certificadoSessao, {
    rota: 'certificado',
    aoLista: telaCertificados,
    repintar: pintarCertificado,
    avaliar: T.avaliarCertificado,
    registrar: registrarCertificado,
    tituloFim: 'Certificado combinado!'
  });
}

export function telaRebases() {
  listarCena(
    'rebase',
    '🌿 O rebase',
    subCena('a base e o arquivo'),
    T.REBASES,
    abrirRebase,
    valor => { rebaseSessao = valor; }
  );
}

function abrirRebase(id) {
  abrirCenaLista(id, T.rebasePorId, cena => { rebaseSessao = cena; }, pintarRebase, telaRebases);
}

export function pintarRebase() {
  pintarCenaLista(rebaseSessao, {
    rota: 'rebase',
    aoLista: telaRebases,
    repintar: pintarRebase,
    avaliar: T.avaliarRebase,
    registrar: registrarRebase,
    tituloFim: 'Rebase combinado!'
  });
}

export function telaConsultas() {
  listarCena(
    'consulta',
    '🐌 A consulta',
    subCena('o tempo e o plano'),
    T.CONSULTAS,
    abrirConsulta,
    valor => { consultaSessao = valor; }
  );
}

function abrirConsulta(id) {
  abrirCenaLista(id, T.consultaPorId, cena => { consultaSessao = cena; }, pintarConsulta, telaConsultas);
}

export function pintarConsulta() {
  pintarCenaLista(consultaSessao, {
    rota: 'consulta',
    aoLista: telaConsultas,
    repintar: pintarConsulta,
    avaliar: T.avaliarConsulta,
    registrar: registrarConsulta,
    tituloFim: 'Consulta lida!'
  });
}

export function telaReplicas() {
  listarCena(
    'replica',
    '🪞 A réplica',
    subCena('o atraso e a leitura'),
    T.REPLICAS,
    abrirReplica,
    valor => { replicaSessao = valor; }
  );
}

function abrirReplica(id) {
  abrirCenaLista(id, T.replicaPorId, cena => { replicaSessao = cena; }, pintarReplica, telaReplicas);
}

export function pintarReplica() {
  pintarCenaLista(replicaSessao, {
    rota: 'replica',
    aoLista: telaReplicas,
    repintar: pintarReplica,
    avaliar: T.avaliarReplica,
    registrar: registrarReplica,
    tituloFim: 'Réplica explicada!'
  });
}

export function telaEnsaios() {
  listarCena(
    'ensaio',
    '🧪 O ensaio',
    subCena('o ensaio e a cópia'),
    T.ENSAIOS,
    abrirEnsaio,
    valor => { ensaioSessao = valor; }
  );
}

function abrirEnsaio(id) {
  abrirCenaLista(id, T.ensaioPorId, cena => { ensaioSessao = cena; }, pintarEnsaio, telaEnsaios);
}

export function pintarEnsaio() {
  pintarCenaLista(ensaioSessao, {
    rota: 'ensaio',
    aoLista: telaEnsaios,
    repintar: pintarEnsaio,
    avaliar: T.avaliarEnsaio,
    registrar: registrarEnsaio,
    tituloFim: 'Ensaio combinado!'
  });
}

export function telaDiscos() {
  listarCena(
    'disco',
    '💽 O disco',
    subCena('o disco cheio e o plano'),
    T.DISCOS,
    abrirDisco,
    valor => { discoSessao = valor; }
  );
}

function abrirDisco(id) {
  abrirCenaLista(id, T.discoPorId, cena => { discoSessao = cena; }, pintarDisco, telaDiscos);
}

export function pintarDisco() {
  pintarCenaLista(discoSessao, {
    rota: 'disco',
    aoLista: telaDiscos,
    repintar: pintarDisco,
    avaliar: T.avaliarDisco,
    registrar: registrarDisco,
    tituloFim: 'Disco explicado!'
  });
}

export function telaPaginas() {
  listarCena(
    'pagina',
    '📃 A página',
    subCena('a lista e a próxima página'),
    T.PAGINAS,
    abrirPagina,
    valor => { paginaSessao = valor; }
  );
}

function abrirPagina(id) {
  abrirCenaLista(id, T.paginaPorId, cena => { paginaSessao = cena; }, pintarPagina, telaPaginas);
}

export function pintarPagina() {
  pintarCenaLista(paginaSessao, {
    rota: 'pagina',
    aoLista: telaPaginas,
    repintar: pintarPagina,
    avaliar: T.avaliarPagina,
    registrar: registrarPagina,
    tituloFim: 'Página explicada!'
  });
}

export function telaSquashes() {
  listarCena(
    'squash',
    '✂️ O squash',
    subCena('os commits e o merge'),
    T.SQUASHES,
    abrirSquash,
    valor => { squashSessao = valor; }
  );
}

function abrirSquash(id) {
  abrirCenaLista(id, T.squashPorId, cena => { squashSessao = cena; }, pintarSquash, telaSquashes);
}

export function pintarSquash() {
  pintarCenaLista(squashSessao, {
    rota: 'squash',
    aoLista: telaSquashes,
    repintar: pintarSquash,
    avaliar: T.avaliarSquash,
    registrar: registrarSquash,
    tituloFim: 'Squash combinado!'
  });
}

export function telaCircuitos() {
  listarCena(
    'circuito',
    '🛑 O circuito',
    subCena('quando abre e quando fecha'),
    T.CIRCUITOS,
    abrirCircuito,
    valor => { circuitoSessao = valor; }
  );
}

function abrirCircuito(id) {
  abrirCenaLista(id, T.circuitoPorId, cena => { circuitoSessao = cena; }, pintarCircuito, telaCircuitos);
}

export function pintarCircuito() {
  pintarCenaLista(circuitoSessao, {
    rota: 'circuito',
    aoLista: telaCircuitos,
    repintar: pintarCircuito,
    avaliar: T.avaliarCircuito,
    registrar: registrarCircuito,
    tituloFim: 'Circuito explicado!'
  });
}

export function telaJobs() {
  listarCena(
    'job',
    '🌙 O job',
    subCena('o horário e a falha'),
    T.JOBS,
    abrirJob,
    valor => { jobSessao = valor; }
  );
}

function abrirJob(id) {
  abrirCenaLista(id, T.jobPorId, cena => { jobSessao = cena; }, pintarJob, telaJobs);
}

export function pintarJob() {
  pintarCenaLista(jobSessao, {
    rota: 'job',
    aoLista: telaJobs,
    repintar: pintarJob,
    avaliar: T.avaliarJob,
    registrar: registrarJob,
    tituloFim: 'Job explicado!'
  });
}

export function telaColheitas() {
  listarCena(
    'colheita',
    '🍒 A colheita',
    subCena('o commit e o que fica'),
    T.COLHEITAS,
    abrirColheita,
    valor => { colheitaSessao = valor; }
  );
}

function abrirColheita(id) {
  abrirCenaLista(id, T.colheitaPorId, cena => { colheitaSessao = cena; }, pintarColheita, telaColheitas);
}

export function pintarColheita() {
  pintarCenaLista(colheitaSessao, {
    rota: 'colheita',
    aoLista: telaColheitas,
    repintar: pintarColheita,
    avaliar: T.avaliarColheita,
    registrar: registrarColheita,
    tituloFim: 'Colheita feita!'
  });
}

export function telaSessoes() {
  listarCena(
    'sessao',
    '⏳ A sessão',
    subCena('o fim e o prazo'),
    T.SESSOES,
    abrirSessao,
    valor => { sessaoFala = valor; }
  );
}

function abrirSessao(id) {
  abrirCenaLista(id, T.sessaoPorId, cena => { sessaoFala = cena; }, pintarSessao, telaSessoes);
}

export function pintarSessao() {
  pintarCenaLista(sessaoFala, {
    rota: 'sessao',
    aoLista: telaSessoes,
    repintar: pintarSessao,
    avaliar: T.avaliarSessao,
    registrar: registrarSessao,
    tituloFim: 'Sessão explicada!'
  });
}

export function telaTanques() {
  listarCena(
    'tanque',
    '🪣 O tanque',
    subCena('o tanque cheio e as conexões ociosas'),
    T.TANQUES,
    abrirTanque,
    valor => { tanqueSessao = valor; }
  );
}

function abrirTanque(id) {
  abrirCenaLista(id, T.tanquePorId, cena => { tanqueSessao = cena; }, pintarTanque, telaTanques);
}

export function pintarTanque() {
  pintarCenaLista(tanqueSessao, {
    rota: 'tanque',
    aoLista: telaTanques,
    repintar: pintarTanque,
    avaliar: T.avaliarTanque,
    registrar: registrarTanque,
    tituloFim: 'Tanque explicado!'
  });
}

export let manualSessao = null;
export let verdeSessao = null;
export let certificadoSessao = null;
export let rebaseSessao = null;
export let consultaSessao = null;
export let replicaSessao = null;
export let ensaioSessao = null;
export let discoSessao = null;
export let paginaSessao = null;
export let squashSessao = null;
export let circuitoSessao = null;
export let jobSessao = null;
export let colheitaSessao = null;
export let sessaoFala = null;
export let tanqueSessao = null;
