import './armazem.js';
import { registrarEvento, registrarAberturaDoDia } from './metricas.js';
import { ativarSync, mesclarDeOutraAba, limparEstadoMemoria, tentarReenviar, observarPendencia, enfileirarMudanca, syncLigado } from './game.js';
import { destravarAudio, aoCarregarVozes } from './audio.js';
import { nuvemConfigurada, sessaoAtual, aoMudarAuth } from './nuvem.js';
import { modoDebug, contextoDoLog } from './erros.js';
import { mostrarResultado, usuarioEmail, telaAtiva, syncPendente, geracaoAuth, TELAS_POR_NOME, aoVoltarDoNavegador, pintarBarraDoSistema, definirDesafioAtivo, definirAvisoPendente, definirAuthCarregando, definirSemRede, definirPedidoInstalar, definirSyncPendente, definirGeracaoAuth, definirUsuarioEmail } from './nucleo.js';
import { telaPrivacidade, telaNovidades, registrarServiceWorker, telaDebug, avisarMetricas } from './telas-sistema.js';
import { telaVocabulario, atualizarItensExtras, telaDicionario } from './telas-dicionario.js';
import { lerDesafio } from './telas-resultado.js';
import { telaLogin, erroNaUrl, checarGoogle, aposLogin, finalizarAuth, repintarTelaAtual } from './telas-conta.js';
import { telaPerfil, telaPontosFracos, repintarCartaoVoz, agendarLembrete, aplicarFonte } from './telas-perfil.js';
import { telaInicial, jaInstalado } from './telas-inicio.js';

document.addEventListener('pointerdown', destravarAudio, { once: true });

async function iniciar() {
  aplicarFonte(localStorage.getItem('gringolingo:fonte'));
  contextoDoLog(() => telaAtiva);
  // As telas de fala não estão aqui: elas chegam pelo mapa-treinos.js quando são pedidas.
  Object.assign(TELAS_POR_NOME, {
    inicial: telaInicial,
    perfil: telaPerfil,
    dicionario: telaDicionario,
    vocabulario: telaVocabulario,
    login: telaLogin,
    privacidade: telaPrivacidade,
    novidades: telaNovidades,
    debug: telaDebug,
    fracos: telaPontosFracos,
    resultado: () => (mostrarResultado ?? telaInicial)()
  });
  window.addEventListener('popstate', aoVoltarDoNavegador);
  definirDesafioAtivo(lerDesafio());
  definirAvisoPendente(nuvemConfigurada ? erroNaUrl() : null);
  definirAuthCarregando(nuvemConfigurada);
  if (modoDebug()) {
    telaDebug();
    return;
  }
  telaInicial();
  registrarServiceWorker();
  pintarBarraDoSistema();
  registrarAberturaDoDia();
  avisarMetricas();
  atualizarItensExtras();
  window.addEventListener('appinstalled', () => registrarEvento('instalou'));
  agendarLembrete();
  aoCarregarVozes(() => {
    if (telaAtiva === 'perfil') repintarCartaoVoz();
  });
  const pintarStatus = () => {
    if (telaAtiva === 'inicial' || telaAtiva === 'conversa' || telaAtiva === 'perfil') repintarTelaAtual();
  };
  window.addEventListener('online', () => {
    if (navigator.onLine === false) return;
    definirSemRede(false);
    tentarReenviar();
    pintarStatus();
  });
  window.addEventListener('offline', () => {
    definirSemRede(true);
    if (syncLigado()) enfileirarMudanca();
    pintarStatus();
  });
  window.addEventListener('beforeinstallprompt', evento => {
    evento.preventDefault();
    definirPedidoInstalar(evento);
    if (telaAtiva === 'inicial' && !jaInstalado()) telaInicial();
  });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) tentarReenviar();
  });
  window.addEventListener('focus', () => {
    tentarReenviar();
  });
  observarPendencia(pendente => {
    if (syncPendente === pendente) return;
    definirSyncPendente(pendente);
    pintarStatus();
  });
  if (!nuvemConfigurada) return;
  checarGoogle();
  try {
    window.addEventListener('storage', e => {
      if (e.key !== 'gringolingo') return;
      if (e.newValue === null) {
        definirGeracaoAuth(geracaoAuth + 1);
        limparEstadoMemoria();
        ativarSync(false);
        definirUsuarioEmail(null);
        definirSyncPendente(false);
        definirAuthCarregando(false);
        repintarTelaAtual();
        return;
      }
      try {
        if (mesclarDeOutraAba(e.newValue)) {
          atualizarItensExtras();
          if (telaAtiva === 'inicial' || telaAtiva === 'perfil') repintarTelaAtual();
        }
      } catch {}
    });
    await aoMudarAuth(evento => {
      if (evento === 'SIGNED_OUT' && usuarioEmail) {
        definirGeracaoAuth(geracaoAuth + 1);
        definirUsuarioEmail(null);
        ativarSync(false);
        definirSyncPendente(false);
        definirAuthCarregando(false);
        repintarTelaAtual();
      }
    });
    const s = await sessaoAtual();
    if (s) {
      await aposLogin(false);
      return;
    }
  } catch {}
  definirAuthCarregando(false);
  finalizarAuth(false);
}

iniciar();
