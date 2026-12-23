// Cenas do trabalho e da rotina, do sistema à viagem.

import { registrarGestor, registrarFinal, registrarViagem, registrarLinha, registrarSlack, registrarSocial, registrarTermo, registrarSalario, registrarProjeto, registrarFalha, registrarMentoria, registrarSocorro, registrarPalestra, registrarDuvida, registrarSinal, registrarSistema, registrarCodigo, registrarColega, registrarModelo, registrarFuro, registrarRotina } from './game.js';
import { T } from './nucleo.js';
import { subCena, listarCena, abrirCenaLista, pintarCenaLista } from './motor-cenas.js';

export let gestorSessao = null;
export let finalSessao = null;
export let viagemSessao = null;
export let linhaSessao = null;
export let slackSessao = null;
export let socialSessao = null;
export let termoSessao = null;
export let salarioSessao = null;
export let projetoSessao = null;
export let falhaSessao = null;
export let mentoriaSessao = null;
export let socorroSessao = null;
export let palestraSessao = null;
export let duvidaSessao = null;
export let sinalSessao = null;
export let sistemaSessao = null;
export let codigoSessao = null;
export let colegaSessao = null;
export let modeloSessao = null;
export let furoSessao = null;
export let rotinaSessao = null;

export function telaSistemas() {
  listarCena(
    'sistema',
    '🏗️ Sistema',
    subCena('o pedido e o limite. Feed, escala e gargalo'),
    T.SISTEMAS,
    abrirSistema,
    valor => { sistemaSessao = valor; }
  );
}

function abrirSistema(id) {
  abrirCenaLista(id, T.sistemaPorId, cena => { sistemaSessao = cena; }, pintarSistema, telaSistemas);
}

export function pintarSistema() {
  pintarCenaLista(sistemaSessao, {
    rota: 'sistema',
    aoLista: telaSistemas,
    repintar: pintarSistema,
    avaliar: T.avaliarSistema,
    registrar: registrarSistema,
    tituloFim: 'Sistema desenhado!'
  });
}

export function telaCodigos() {
  listarCena(
    'codigo',
    '💻 Em voz alta',
    subCena('o que você pensa e o passo seguinte'),
    T.CODIGOS,
    abrirCodigo,
    valor => { codigoSessao = valor; }
  );
}

function abrirCodigo(id) {
  abrirCenaLista(id, T.codigoPorId, cena => { codigoSessao = cena; }, pintarCodigo, telaCodigos);
}

export function pintarCodigo() {
  pintarCenaLista(codigoSessao, {
    rota: 'codigo',
    aoLista: telaCodigos,
    repintar: pintarCodigo,
    avaliar: T.avaliarCodigo,
    registrar: registrarCodigo,
    tituloFim: 'Código falado!'
  });
}

export function telaColegas() {
  listarCena(
    'colega',
    '🤝 Outra área',
    subCena('o pedido e a oferta. Design, QA e produto'),
    T.COLEGAS,
    abrirColega,
    valor => { colegaSessao = valor; }
  );
}

function abrirColega(id) {
  abrirCenaLista(id, T.colegaPorId, cena => { colegaSessao = cena; }, pintarColega, telaColegas);
}

export function pintarColega() {
  pintarCenaLista(colegaSessao, {
    rota: 'colega',
    aoLista: telaColegas,
    repintar: pintarColega,
    avaliar: T.avaliarColega,
    registrar: registrarColega,
    tituloFim: 'Ajuda combinada!'
  });
}

export function telaModelos() {
  listarCena(
    'modelo',
    '🤖 Para leigos',
    subCena('a ideia e um exemplo. Prompt, alucinação e notas'),
    T.MODELOS,
    abrirModelo,
    valor => { modeloSessao = valor; }
  );
}

function abrirModelo(id) {
  abrirCenaLista(id, T.modeloPorId, cena => { modeloSessao = cena; }, pintarModelo, telaModelos);
}

export function pintarModelo() {
  pintarCenaLista(modeloSessao, {
    rota: 'modelo',
    aoLista: telaModelos,
    repintar: pintarModelo,
    avaliar: T.avaliarModelo,
    registrar: registrarModelo,
    tituloFim: 'Ideia explicada!'
  });
}

export function telaFuros() {
  listarCena(
    'furo',
    '🛡️ O furo',
    subCena('o aviso e o plano. CVE, patch e dependência'),
    T.FUROS,
    abrirFuro,
    valor => { furoSessao = valor; }
  );
}

function abrirFuro(id) {
  abrirCenaLista(id, T.furoPorId, cena => { furoSessao = cena; }, pintarFuro, telaFuros);
}

export function pintarFuro() {
  pintarCenaLista(furoSessao, {
    rota: 'furo',
    aoLista: telaFuros,
    repintar: pintarFuro,
    avaliar: T.avaliarFuro,
    registrar: registrarFuro,
    tituloFim: 'Furo fechado!'
  });
}

export function telaRotinas() {
  listarCena(
    'rotina',
    '🏠 Em casa',
    subCena('a casa e a família. Manhã, jantar e noite'),
    T.ROTINAS,
    abrirRotina,
    valor => { rotinaSessao = valor; }
  );
}

function abrirRotina(id) {
  abrirCenaLista(id, T.rotinaPorId, cena => { rotinaSessao = cena; }, pintarRotina, telaRotinas);
}

export function pintarRotina() {
  pintarCenaLista(rotinaSessao, {
    rota: 'rotina',
    aoLista: telaRotinas,
    repintar: pintarRotina,
    avaliar: T.avaliarRotina,
    registrar: registrarRotina,
    tituloFim: 'Casa contada!'
  });
}

export function telaPalestras() {
  listarCena(
    'palestra',
    '🎤 Palestra',
    subCena('a abertura, a troca de slide ou o convite às perguntas'),
    T.PALESTRAS,
    abrirPalestra,
    valor => { palestraSessao = valor; }
  );
}

function abrirPalestra(id) {
  abrirCenaLista(id, T.palestraPorId, cena => { palestraSessao = cena; }, pintarPalestra, telaPalestras);
}

export function pintarPalestra() {
  pintarCenaLista(palestraSessao, {
    rota: 'palestra',
    aoLista: telaPalestras,
    repintar: pintarPalestra,
    avaliar: T.avaliarPalestra,
    registrar: registrarPalestra,
    tituloFim: 'Palestra feita!'
  });
}

export function telaDuvidas() {
  listarCena(
    'duvida',
    '🙋 Sem a resposta',
    subCena('ganhe tempo e diga quando volta'),
    T.DUVIDAS,
    abrirDuvida,
    valor => { duvidaSessao = valor; }
  );
}

function abrirDuvida(id) {
  abrirCenaLista(id, T.duvidaPorId, cena => { duvidaSessao = cena; }, pintarDuvida, telaDuvidas);
}

export function pintarDuvida() {
  pintarCenaLista(duvidaSessao, {
    rota: 'duvida',
    aoLista: telaDuvidas,
    repintar: pintarDuvida,
    avaliar: T.avaliarDuvida,
    registrar: registrarDuvida,
    tituloFim: 'Resposta adiada!'
  });
}

export function telaSinais() {
  listarCena(
    'sinal',
    '📶 Sinal ruim',
    subCena('o que falhou na chamada e o que você pede'),
    T.SINAIS,
    abrirSinal,
    valor => { sinalSessao = valor; }
  );
}

function abrirSinal(id) {
  abrirCenaLista(id, T.sinalPorId, cena => { sinalSessao = cena; }, pintarSinal, telaSinais);
}

export function pintarSinal() {
  pintarCenaLista(sinalSessao, {
    rota: 'sinal',
    aoLista: telaSinais,
    repintar: pintarSinal,
    avaliar: T.avaliarSinal,
    registrar: registrarSinal,
    tituloFim: 'Chamada salva!'
  });
}

export function telaFalhas() {
  listarCena(
    'falha',
    '🛠️ Por que falhou',
    subCena('o que quebrou e a causa. Deploy, CI e permissão'),
    T.FALHAS,
    abrirFalha,
    valor => { falhaSessao = valor; }
  );
}

function abrirFalha(id) {
  abrirCenaLista(id, T.falhaPorId, cena => { falhaSessao = cena; }, pintarFalha, telaFalhas);
}

export function pintarFalha() {
  pintarCenaLista(falhaSessao, {
    rota: 'falha',
    aoLista: telaFalhas,
    repintar: pintarFalha,
    avaliar: T.avaliarFalha,
    registrar: registrarFalha,
    tituloFim: 'Causa dita!'
  });
}

export function telaMentorias() {
  listarCena(
    'mentoria',
    '🌱 Mentoria',
    subCena('a dica e a ideia por trás'),
    T.MENTORIAS,
    abrirMentoria,
    valor => { mentoriaSessao = valor; }
  );
}

function abrirMentoria(id) {
  abrirCenaLista(id, T.mentoriaPorId, cena => { mentoriaSessao = cena; }, pintarMentoria, telaMentorias);
}

export function pintarMentoria() {
  pintarCenaLista(mentoriaSessao, {
    rota: 'mentoria',
    aoLista: telaMentorias,
    repintar: pintarMentoria,
    avaliar: T.avaliarMentoria,
    registrar: registrarMentoria,
    tituloFim: 'Dica dada!'
  });
}

export function telaSocorros() {
  listarCena(
    'socorro',
    '🩺 No exterior',
    subCena('o pedido e o detalhe. Farmácia, médico e emergência'),
    T.SOCORROS,
    abrirSocorro,
    valor => { socorroSessao = valor; }
  );
}

function abrirSocorro(id) {
  abrirCenaLista(id, T.socorroPorId, cena => { socorroSessao = cena; }, pintarSocorro, telaSocorros);
}

export function pintarSocorro() {
  pintarCenaLista(socorroSessao, {
    rota: 'socorro',
    aoLista: telaSocorros,
    repintar: pintarSocorro,
    avaliar: T.avaliarSocorro,
    registrar: registrarSocorro,
    tituloFim: 'Socorro dito!'
  });
}

export function telaSalarios() {
  listarCena(
    'salario',
    '💰 Salário',
    subCena('o pedido e a troca. Faixa, plano de saúde e ações'),
    T.SALARIOS,
    abrirSalario,
    valor => { salarioSessao = valor; }
  );
}

function abrirSalario(id) {
  abrirCenaLista(id, T.salarioPorId, cena => { salarioSessao = cena; }, pintarSalario, telaSalarios);
}

export function pintarSalario() {
  pintarCenaLista(salarioSessao, {
    rota: 'salario',
    aoLista: telaSalarios,
    repintar: pintarSalario,
    avaliar: T.avaliarSalario,
    registrar: registrarSalario,
    tituloFim: 'Oferta falada!'
  });
}

export function telaProjetos() {
  listarCena(
    'projeto',
    '🧰 Portfólio',
    'Três falas: o problema, a stack e o resultado. A frase modelo só aparece depois.',
    T.PROJETOS,
    abrirProjeto,
    valor => { projetoSessao = valor; }
  );
}

function abrirProjeto(id) {
  abrirCenaLista(id, T.projetoPorId, cena => { projetoSessao = cena; }, pintarProjeto, telaProjetos);
}

export function pintarProjeto() {
  pintarCenaLista(projetoSessao, {
    rota: 'projeto',
    aoLista: telaProjetos,
    repintar: pintarProjeto,
    avaliar: T.avaliarProjeto,
    registrar: registrarProjeto,
    tituloFim: 'Projeto contado!'
  });
}

export function telaLinhas() {
  listarCena(
    'linha',
    '💻 Linha a linha',
    subCena('o que a linha faz e o nome. Loop, callback, null check e edge case'),
    T.LINHAS,
    abrirLinha,
    valor => { linhaSessao = valor; }
  );
}

function abrirLinha(id) {
  abrirCenaLista(id, T.linhaPorId, cena => { linhaSessao = cena; }, pintarLinha, telaLinhas);
}

export function pintarLinha() {
  pintarCenaLista(linhaSessao, {
    rota: 'linha',
    aoLista: telaLinhas,
    repintar: pintarLinha,
    avaliar: T.avaliarLinha,
    registrar: registrarLinha,
    tituloFim: 'Linha dita!'
  });
}

export function telaSlacks() {
  listarCena(
    'slack',
    '💬 Slack',
    'Duas falas curtas. Você escreve ou fala. Pedir review ou avisar atraso. A frase modelo só aparece depois.',
    T.SLACKS,
    abrirSlack,
    valor => { slackSessao = valor; }
  );
}

function abrirSlack(id) {
  abrirCenaLista(id, T.slackPorId, cena => { slackSessao = cena; }, pintarSlack, telaSlacks);
}

export function pintarSlack() {
  pintarCenaLista(slackSessao, {
    rota: 'slack',
    aoLista: telaSlacks,
    repintar: pintarSlack,
    avaliar: T.avaliarSlack,
    registrar: registrarSlack,
    tituloFim: 'Recado enviado!'
  });
}

export function telaSociais() {
  listarCena(
    'social',
    '🍻 Happy hour',
    subCena('o papo e um detalhe. Happy hour, hobby e o Brasil'),
    T.SOCIAIS,
    abrirSocial,
    valor => { socialSessao = valor; }
  );
}

function abrirSocial(id) {
  abrirCenaLista(id, T.socialPorId, cena => { socialSessao = cena; }, pintarSocial, telaSociais);
}

export function pintarSocial() {
  pintarCenaLista(socialSessao, {
    rota: 'social',
    aoLista: telaSociais,
    repintar: pintarSocial,
    avaliar: T.avaliarSocial,
    registrar: registrarSocial,
    tituloFim: 'Papo feito!'
  });
}

export function telaTermos() {
  listarCena(
    'termo',
    '🔤 Termos técnicos',
    subCena('o som e uma frase. Cache, queue, SQL, GUI, height e width'),
    T.TERMOS,
    abrirTermo,
    valor => { termoSessao = valor; }
  );
}

function abrirTermo(id) {
  abrirCenaLista(id, T.termoPorId, cena => { termoSessao = cena; }, pintarTermo, telaTermos);
}

export function pintarTermo() {
  pintarCenaLista(termoSessao, {
    rota: 'termo',
    aoLista: telaTermos,
    repintar: pintarTermo,
    avaliar: T.avaliarTermo,
    registrar: registrarTermo,
    tituloFim: 'Som dito!'
  });
}

export function telaGestores() {
  listarCena(
    'gestor',
    '🗣️ Feedback 1:1',
    'Duas falas com o gestor: ouça o ponto e devolva um pedido. A frase modelo só aparece depois.',
    T.GESTORES,
    abrirGestor,
    valor => { gestorSessao = valor; }
  );
}

function abrirGestor(id) {
  abrirCenaLista(id, T.gestorPorId, cena => { gestorSessao = cena; }, pintarGestor, telaGestores);
}

export function pintarGestor() {
  pintarCenaLista(gestorSessao, {
    rota: 'gestor',
    aoLista: telaGestores,
    repintar: pintarGestor,
    avaliar: T.avaliarGestor,
    registrar: registrarGestor,
    tituloFim: 'Feedback feito!'
  });
}

export function telaFinais() {
  listarCena(
    'final',
    '❓ Pergunta final',
    'Duas falas no fim da entrevista: a pergunta e um detalhe. A frase modelo só aparece depois.',
    T.FINAIS,
    abrirFinal,
    valor => { finalSessao = valor; }
  );
}

function abrirFinal(id) {
  abrirCenaLista(id, T.finalPorId, cena => { finalSessao = cena; }, pintarFinal, telaFinais);
}

export function pintarFinal() {
  pintarCenaLista(finalSessao, {
    rota: 'final',
    aoLista: telaFinais,
    repintar: pintarFinal,
    avaliar: T.avaliarFinal,
    registrar: registrarFinal,
    tituloFim: 'Pergunta feita!'
  });
}

export function telaViagens() {
  listarCena(
    'viagem',
    '🛫 Viagem a trabalho',
    subCena('a situação e o pedido. Conexão, imigração ou táxi'),
    T.VIAGENS,
    abrirViagem,
    valor => { viagemSessao = valor; }
  );
}

function abrirViagem(id) {
  abrirCenaLista(id, T.viagemPorId, cena => { viagemSessao = cena; }, pintarViagem, telaViagens);
}

export function pintarViagem() {
  pintarCenaLista(viagemSessao, {
    rota: 'viagem',
    aoLista: telaViagens,
    repintar: pintarViagem,
    avaliar: T.avaliarViagem,
    registrar: registrarViagem,
    tituloFim: 'Viagem feita!'
  });
}
