// Cenas de isolamento e sidecar, do floco ao general.

import { registrarFloco, registrarEpoca, registrarVetor, registrarSujeira, registrarInstantaneo, registrarSerial, registrarFome, registrarInversao, registrarIdade, registrarSidecar, registrarEmbaixador, registrarAdaptador, registrarBizantino, registrarParticao, registrarGeneral } from './game.js';
import { T } from './nucleo.js';
import { subCena, listarCena, abrirCenaLista, pintarCenaLista } from './motor-cenas.js';

export function telaFlocos() {
  listarCena(
    'floco',
    '❄️ O floco',
    subCena('nasce e espera'),
    T.FLOCOS,
    abrirFloco,
    valor => { flocoSessao = valor; }
  );
}

function abrirFloco(id) {
  abrirCenaLista(id, T.flocoPorId, cena => { flocoSessao = cena; }, pintarFloco, telaFlocos);
}

export function pintarFloco() {
  pintarCenaLista(flocoSessao, {
    rota: 'floco',
    aoLista: telaFlocos,
    repintar: pintarFloco,
    avaliar: T.avaliarFloco,
    registrar: registrarFloco,
    tituloFim: 'Floco no alvo!'
  });
}

export function telaEpocas() {
  listarCena(
    'epoca',
    '🗓️ A época',
    subCena('sobe e segue'),
    T.EPOCAS,
    abrirEpoca,
    valor => { epocaSessao = valor; }
  );
}

function abrirEpoca(id) {
  abrirCenaLista(id, T.epocaPorId, cena => { epocaSessao = cena; }, pintarEpoca, telaEpocas);
}

export function pintarEpoca() {
  pintarCenaLista(epocaSessao, {
    rota: 'epoca',
    aoLista: telaEpocas,
    repintar: pintarEpoca,
    avaliar: T.avaliarEpoca,
    registrar: registrarEpoca,
    tituloFim: 'Época no alvo!'
  });
}

export function telaVetores() {
  listarCena(
    'vetor',
    '🧮 O vetor',
    subCena('anota e fecha'),
    T.VETORES,
    abrirVetor,
    valor => { vetorSessao = valor; }
  );
}

function abrirVetor(id) {
  abrirCenaLista(id, T.vetorPorId, cena => { vetorSessao = cena; }, pintarVetor, telaVetores);
}

export function pintarVetor() {
  pintarCenaLista(vetorSessao, {
    rota: 'vetor',
    aoLista: telaVetores,
    repintar: pintarVetor,
    avaliar: T.avaliarVetor,
    registrar: registrarVetor,
    tituloFim: 'Vetor no alvo!'
  });
}

export function telaSujeiras() {
  listarCena(
    'sujeira',
    '🫧 A sujeira',
    subCena('pega e espera'),
    T.SUJEIRAS,
    abrirSujeira,
    valor => { sujeiraSessao = valor; }
  );
}

function abrirSujeira(id) {
  abrirCenaLista(id, T.sujeiraPorId, cena => { sujeiraSessao = cena; }, pintarSujeira, telaSujeiras);
}

export function pintarSujeira() {
  pintarCenaLista(sujeiraSessao, {
    rota: 'sujeira',
    aoLista: telaSujeiras,
    repintar: pintarSujeira,
    avaliar: T.avaliarSujeira,
    registrar: registrarSujeira,
    tituloFim: 'Sujeira no alvo!'
  });
}

export function telaInstantaneos() {
  listarCena(
    'instantaneo',
    '📸 O instantâneo',
    subCena('congela e segue'),
    T.INSTANTANEOS,
    abrirInstantaneo,
    valor => { instantaneoSessao = valor; }
  );
}

function abrirInstantaneo(id) {
  abrirCenaLista(id, T.instantaneoPorId, cena => { instantaneoSessao = cena; }, pintarInstantaneo, telaInstantaneos);
}

export function pintarInstantaneo() {
  pintarCenaLista(instantaneoSessao, {
    rota: 'instantaneo',
    aoLista: telaInstantaneos,
    repintar: pintarInstantaneo,
    avaliar: T.avaliarInstantaneo,
    registrar: registrarInstantaneo,
    tituloFim: 'Instantâneo no alvo!'
  });
}

export function telaSeriais() {
  listarCena(
    'serial',
    '🔢 O serial',
    subCena('ordena e fecha'),
    T.SERIAIS,
    abrirSerial,
    valor => { serialSessao = valor; }
  );
}

function abrirSerial(id) {
  abrirCenaLista(id, T.serialPorId, cena => { serialSessao = cena; }, pintarSerial, telaSeriais);
}

export function pintarSerial() {
  pintarCenaLista(serialSessao, {
    rota: 'serial',
    aoLista: telaSeriais,
    repintar: pintarSerial,
    avaliar: T.avaliarSerial,
    registrar: registrarSerial,
    tituloFim: 'Serial no alvo!'
  });
}

export function telaFomes() {
  listarCena(
    'fome',
    '🍖 A fome',
    subCena('espera e segue'),
    T.FOMES,
    abrirFome,
    valor => { fomeSessao = valor; }
  );
}

function abrirFome(id) {
  abrirCenaLista(id, T.fomePorId, cena => { fomeSessao = cena; }, pintarFome, telaFomes);
}

export function pintarFome() {
  pintarCenaLista(fomeSessao, {
    rota: 'fome',
    aoLista: telaFomes,
    repintar: pintarFome,
    avaliar: T.avaliarFome,
    registrar: registrarFome,
    tituloFim: 'Fome no alvo!'
  });
}

export function telaInversoes() {
  listarCena(
    'inversao',
    '🔃 A inversão',
    subCena('segura e solta'),
    T.INVERSOES,
    abrirInversao,
    valor => { inversaoSessao = valor; }
  );
}

function abrirInversao(id) {
  abrirCenaLista(id, T.inversaoPorId, cena => { inversaoSessao = cena; }, pintarInversao, telaInversoes);
}

export function pintarInversao() {
  pintarCenaLista(inversaoSessao, {
    rota: 'inversao',
    aoLista: telaInversoes,
    repintar: pintarInversao,
    avaliar: T.avaliarInversao,
    registrar: registrarInversao,
    tituloFim: 'Inversão no alvo!'
  });
}

export function telaIdades() {
  listarCena(
    'idade',
    '🧓 A idade',
    subCena('sobe e fecha'),
    T.IDADES,
    abrirIdade,
    valor => { idadeSessao = valor; }
  );
}

function abrirIdade(id) {
  abrirCenaLista(id, T.idadePorId, cena => { idadeSessao = cena; }, pintarIdade, telaIdades);
}

export function pintarIdade() {
  pintarCenaLista(idadeSessao, {
    rota: 'idade',
    aoLista: telaIdades,
    repintar: pintarIdade,
    avaliar: T.avaliarIdade,
    registrar: registrarIdade,
    tituloFim: 'Idade no alvo!'
  });
}

export function telaSidecars() {
  listarCena(
    'sidecar',
    '🛵 O sidecar',
    subCena('acompanha e segue'),
    T.SIDECARS,
    abrirSidecar,
    valor => { sidecarSessao = valor; }
  );
}

function abrirSidecar(id) {
  abrirCenaLista(id, T.sidecarPorId, cena => { sidecarSessao = cena; }, pintarSidecar, telaSidecars);
}

export function pintarSidecar() {
  pintarCenaLista(sidecarSessao, {
    rota: 'sidecar',
    aoLista: telaSidecars,
    repintar: pintarSidecar,
    avaliar: T.avaliarSidecar,
    registrar: registrarSidecar,
    tituloFim: 'Sidecar no alvo!'
  });
}

export function telaEmbaixadores() {
  listarCena(
    'embaixador',
    '🌐 O embaixador',
    subCena('representa e segue'),
    T.EMBAIXADORES,
    abrirEmbaixador,
    valor => { embaixadorSessao = valor; }
  );
}

function abrirEmbaixador(id) {
  abrirCenaLista(id, T.embaixadorPorId, cena => { embaixadorSessao = cena; }, pintarEmbaixador, telaEmbaixadores);
}

export function pintarEmbaixador() {
  pintarCenaLista(embaixadorSessao, {
    rota: 'embaixador',
    aoLista: telaEmbaixadores,
    repintar: pintarEmbaixador,
    avaliar: T.avaliarEmbaixador,
    registrar: registrarEmbaixador,
    tituloFim: 'Embaixador no alvo!'
  });
}

export function telaAdaptadores() {
  listarCena(
    'adaptador',
    '🔌 O adaptador',
    subCena('traduz e fecha'),
    T.ADAPTADORES,
    abrirAdaptador,
    valor => { adaptadorSessao = valor; }
  );
}

function abrirAdaptador(id) {
  abrirCenaLista(id, T.adaptadorPorId, cena => { adaptadorSessao = cena; }, pintarAdaptador, telaAdaptadores);
}

export function pintarAdaptador() {
  pintarCenaLista(adaptadorSessao, {
    rota: 'adaptador',
    aoLista: telaAdaptadores,
    repintar: pintarAdaptador,
    avaliar: T.avaliarAdaptador,
    registrar: registrarAdaptador,
    tituloFim: 'Adaptador no alvo!'
  });
}

export function telaBizantinos() {
  listarCena(
    'bizantino',
    '🤥 O bizantino',
    subCena('mente e segue'),
    T.BIZANTINOS,
    abrirBizantino,
    valor => { bizantinoSessao = valor; }
  );
}

function abrirBizantino(id) {
  abrirCenaLista(id, T.bizantinoPorId, cena => { bizantinoSessao = cena; }, pintarBizantino, telaBizantinos);
}

export function pintarBizantino() {
  pintarCenaLista(bizantinoSessao, {
    rota: 'bizantino',
    aoLista: telaBizantinos,
    repintar: pintarBizantino,
    avaliar: T.avaliarBizantino,
    registrar: registrarBizantino,
    tituloFim: 'Bizantino no alvo!'
  });
}

export function telaParticoes() {
  listarCena(
    'particao',
    '🧱 A partição',
    subCena('divide e segue'),
    T.PARTICOES,
    abrirParticao,
    valor => { particaoSessao = valor; }
  );
}

function abrirParticao(id) {
  abrirCenaLista(id, T.particaoPorId, cena => { particaoSessao = cena; }, pintarParticao, telaParticoes);
}

export function pintarParticao() {
  pintarCenaLista(particaoSessao, {
    rota: 'particao',
    aoLista: telaParticoes,
    repintar: pintarParticao,
    avaliar: T.avaliarParticao,
    registrar: registrarParticao,
    tituloFim: 'Partição no alvo!'
  });
}

export function telaGenerais() {
  listarCena(
    'general',
    '⚔️ O general',
    subCena('avança e fecha'),
    T.GENERAIS,
    abrirGeneral,
    valor => { generalSessao = valor; }
  );
}

function abrirGeneral(id) {
  abrirCenaLista(id, T.generalPorId, cena => { generalSessao = cena; }, pintarGeneral, telaGenerais);
}

export function pintarGeneral() {
  pintarCenaLista(generalSessao, {
    rota: 'general',
    aoLista: telaGenerais,
    repintar: pintarGeneral,
    avaliar: T.avaliarGeneral,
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
