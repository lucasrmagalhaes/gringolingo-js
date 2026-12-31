// Cenas do trabalho e da rotina, do sistema à viagem.

import { registrarGestor, registrarFinal, registrarViagem, registrarLinha, registrarSlack, registrarSocial, registrarTermo, registrarSalario, registrarProjeto, registrarFalha, registrarMentoria, registrarSocorro, registrarPalestra, registrarDuvida, registrarSinal, registrarSistema, registrarCodigo, registrarColega, registrarModelo, registrarFuro, registrarRotina } from './game.js';
import { SISTEMAS, sistemaPorId, avaliarSistema, CODIGOS, codigoPorId, avaliarCodigo, COLEGAS, colegaPorId, avaliarColega } from './banca.js';
import { MODELOS, modeloPorId, avaliarModelo, FUROS, furoPorId, avaliarFuro, ROTINAS, rotinaPorId, avaliarRotina } from './lar.js';
import { PALESTRAS, palestraPorId, avaliarPalestra, DUVIDAS, duvidaPorId, avaliarDuvida, SINAIS, sinalPorId, avaliarSinal } from './plateia.js';
import { FALHAS, falhaPorId, avaliarFalha, MENTORIAS, mentoriaPorId, avaliarMentoria, SOCORROS, socorroPorId, avaliarSocorro } from './guia.js';
import { SALARIOS, salarioPorId, avaliarSalario, PROJETOS, projetoPorId, avaliarProjeto } from './vaga.js';
import { LINHAS, linhaPorId, avaliarLinha, SLACKS, slackPorId, avaliarSlack, SOCIAIS, socialPorId, avaliarSocial, TERMOS, termoPorId, avaliarTermo } from './oficina.js';
import { GESTORES, gestorPorId, avaliarGestor, FINAIS, finalPorId, avaliarFinal, VIAGENS, viagemPorId, avaliarViagem } from './gestor.js';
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

export function telasDeCotidiano() {
  return {
    modelo: telaModelos,
    furo: telaFuros,
    colega: telaColegas,
    palestra: telaPalestras,
    duvida: telaDuvidas,
    sinal: telaSinais,
    falha: telaFalhas,
    mentoria: telaMentorias,
    linha: telaLinhas,
    slack: telaSlacks,
    gestor: telaGestores,
    sistema: telaSistemas,
    codigo: telaCodigos,
    salario: telaSalarios,
    projeto: telaProjetos,
    final: telaFinais,
    rotina: telaRotinas,
    socorro: telaSocorros,
    social: telaSociais,
    viagem: telaViagens,
    termo: telaTermos
  };
}

export function rotasDeCotidiano() {
  return {
    gestor: () => (gestorSessao && !gestorSessao.concluido ? pintarGestor() : telaGestores()),
    final: () => (finalSessao && !finalSessao.concluido ? pintarFinal() : telaFinais()),
    viagem: () => (viagemSessao && !viagemSessao.concluido ? pintarViagem() : telaViagens()),
    linha: () => (linhaSessao && !linhaSessao.concluido ? pintarLinha() : telaLinhas()),
    slack: () => (slackSessao && !slackSessao.concluido ? pintarSlack() : telaSlacks()),
    social: () => (socialSessao && !socialSessao.concluido ? pintarSocial() : telaSociais()),
    termo: () => (termoSessao && !termoSessao.concluido ? pintarTermo() : telaTermos()),
    salario: () => (salarioSessao && !salarioSessao.concluido ? pintarSalario() : telaSalarios()),
    projeto: () => (projetoSessao && !projetoSessao.concluido ? pintarProjeto() : telaProjetos()),
    falha: () => (falhaSessao && !falhaSessao.concluido ? pintarFalha() : telaFalhas()),
    mentoria: () => (mentoriaSessao && !mentoriaSessao.concluido ? pintarMentoria() : telaMentorias()),
    socorro: () => (socorroSessao && !socorroSessao.concluido ? pintarSocorro() : telaSocorros()),
    palestra: () => (palestraSessao && !palestraSessao.concluido ? pintarPalestra() : telaPalestras()),
    duvida: () => (duvidaSessao && !duvidaSessao.concluido ? pintarDuvida() : telaDuvidas()),
    sinal: () => (sinalSessao && !sinalSessao.concluido ? pintarSinal() : telaSinais()),
    sistema: () => (sistemaSessao && !sistemaSessao.concluido ? pintarSistema() : telaSistemas()),
    codigo: () => (codigoSessao && !codigoSessao.concluido ? pintarCodigo() : telaCodigos()),
    colega: () => (colegaSessao && !colegaSessao.concluido ? pintarColega() : telaColegas()),
    modelo: () => (modeloSessao && !modeloSessao.concluido ? pintarModelo() : telaModelos()),
    furo: () => (furoSessao && !furoSessao.concluido ? pintarFuro() : telaFuros()),
    rotina: () => (rotinaSessao && !rotinaSessao.concluido ? pintarRotina() : telaRotinas())
  };
}

export function telaSistemas() {
  listarCena(
    'sistema',
    '🏗️ Sistema',
    subCena('o pedido e o limite. Feed, escala e gargalo'),
    SISTEMAS,
    abrirSistema,
    valor => { sistemaSessao = valor; }
  );
}

function abrirSistema(id) {
  abrirCenaLista(id, sistemaPorId, cena => { sistemaSessao = cena; }, pintarSistema, telaSistemas);
}

export function pintarSistema() {
  pintarCenaLista(sistemaSessao, {
    rota: 'sistema',
    aoLista: telaSistemas,
    repintar: pintarSistema,
    avaliar: avaliarSistema,
    registrar: registrarSistema,
    tituloFim: 'Sistema desenhado!'
  });
}

export function telaCodigos() {
  listarCena(
    'codigo',
    '💻 Em voz alta',
    subCena('o que você pensa e o passo seguinte'),
    CODIGOS,
    abrirCodigo,
    valor => { codigoSessao = valor; }
  );
}

function abrirCodigo(id) {
  abrirCenaLista(id, codigoPorId, cena => { codigoSessao = cena; }, pintarCodigo, telaCodigos);
}

export function pintarCodigo() {
  pintarCenaLista(codigoSessao, {
    rota: 'codigo',
    aoLista: telaCodigos,
    repintar: pintarCodigo,
    avaliar: avaliarCodigo,
    registrar: registrarCodigo,
    tituloFim: 'Código falado!'
  });
}

export function telaColegas() {
  listarCena(
    'colega',
    '🤝 Outra área',
    subCena('o pedido e a oferta. Design, QA e produto'),
    COLEGAS,
    abrirColega,
    valor => { colegaSessao = valor; }
  );
}

function abrirColega(id) {
  abrirCenaLista(id, colegaPorId, cena => { colegaSessao = cena; }, pintarColega, telaColegas);
}

export function pintarColega() {
  pintarCenaLista(colegaSessao, {
    rota: 'colega',
    aoLista: telaColegas,
    repintar: pintarColega,
    avaliar: avaliarColega,
    registrar: registrarColega,
    tituloFim: 'Ajuda combinada!'
  });
}

export function telaModelos() {
  listarCena(
    'modelo',
    '🤖 Para leigos',
    subCena('a ideia e um exemplo. Prompt, alucinação e notas'),
    MODELOS,
    abrirModelo,
    valor => { modeloSessao = valor; }
  );
}

function abrirModelo(id) {
  abrirCenaLista(id, modeloPorId, cena => { modeloSessao = cena; }, pintarModelo, telaModelos);
}

export function pintarModelo() {
  pintarCenaLista(modeloSessao, {
    rota: 'modelo',
    aoLista: telaModelos,
    repintar: pintarModelo,
    avaliar: avaliarModelo,
    registrar: registrarModelo,
    tituloFim: 'Ideia explicada!'
  });
}

export function telaFuros() {
  listarCena(
    'furo',
    '🛡️ O furo',
    subCena('o aviso e o plano. CVE, patch e dependência'),
    FUROS,
    abrirFuro,
    valor => { furoSessao = valor; }
  );
}

function abrirFuro(id) {
  abrirCenaLista(id, furoPorId, cena => { furoSessao = cena; }, pintarFuro, telaFuros);
}

export function pintarFuro() {
  pintarCenaLista(furoSessao, {
    rota: 'furo',
    aoLista: telaFuros,
    repintar: pintarFuro,
    avaliar: avaliarFuro,
    registrar: registrarFuro,
    tituloFim: 'Furo fechado!'
  });
}

export function telaRotinas() {
  listarCena(
    'rotina',
    '🏠 Em casa',
    subCena('a casa e a família. Manhã, jantar e noite'),
    ROTINAS,
    abrirRotina,
    valor => { rotinaSessao = valor; }
  );
}

function abrirRotina(id) {
  abrirCenaLista(id, rotinaPorId, cena => { rotinaSessao = cena; }, pintarRotina, telaRotinas);
}

export function pintarRotina() {
  pintarCenaLista(rotinaSessao, {
    rota: 'rotina',
    aoLista: telaRotinas,
    repintar: pintarRotina,
    avaliar: avaliarRotina,
    registrar: registrarRotina,
    tituloFim: 'Casa contada!'
  });
}

export function telaPalestras() {
  listarCena(
    'palestra',
    '🎤 Palestra',
    subCena('a abertura, a troca de slide ou o convite às perguntas'),
    PALESTRAS,
    abrirPalestra,
    valor => { palestraSessao = valor; }
  );
}

function abrirPalestra(id) {
  abrirCenaLista(id, palestraPorId, cena => { palestraSessao = cena; }, pintarPalestra, telaPalestras);
}

export function pintarPalestra() {
  pintarCenaLista(palestraSessao, {
    rota: 'palestra',
    aoLista: telaPalestras,
    repintar: pintarPalestra,
    avaliar: avaliarPalestra,
    registrar: registrarPalestra,
    tituloFim: 'Palestra feita!'
  });
}

export function telaDuvidas() {
  listarCena(
    'duvida',
    '🙋 Sem a resposta',
    subCena('ganhe tempo e diga quando volta'),
    DUVIDAS,
    abrirDuvida,
    valor => { duvidaSessao = valor; }
  );
}

function abrirDuvida(id) {
  abrirCenaLista(id, duvidaPorId, cena => { duvidaSessao = cena; }, pintarDuvida, telaDuvidas);
}

export function pintarDuvida() {
  pintarCenaLista(duvidaSessao, {
    rota: 'duvida',
    aoLista: telaDuvidas,
    repintar: pintarDuvida,
    avaliar: avaliarDuvida,
    registrar: registrarDuvida,
    tituloFim: 'Resposta adiada!'
  });
}

export function telaSinais() {
  listarCena(
    'sinal',
    '📶 Sinal ruim',
    subCena('o que falhou na chamada e o que você pede'),
    SINAIS,
    abrirSinal,
    valor => { sinalSessao = valor; }
  );
}

function abrirSinal(id) {
  abrirCenaLista(id, sinalPorId, cena => { sinalSessao = cena; }, pintarSinal, telaSinais);
}

export function pintarSinal() {
  pintarCenaLista(sinalSessao, {
    rota: 'sinal',
    aoLista: telaSinais,
    repintar: pintarSinal,
    avaliar: avaliarSinal,
    registrar: registrarSinal,
    tituloFim: 'Chamada salva!'
  });
}

export function telaFalhas() {
  listarCena(
    'falha',
    '🛠️ Por que falhou',
    subCena('o que quebrou e a causa. Deploy, CI e permissão'),
    FALHAS,
    abrirFalha,
    valor => { falhaSessao = valor; }
  );
}

function abrirFalha(id) {
  abrirCenaLista(id, falhaPorId, cena => { falhaSessao = cena; }, pintarFalha, telaFalhas);
}

export function pintarFalha() {
  pintarCenaLista(falhaSessao, {
    rota: 'falha',
    aoLista: telaFalhas,
    repintar: pintarFalha,
    avaliar: avaliarFalha,
    registrar: registrarFalha,
    tituloFim: 'Causa dita!'
  });
}

export function telaMentorias() {
  listarCena(
    'mentoria',
    '🌱 Mentoria',
    subCena('a dica e a ideia por trás'),
    MENTORIAS,
    abrirMentoria,
    valor => { mentoriaSessao = valor; }
  );
}

function abrirMentoria(id) {
  abrirCenaLista(id, mentoriaPorId, cena => { mentoriaSessao = cena; }, pintarMentoria, telaMentorias);
}

export function pintarMentoria() {
  pintarCenaLista(mentoriaSessao, {
    rota: 'mentoria',
    aoLista: telaMentorias,
    repintar: pintarMentoria,
    avaliar: avaliarMentoria,
    registrar: registrarMentoria,
    tituloFim: 'Dica dada!'
  });
}

export function telaSocorros() {
  listarCena(
    'socorro',
    '🩺 No exterior',
    subCena('o pedido e o detalhe. Farmácia, médico e emergência'),
    SOCORROS,
    abrirSocorro,
    valor => { socorroSessao = valor; }
  );
}

function abrirSocorro(id) {
  abrirCenaLista(id, socorroPorId, cena => { socorroSessao = cena; }, pintarSocorro, telaSocorros);
}

export function pintarSocorro() {
  pintarCenaLista(socorroSessao, {
    rota: 'socorro',
    aoLista: telaSocorros,
    repintar: pintarSocorro,
    avaliar: avaliarSocorro,
    registrar: registrarSocorro,
    tituloFim: 'Socorro dito!'
  });
}

export function telaSalarios() {
  listarCena(
    'salario',
    '💰 Salário',
    subCena('o pedido e a troca. Faixa, plano de saúde e ações'),
    SALARIOS,
    abrirSalario,
    valor => { salarioSessao = valor; }
  );
}

function abrirSalario(id) {
  abrirCenaLista(id, salarioPorId, cena => { salarioSessao = cena; }, pintarSalario, telaSalarios);
}

export function pintarSalario() {
  pintarCenaLista(salarioSessao, {
    rota: 'salario',
    aoLista: telaSalarios,
    repintar: pintarSalario,
    avaliar: avaliarSalario,
    registrar: registrarSalario,
    tituloFim: 'Oferta falada!'
  });
}

export function telaProjetos() {
  listarCena(
    'projeto',
    '🧰 Portfólio',
    'Três falas: o problema, a stack e o resultado. A frase modelo só aparece depois.',
    PROJETOS,
    abrirProjeto,
    valor => { projetoSessao = valor; }
  );
}

function abrirProjeto(id) {
  abrirCenaLista(id, projetoPorId, cena => { projetoSessao = cena; }, pintarProjeto, telaProjetos);
}

export function pintarProjeto() {
  pintarCenaLista(projetoSessao, {
    rota: 'projeto',
    aoLista: telaProjetos,
    repintar: pintarProjeto,
    avaliar: avaliarProjeto,
    registrar: registrarProjeto,
    tituloFim: 'Projeto contado!'
  });
}

export function telaLinhas() {
  listarCena(
    'linha',
    '💻 Linha a linha',
    subCena('o que a linha faz e o nome. Loop, callback, null check e edge case'),
    LINHAS,
    abrirLinha,
    valor => { linhaSessao = valor; }
  );
}

function abrirLinha(id) {
  abrirCenaLista(id, linhaPorId, cena => { linhaSessao = cena; }, pintarLinha, telaLinhas);
}

export function pintarLinha() {
  pintarCenaLista(linhaSessao, {
    rota: 'linha',
    aoLista: telaLinhas,
    repintar: pintarLinha,
    avaliar: avaliarLinha,
    registrar: registrarLinha,
    tituloFim: 'Linha dita!'
  });
}

export function telaSlacks() {
  listarCena(
    'slack',
    '💬 Slack',
    'Duas falas curtas. Você escreve ou fala. Pedir review ou avisar atraso. A frase modelo só aparece depois.',
    SLACKS,
    abrirSlack,
    valor => { slackSessao = valor; }
  );
}

function abrirSlack(id) {
  abrirCenaLista(id, slackPorId, cena => { slackSessao = cena; }, pintarSlack, telaSlacks);
}

export function pintarSlack() {
  pintarCenaLista(slackSessao, {
    rota: 'slack',
    aoLista: telaSlacks,
    repintar: pintarSlack,
    avaliar: avaliarSlack,
    registrar: registrarSlack,
    tituloFim: 'Recado enviado!'
  });
}

export function telaSociais() {
  listarCena(
    'social',
    '🍻 Happy hour',
    subCena('o papo e um detalhe. Happy hour, hobby e o Brasil'),
    SOCIAIS,
    abrirSocial,
    valor => { socialSessao = valor; }
  );
}

function abrirSocial(id) {
  abrirCenaLista(id, socialPorId, cena => { socialSessao = cena; }, pintarSocial, telaSociais);
}

export function pintarSocial() {
  pintarCenaLista(socialSessao, {
    rota: 'social',
    aoLista: telaSociais,
    repintar: pintarSocial,
    avaliar: avaliarSocial,
    registrar: registrarSocial,
    tituloFim: 'Papo feito!'
  });
}

export function telaTermos() {
  listarCena(
    'termo',
    '🔤 Termos técnicos',
    subCena('o som e uma frase. Cache, queue, SQL, GUI, height e width'),
    TERMOS,
    abrirTermo,
    valor => { termoSessao = valor; }
  );
}

function abrirTermo(id) {
  abrirCenaLista(id, termoPorId, cena => { termoSessao = cena; }, pintarTermo, telaTermos);
}

export function pintarTermo() {
  pintarCenaLista(termoSessao, {
    rota: 'termo',
    aoLista: telaTermos,
    repintar: pintarTermo,
    avaliar: avaliarTermo,
    registrar: registrarTermo,
    tituloFim: 'Som dito!'
  });
}

export function telaGestores() {
  listarCena(
    'gestor',
    '🗣️ Feedback 1:1',
    'Duas falas com o gestor: ouça o ponto e devolva um pedido. A frase modelo só aparece depois.',
    GESTORES,
    abrirGestor,
    valor => { gestorSessao = valor; }
  );
}

function abrirGestor(id) {
  abrirCenaLista(id, gestorPorId, cena => { gestorSessao = cena; }, pintarGestor, telaGestores);
}

export function pintarGestor() {
  pintarCenaLista(gestorSessao, {
    rota: 'gestor',
    aoLista: telaGestores,
    repintar: pintarGestor,
    avaliar: avaliarGestor,
    registrar: registrarGestor,
    tituloFim: 'Feedback feito!'
  });
}

export function telaFinais() {
  listarCena(
    'final',
    '❓ Pergunta final',
    'Duas falas no fim da entrevista: a pergunta e um detalhe. A frase modelo só aparece depois.',
    FINAIS,
    abrirFinal,
    valor => { finalSessao = valor; }
  );
}

function abrirFinal(id) {
  abrirCenaLista(id, finalPorId, cena => { finalSessao = cena; }, pintarFinal, telaFinais);
}

export function pintarFinal() {
  pintarCenaLista(finalSessao, {
    rota: 'final',
    aoLista: telaFinais,
    repintar: pintarFinal,
    avaliar: avaliarFinal,
    registrar: registrarFinal,
    tituloFim: 'Pergunta feita!'
  });
}

export function telaViagens() {
  listarCena(
    'viagem',
    '🛫 Viagem a trabalho',
    subCena('a situação e o pedido. Conexão, imigração ou táxi'),
    VIAGENS,
    abrirViagem,
    valor => { viagemSessao = valor; }
  );
}

function abrirViagem(id) {
  abrirCenaLista(id, viagemPorId, cena => { viagemSessao = cena; }, pintarViagem, telaViagens);
}

export function pintarViagem() {
  pintarCenaLista(viagemSessao, {
    rota: 'viagem',
    aoLista: telaViagens,
    repintar: pintarViagem,
    avaliar: avaliarViagem,
    registrar: registrarViagem,
    tituloFim: 'Viagem feita!'
  });
}
