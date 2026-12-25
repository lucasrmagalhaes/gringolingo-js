// Login, Google, sincronização e o cartão da conta.

import { mascote } from './mascote.js';
import { ativarSync, mesclarEstado, resetarEstado, contaLocal, definirContaLocal, enviarAgora, tentarReenviar, motivoPendencia, statusDaSync, enfileirarMudanca } from './game.js';
import { h } from './util.js';
import { nuvemConfigurada, sessaoAtual, entrar, criarConta, sair, baixarProgresso, googleAtivo, entrarComGoogle, vincularGoogle, desvincularGoogle, provedoresDaConta, traduzirErro, apagarConta, SENHA_MINIMA } from './nuvem.js';
import { limparLog } from './erros.js';
import { app, usuarioEmail, telaAtiva, syncPendente, semRede, geracaoAuth, temGoogle, provedores, avisoPendente, avisoPerfil, timerDeTela, limparTela, registrarRota, voltarTela, definirTelaAtiva, definirAvisoPerfil, definirTemGoogle, definirGeracaoAuth, definirAuthCarregando, definirUsuarioEmail, definirSyncPendente, definirProvedores, definirAvisoPendente } from './nucleo.js';
import { atualizarItensExtras } from './telas-dicionario.js';
import { telaPerfil } from './telas-perfil.js';
import { telaConversa } from './telas-conversa.js';
import { telaInicial } from './telas-inicio.js';

const SVG_GOOGLE = '<svg viewBox="0 0 48 48" width="18" height="18" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>';

function iconeGoogle() {
  const s = h('span', { class: 'icone-google' });
  s.innerHTML = SVG_GOOGLE;
  return s;
}

export function telaLogin(aviso) {
  limparTela();
  window.scrollTo(0, 0);
  definirTelaAtiva('login');
  registrarRota('login');
  definirAvisoPerfil(null);
  checarGoogle();
  app.innerHTML = '';
  const email = h('input', { class: 'entrada', type: 'email', name: 'email', placeholder: 'seu@email.com', autocomplete: 'email' });
  const senha = h('input', { class: 'entrada', type: 'password', name: 'senha', placeholder: `senha (mín. ${SENHA_MINIMA} caracteres)`, autocomplete: 'current-password' });
  const msg = h('div', { class: 'login-msg', role: 'alert' });
  const btnEntrar = h('button', { class: 'btn btn-verde', type: 'button' }, 'ENTRAR');
  const btnCriar = h('button', { class: 'btn btn-azul', type: 'button' }, 'CRIAR CONTA');
  async function agir(criar) {
    msg.textContent = '';
    msg.className = 'login-msg';
    if (!email.value.trim() || !senha.value) {
      msg.textContent = 'Preenche e-mail e senha, gringo 😅';
      msg.classList.add('erro');
      return;
    }
    if (criar && senha.value.length < SENHA_MINIMA) {
      msg.textContent = `A senha precisa ter pelo menos ${SENHA_MINIMA} caracteres`;
      msg.classList.add('erro');
      senha.focus();
      return;
    }
    btnEntrar.disabled = btnCriar.disabled = true;
    try {
      if (criar) {
        const nova = await criarConta(email.value.trim(), senha.value);
        if (!nova) {
          msg.textContent = 'Conta criada! Confirma teu e-mail e depois entra 📬';
          msg.classList.add('ok');
          return;
        }
      } else {
        await entrar(email.value.trim(), senha.value);
      }
      await aposLogin(true);
    } catch (e) {
      msg.textContent = e.message;
      msg.classList.add('erro');
    } finally {
      btnEntrar.disabled = btnCriar.disabled = false;
    }
  }
  btnEntrar.type = 'submit';
  btnCriar.type = 'button';
  btnCriar.addEventListener('click', () => agir(true));
  const slotGoogle = h('div', { class: 'login-slot-google' });
  if (temGoogle) slotGoogle.append(...montarBotaoGoogle(msg));
  const form = h('form', {
    class: 'login-form',
    onsubmit(e) {
      e.preventDefault();
      agir(false);
    }
  },
    email, senha, msg,
    h('div', { class: 'login-botoes' }, btnEntrar, btnCriar)
  );
  app.append(
    h('div', { class: 'login' },
      h('div', { class: 'login-logo' }, mascote('feliz', 92)),
      h('h1', {}, 'Entrar no GringoLingo'),
      h('div', { class: 'login-sub' }, 'Sua evolução sincronizada em qualquer dispositivo ☁️'),
      slotGoogle,
      form,
      h('button', { class: 'btn btn-branco', type: 'button', onclick: () => voltarTela() }, 'JOGAR SEM CONTA')
    )
  );
  if (aviso) {
    msg.textContent = aviso;
    msg.classList.add('erro');
  }
}

function montarBotaoGoogle(msg) {
  const btnGoogle = h('button', { class: 'btn btn-google', type: 'button' }, iconeGoogle(), h('span', {}, 'ENTRAR COM GOOGLE'));
  btnGoogle.addEventListener('click', async () => {
    btnGoogle.disabled = true;
    msg.textContent = '';
    msg.className = 'login-msg';
    try {
      await entrarComGoogle();
    } catch (e) {
      msg.textContent = e.message;
      msg.classList.add('erro');
      btnGoogle.disabled = false;
    }
  });
  return [btnGoogle, h('div', { class: 'login-ou' }, h('span', {}, 'ou com e-mail'))];
}

export function erroNaUrl() {
  const hash = location.hash.slice(1);
  if (!hash.includes('error')) return null;
  const p = new URLSearchParams(hash);
  const codigo = p.get('error_code') || '';
  const descricao = (p.get('error_description') || codigo || p.get('error') || '').replace(/\+/g, ' ');
  history.replaceState(null, '', location.pathname + location.search);
  if (codigo.includes('expired')) return 'Esse link de confirmação expirou. Cria a conta de novo ou pede outro e-mail 📬';
  if (codigo.includes('identity') || /identit/i.test(descricao)) return 'Não deu pra vincular: ' + traduzirErro(descricao);
  if (p.get('error') === 'access_denied' && !codigo) return 'Entrada com Google cancelada. Tenta de novo quando quiser 🙂';
  return 'Não deu pra entrar: ' + traduzirErro(descricao);
}

export function checarGoogle() {
  if (!nuvemConfigurada || temGoogle) return;
  googleAtivo().then(ativo => {
    if (!ativo || temGoogle) return;
    definirTemGoogle(true);
    if (telaAtiva === 'login') {
      const slot = document.querySelector('.login-slot-google');
      const msg = document.querySelector('.login-msg');
      if (slot && msg && !slot.children.length) slot.append(...montarBotaoGoogle(msg));
    } else if (telaAtiva === 'perfil') {
      telaPerfil();
    }
  });
}

export async function aposLogin(interativo) {
  const g = definirGeracaoAuth(geracaoAuth + 1);
  definirAuthCarregando(!interativo);
  let s = null;
  try {
    s = await sessaoAtual();
  } catch {}
  if (g !== geracaoAuth) return;
  definirAuthCarregando(false);
  definirUsuarioEmail(s?.user?.email ?? null);
  if (!usuarioEmail) {
    ativarSync(false);
    definirSyncPendente(false);
    definirProvedores([]);
    finalizarAuth(interativo);
    return;
  }
  definirProvedores((s.user.identities ?? []).map(i => i.provider));
  try {
    const remoto = await baixarProgresso();
    if (g !== geracaoAuth) return;
    if (contaLocal() && contaLocal() !== s.user.id) resetarEstado();
    definirContaLocal(s.user.id);
    ativarSync(true);
    mesclarEstado(remoto);
    definirSyncPendente(statusDaSync({ online: navigator.onLine !== false }) !== 'sincronizado');
    tentarReenviar();
    atualizarItensExtras();
  } catch (e) {
    if (g !== geracaoAuth) return;
    const semLigacao = navigator.onLine === false || /conex|fetch|rede|offline|failed/i.test(String(e?.message || ''));
    if (semLigacao && usuarioEmail) {
      enfileirarMudanca();
      ativarSync(true);
      definirSyncPendente(true);
    } else {
      ativarSync(false);
      definirSyncPendente(true);
    }
  }
  finalizarAuth(interativo);
}

export function finalizarAuth(interativo) {
  if (avisoPendente) {
    const a = avisoPendente;
    definirAvisoPendente(null);
    if (usuarioEmail) {
      definirAvisoPerfil(a);
      telaPerfil();
    } else {
      telaLogin(a);
    }
    return;
  }
  if (interativo) telaInicial();
  else repintarTelaAtual();
}

export function repintarTelaAtual() {
  if (telaAtiva === 'inicial') telaInicial();
  else if (telaAtiva === 'conversa') telaConversa();
  else if (telaAtiva === 'perfil') telaPerfil();
  else if (telaAtiva === 'login' && usuarioEmail && !document.querySelector('.login .entrada')?.value) telaInicial();
}

export function cartaoConta() {
  if (!nuvemConfigurada) return '';
  if (!usuarioEmail) {
    return h('button', { class: 'card conta-card conta-entrar', type: 'button', onclick: () => telaLogin() },
      h('span', {}, '🔑 Entrar para sincronizar seu progresso'),
      h('span', { class: 'revisao-seta' }, '☁️')
    );
  }
  const btnSair = h('button', { class: 'btn btn-branco btn-compacto', type: 'button' }, 'SAIR');
  btnSair.addEventListener('click', async () => {
    btnSair.disabled = true;
    let naNuvem = !syncPendente;
    if (syncPendente) {
      try {
        await enviarAgora();
        naNuvem = true;
      } catch {}
    }
    definirGeracaoAuth(geracaoAuth + 1);
    try {
      await sair();
    } catch {}
    ativarSync(false);
    definirUsuarioEmail(null);
    definirSyncPendente(false);
    definirAuthCarregando(false);
    limparLog();
    if (naNuvem) resetarEstado();
    telaInicial();
  });
  const avisosPendencia = {
    grande: '⚠️ O progresso passou do limite da nuvem. Ele continua salvo aqui no aparelho. Reduzir a Minha Lista pode resolver.',
    versao: '⚠️ Este progresso na nuvem veio de uma versão mais nova do app. Atualize o app para voltar a sincronizar.'
  };
  const statusSync = statusDaSync({ online: !semRede });
  const textoSync = avisosPendencia[motivoPendencia()]
    ?? (statusSync === 'offline'
      ? 'Offline. O progresso fica na fila deste aparelho.'
      : statusSync === 'pendente'
        ? 'Pendente. O progresso fica salvo neste aparelho.'
        : 'Progresso sincronizado na nuvem');
  return h('div', { class: 'card conta-card' },
    h('div', { class: 'conta-item' },
      h('div', { class: 'conta-texto' },
        h('div', { class: 'conta-titulo conta-email' }, usuarioEmail),
        h('div', { class: 'conta-sub' + (statusSync === 'sincronizado' ? '' : ' conta-alerta'), role: 'status' }, textoSync)
      ),
      h('div', { class: 'conta-acoes' },
        statusSync !== 'sincronizado' ? h('button', { class: 'btn btn-azul btn-compacto', type: 'button', onclick: () => aposLogin(true) }, 'TENTAR AGORA') : '',
        btnSair
      )
    ),
    avisoPerfil ? h('div', { class: 'login-msg erro' }, avisoPerfil) : '',
    temGoogle ? linhaGoogle() : '',
    linhaApagarConta()
  );
}

function linhaApagarConta() {
  const msg = h('div', { class: 'login-msg', role: 'alert' });
  const botao = h('button', { class: 'btn btn-branco btn-compacto perigo', type: 'button' }, 'APAGAR');
  let confirmando = false;
  botao.addEventListener('click', async () => {
    if (!confirmando) {
      confirmando = true;
      botao.textContent = 'TEM CERTEZA?';
      botao.classList.add('btn-vermelho');
      msg.textContent = 'Toque de novo para apagar tudo. Exporte um backup antes se quiser guardar.';
      msg.className = 'login-msg erro';
      timerDeTela(() => {
        if (!confirmando) return;
        confirmando = false;
        botao.textContent = 'APAGAR';
        botao.classList.remove('btn-vermelho');
        msg.textContent = '';
      }, 6000);
      return;
    }
    botao.disabled = true;
    botao.textContent = 'APAGANDO…';
    try {
      await apagarConta();
      definirGeracaoAuth(geracaoAuth + 1);
      ativarSync(false);
      definirUsuarioEmail(null);
      definirSyncPendente(false);
      resetarEstado();
      limparLog();
      telaInicial();
    } catch (e) {
      msg.textContent = e.message;
      botao.disabled = false;
      botao.textContent = 'APAGAR';
    }
  });
  return h('div', { class: 'conta-item conta-apagar' },
    h('div', { class: 'conta-texto' },
      h('div', { class: 'conta-titulo' }, 'Apagar minha conta'),
      h('div', { class: 'conta-sub' }, 'Remove a conta e o progresso da nuvem, sem volta'),
      msg
    ),
    botao
  );
}

function linhaGoogle() {
  const vinculado = provedores.includes('google');
  const msg = h('div', { class: 'login-msg', role: 'alert' });
  const btn = h('button', { class: 'btn btn-compacto ' + (vinculado ? 'btn-branco' : 'btn-google'), type: 'button' },
    iconeGoogle(),
    h('span', {}, vinculado ? 'DESVINCULAR' : 'VINCULAR')
  );
  btn.addEventListener('click', async () => {
    btn.disabled = true;
    msg.textContent = '';
    msg.className = 'login-msg';
    try {
      if (vinculado) {
        await desvincularGoogle();
        definirProvedores(await provedoresDaConta());
        telaPerfil();
        return;
      }
      await vincularGoogle();
    } catch (e) {
      msg.textContent = e.message;
      msg.classList.add('erro');
      btn.disabled = false;
    }
  });
  return h('div', { class: 'conta-item' },
    h('div', { class: 'conta-texto' },
      h('div', { class: 'conta-titulo' }, vinculado ? 'Google vinculado ✅' : 'Vincular com o Google'),
      h('div', { class: 'conta-sub' }, vinculado
        ? 'Você pode entrar com um clique, sem digitar senha'
        : 'Depois de vincular, dá pra entrar com um clique na mesma conta'),
      msg
    ),
    btn
  );
}
