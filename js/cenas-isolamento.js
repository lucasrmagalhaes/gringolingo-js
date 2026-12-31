// Cenas de isolamento e sidecar, do floco ao general.

import { registrarFloco, registrarEpoca, registrarVetor, registrarSujeira, registrarInstantaneo, registrarSerial, registrarFome, registrarInversao, registrarIdade, registrarSidecar, registrarEmbaixador, registrarAdaptador, registrarBizantino, registrarParticao, registrarGeneral } from './game.js';
import { FLOCOS, flocoPorId, avaliarFloco, EPOCAS, epocaPorId, avaliarEpoca, VETORES, vetorPorId, avaliarVetor } from './floco.js';
import { SUJEIRAS, sujeiraPorId, avaliarSujeira, INSTANTANEOS, instantaneoPorId, avaliarInstantaneo, SERIAIS, serialPorId, avaliarSerial } from './sujeira.js';
import { FOMES, fomePorId, avaliarFome, INVERSOES, inversaoPorId, avaliarInversao, IDADES, idadePorId, avaliarIdade } from './fome.js';
import { SIDECARS, sidecarPorId, avaliarSidecar, EMBAIXADORES, embaixadorPorId, avaliarEmbaixador, ADAPTADORES, adaptadorPorId, avaliarAdaptador } from './sidecar.js';
import { BIZANTINOS, bizantinoPorId, avaliarBizantino, PARTICOES, particaoPorId, avaliarParticao, GENERAIS, generalPorId, avaliarGeneral } from './bizantino.js';
import { subCena, listarCena, abrirCenaLista, pintarCenaLista } from './motor-cenas.js';

export function telaFlocos() {
  listarCena(
    'floco',
    '❄️ O floco',
    subCena('nasce e espera'),
    FLOCOS,
    abrirFloco,
    valor => { flocoSessao = valor; }
  );
}

function abrirFloco(id) {
  abrirCenaLista(id, flocoPorId, cena => { flocoSessao = cena; }, pintarFloco, telaFlocos);
}

export function pintarFloco() {
  pintarCenaLista(flocoSessao, {
    rota: 'floco',
    aoLista: telaFlocos,
    repintar: pintarFloco,
    avaliar: avaliarFloco,
    registrar: registrarFloco,
    tituloFim: 'Floco no alvo!'
  });
}

export function telaEpocas() {
  listarCena(
    'epoca',
    '🗓️ A época',
    subCena('sobe e segue'),
    EPOCAS,
    abrirEpoca,
    valor => { epocaSessao = valor; }
  );
}

function abrirEpoca(id) {
  abrirCenaLista(id, epocaPorId, cena => { epocaSessao = cena; }, pintarEpoca, telaEpocas);
}

export function pintarEpoca() {
  pintarCenaLista(epocaSessao, {
    rota: 'epoca',
    aoLista: telaEpocas,
    repintar: pintarEpoca,
    avaliar: avaliarEpoca,
    registrar: registrarEpoca,
    tituloFim: 'Época no alvo!'
  });
}

export function telaVetores() {
  listarCena(
    'vetor',
    '🧮 O vetor',
    subCena('anota e fecha'),
    VETORES,
    abrirVetor,
    valor => { vetorSessao = valor; }
  );
}

function abrirVetor(id) {
  abrirCenaLista(id, vetorPorId, cena => { vetorSessao = cena; }, pintarVetor, telaVetores);
}

export function pintarVetor() {
  pintarCenaLista(vetorSessao, {
    rota: 'vetor',
    aoLista: telaVetores,
    repintar: pintarVetor,
    avaliar: avaliarVetor,
    registrar: registrarVetor,
    tituloFim: 'Vetor no alvo!'
  });
}

export function telaSujeiras() {
  listarCena(
    'sujeira',
    '🫧 A sujeira',
    subCena('pega e espera'),
    SUJEIRAS,
    abrirSujeira,
    valor => { sujeiraSessao = valor; }
  );
}

function abrirSujeira(id) {
  abrirCenaLista(id, sujeiraPorId, cena => { sujeiraSessao = cena; }, pintarSujeira, telaSujeiras);
}

export function pintarSujeira() {
  pintarCenaLista(sujeiraSessao, {
    rota: 'sujeira',
    aoLista: telaSujeiras,
    repintar: pintarSujeira,
    avaliar: avaliarSujeira,
    registrar: registrarSujeira,
    tituloFim: 'Sujeira no alvo!'
  });
}

export function telaInstantaneos() {
  listarCena(
    'instantaneo',
    '📸 O instantâneo',
    subCena('congela e segue'),
    INSTANTANEOS,
    abrirInstantaneo,
    valor => { instantaneoSessao = valor; }
  );
}

function abrirInstantaneo(id) {
  abrirCenaLista(id, instantaneoPorId, cena => { instantaneoSessao = cena; }, pintarInstantaneo, telaInstantaneos);
}

export function pintarInstantaneo() {
  pintarCenaLista(instantaneoSessao, {
    rota: 'instantaneo',
    aoLista: telaInstantaneos,
    repintar: pintarInstantaneo,
    avaliar: avaliarInstantaneo,
    registrar: registrarInstantaneo,
    tituloFim: 'Instantâneo no alvo!'
  });
}

export function telaSeriais() {
  listarCena(
    'serial',
    '🔢 O serial',
    subCena('ordena e fecha'),
    SERIAIS,
    abrirSerial,
    valor => { serialSessao = valor; }
  );
}

function abrirSerial(id) {
  abrirCenaLista(id, serialPorId, cena => { serialSessao = cena; }, pintarSerial, telaSeriais);
}

export function pintarSerial() {
  pintarCenaLista(serialSessao, {
    rota: 'serial',
    aoLista: telaSeriais,
    repintar: pintarSerial,
    avaliar: avaliarSerial,
    registrar: registrarSerial,
    tituloFim: 'Serial no alvo!'
  });
}

export function telaFomes() {
  listarCena(
    'fome',
    '🍖 A fome',
    subCena('espera e segue'),
    FOMES,
    abrirFome,
    valor => { fomeSessao = valor; }
  );
}

function abrirFome(id) {
  abrirCenaLista(id, fomePorId, cena => { fomeSessao = cena; }, pintarFome, telaFomes);
}

export function pintarFome() {
  pintarCenaLista(fomeSessao, {
    rota: 'fome',
    aoLista: telaFomes,
    repintar: pintarFome,
    avaliar: avaliarFome,
    registrar: registrarFome,
    tituloFim: 'Fome no alvo!'
  });
}

export function telaInversoes() {
  listarCena(
    'inversao',
    '🔃 A inversão',
    subCena('segura e solta'),
    INVERSOES,
    abrirInversao,
    valor => { inversaoSessao = valor; }
  );
}

function abrirInversao(id) {
  abrirCenaLista(id, inversaoPorId, cena => { inversaoSessao = cena; }, pintarInversao, telaInversoes);
}

export function pintarInversao() {
  pintarCenaLista(inversaoSessao, {
    rota: 'inversao',
    aoLista: telaInversoes,
    repintar: pintarInversao,
    avaliar: avaliarInversao,
    registrar: registrarInversao,
    tituloFim: 'Inversão no alvo!'
  });
}

export function telaIdades() {
  listarCena(
    'idade',
    '🧓 A idade',
    subCena('sobe e fecha'),
    IDADES,
    abrirIdade,
    valor => { idadeSessao = valor; }
  );
}

function abrirIdade(id) {
  abrirCenaLista(id, idadePorId, cena => { idadeSessao = cena; }, pintarIdade, telaIdades);
}

export function pintarIdade() {
  pintarCenaLista(idadeSessao, {
    rota: 'idade',
    aoLista: telaIdades,
    repintar: pintarIdade,
    avaliar: avaliarIdade,
    registrar: registrarIdade,
    tituloFim: 'Idade no alvo!'
  });
}

export function telaSidecars() {
  listarCena(
    'sidecar',
    '🛵 O sidecar',
    subCena('acompanha e segue'),
    SIDECARS,
    abrirSidecar,
    valor => { sidecarSessao = valor; }
  );
}

function abrirSidecar(id) {
  abrirCenaLista(id, sidecarPorId, cena => { sidecarSessao = cena; }, pintarSidecar, telaSidecars);
}

export function pintarSidecar() {
  pintarCenaLista(sidecarSessao, {
    rota: 'sidecar',
    aoLista: telaSidecars,
    repintar: pintarSidecar,
    avaliar: avaliarSidecar,
    registrar: registrarSidecar,
    tituloFim: 'Sidecar no alvo!'
  });
}

export function telaEmbaixadores() {
  listarCena(
    'embaixador',
    '🌐 O embaixador',
    subCena('representa e segue'),
    EMBAIXADORES,
    abrirEmbaixador,
    valor => { embaixadorSessao = valor; }
  );
}

function abrirEmbaixador(id) {
  abrirCenaLista(id, embaixadorPorId, cena => { embaixadorSessao = cena; }, pintarEmbaixador, telaEmbaixadores);
}

export function pintarEmbaixador() {
  pintarCenaLista(embaixadorSessao, {
    rota: 'embaixador',
    aoLista: telaEmbaixadores,
    repintar: pintarEmbaixador,
    avaliar: avaliarEmbaixador,
    registrar: registrarEmbaixador,
    tituloFim: 'Embaixador no alvo!'
  });
}

export function telaAdaptadores() {
  listarCena(
    'adaptador',
    '🔌 O adaptador',
    subCena('traduz e fecha'),
    ADAPTADORES,
    abrirAdaptador,
    valor => { adaptadorSessao = valor; }
  );
}

function abrirAdaptador(id) {
  abrirCenaLista(id, adaptadorPorId, cena => { adaptadorSessao = cena; }, pintarAdaptador, telaAdaptadores);
}

export function pintarAdaptador() {
  pintarCenaLista(adaptadorSessao, {
    rota: 'adaptador',
    aoLista: telaAdaptadores,
    repintar: pintarAdaptador,
    avaliar: avaliarAdaptador,
    registrar: registrarAdaptador,
    tituloFim: 'Adaptador no alvo!'
  });
}

export function telaBizantinos() {
  listarCena(
    'bizantino',
    '🤥 O bizantino',
    subCena('mente e segue'),
    BIZANTINOS,
    abrirBizantino,
    valor => { bizantinoSessao = valor; }
  );
}

function abrirBizantino(id) {
  abrirCenaLista(id, bizantinoPorId, cena => { bizantinoSessao = cena; }, pintarBizantino, telaBizantinos);
}

export function pintarBizantino() {
  pintarCenaLista(bizantinoSessao, {
    rota: 'bizantino',
    aoLista: telaBizantinos,
    repintar: pintarBizantino,
    avaliar: avaliarBizantino,
    registrar: registrarBizantino,
    tituloFim: 'Bizantino no alvo!'
  });
}

export function telaParticoes() {
  listarCena(
    'particao',
    '🧱 A partição',
    subCena('divide e segue'),
    PARTICOES,
    abrirParticao,
    valor => { particaoSessao = valor; }
  );
}

function abrirParticao(id) {
  abrirCenaLista(id, particaoPorId, cena => { particaoSessao = cena; }, pintarParticao, telaParticoes);
}

export function pintarParticao() {
  pintarCenaLista(particaoSessao, {
    rota: 'particao',
    aoLista: telaParticoes,
    repintar: pintarParticao,
    avaliar: avaliarParticao,
    registrar: registrarParticao,
    tituloFim: 'Partição no alvo!'
  });
}

export function telaGenerais() {
  listarCena(
    'general',
    '⚔️ O general',
    subCena('avança e fecha'),
    GENERAIS,
    abrirGeneral,
    valor => { generalSessao = valor; }
  );
}

function abrirGeneral(id) {
  abrirCenaLista(id, generalPorId, cena => { generalSessao = cena; }, pintarGeneral, telaGenerais);
}

export function pintarGeneral() {
  pintarCenaLista(generalSessao, {
    rota: 'general',
    aoLista: telaGenerais,
    repintar: pintarGeneral,
    avaliar: avaliarGeneral,
    registrar: registrarGeneral,
    tituloFim: 'General no alvo!'
  });
}

export let flocoSessao = null;
export let epocaSessao = null;
export let vetorSessao = null;
export let sujeiraSessao = null;
export let instantaneoSessao = null;
export let serialSessao = null;
export let fomeSessao = null;
export let inversaoSessao = null;
export let idadeSessao = null;
export let sidecarSessao = null;
export let embaixadorSessao = null;
export let adaptadorSessao = null;
export let bizantinoSessao = null;
export let particaoSessao = null;
export let generalSessao = null;

export function telasDeIsolamento() {
  return {
    floco: telaFlocos,
    epoca: telaEpocas,
    vetor: telaVetores,
    sujeira: telaSujeiras,
    instantaneo: telaInstantaneos,
    serial: telaSeriais,
    fome: telaFomes,
    inversao: telaInversoes,
    idade: telaIdades,
    sidecar: telaSidecars,
    embaixador: telaEmbaixadores,
    adaptador: telaAdaptadores,
    bizantino: telaBizantinos,
    particao: telaParticoes,
    general: telaGenerais
  };
}

export function rotasDeIsolamento() {
  return {
    floco: () => (flocoSessao && !flocoSessao.concluido ? pintarFloco() : telaFlocos()),
    epoca: () => (epocaSessao && !epocaSessao.concluido ? pintarEpoca() : telaEpocas()),
    vetor: () => (vetorSessao && !vetorSessao.concluido ? pintarVetor() : telaVetores()),
    sujeira: () => (sujeiraSessao && !sujeiraSessao.concluido ? pintarSujeira() : telaSujeiras()),
    instantaneo: () => (instantaneoSessao && !instantaneoSessao.concluido ? pintarInstantaneo() : telaInstantaneos()),
    serial: () => (serialSessao && !serialSessao.concluido ? pintarSerial() : telaSeriais()),
    fome: () => (fomeSessao && !fomeSessao.concluido ? pintarFome() : telaFomes()),
    inversao: () => (inversaoSessao && !inversaoSessao.concluido ? pintarInversao() : telaInversoes()),
    idade: () => (idadeSessao && !idadeSessao.concluido ? pintarIdade() : telaIdades()),
    sidecar: () => (sidecarSessao && !sidecarSessao.concluido ? pintarSidecar() : telaSidecars()),
    embaixador: () => (embaixadorSessao && !embaixadorSessao.concluido ? pintarEmbaixador() : telaEmbaixadores()),
    adaptador: () => (adaptadorSessao && !adaptadorSessao.concluido ? pintarAdaptador() : telaAdaptadores()),
    bizantino: () => (bizantinoSessao && !bizantinoSessao.concluido ? pintarBizantino() : telaBizantinos()),
    particao: () => (particaoSessao && !particaoSessao.concluido ? pintarParticao() : telaParticoes()),
    general: () => (generalSessao && !generalSessao.concluido ? pintarGeneral() : telaGenerais())
  };
}
