// Sobre, privacidade, novidades, diagnóstico e o registro do service worker.

import { NOVIDADES, VERSAO_APP } from './data.js';
import { metricasLigadas, definirMetricas } from './metricas.js';
import { noAppAndroid } from './android.js';
import { h } from './util.js';
import { logSalvo, limparLog } from './erros.js';
import { app, limparTela, registrarRota, voltarTela, focarTela, definirTelaAtiva, telaAtiva } from './nucleo.js';
import { telaPerfil } from './telas-perfil.js';

export function cartaoSobre() {
  const novo = localStorage.getItem('gringolingo:versao-vista') !== VERSAO_APP;
  return h('div', { class: 'card sobre-card' },
    h('div', { class: 'sobre-textos' },
      h('div', { class: 'nivel-titulo' }, '🦜 Sobre o GringoLingo'),
      h('div', { class: 'revisao-sub' }, 'Feito em JavaScript puro, sem frameworks: as lições funcionam offline, sincroniza na nuvem e é de graça.')
    ),
    h('div', { class: 'sobre-botoes' },
      h('button', {
        class: 'pilula btn-perfil' + (novo ? ' pilula-fogo' : ''),
        type: 'button',
        onclick: telaNovidades
      }, (novo ? '✨ ' : '') + 'v' + VERSAO_APP),
      h('button', { class: 'pilula btn-perfil', type: 'button', onclick: telaPrivacidade }, '🔒 Privacidade'),
      h('a', { class: 'pilula btn-perfil sobre-link', href: 'https://github.com/lucasrmagalhaes/gringolingo-js', target: '_blank', rel: 'noopener noreferrer', 'aria-label': 'Código fonte. Abre em outra aba.' }, '🐙 Código')
    )
  );
}

function perguntarAoSw(pergunta, aoResponder) {
  const sw = navigator.serviceWorker?.controller;
  if (!sw) return false;
  const canal = new MessageChannel();
  canal.port1.onmessage = ev => aoResponder(ev.data);
  sw.postMessage(pergunta, [canal.port2]);
  return true;
}

// As lições já ficam guardadas. Aqui a pessoa escolhe guardar também os treinos que ainda não abriu.
export function cartaoOffline() {
  if (!('serviceWorker' in navigator)) return '';
  const texto = h('div', { class: 'revisao-sub', role: 'status' }, 'Conferindo o que já está neste aparelho…');
  const botao = h('button', { class: 'btn btn-azul', type: 'button', hidden: true }, 'BAIXAR PARA USAR SEM INTERNET');
  const mostrar = ({ total, faltam }) => {
    botao.hidden = !faltam;
    botao.disabled = false;
    texto.textContent = faltam
      ? `As lições e as revisões já funcionam sem internet. Dos treinos de fala, só os que você já abriu. Faltam ${faltam} de ${total} partes, menos de 1 MB no total.`
      : 'Tudo guardado. O app inteiro abre sem internet.';
  };
  botao.addEventListener('click', () => {
    if (navigator.onLine === false) {
      texto.textContent = 'Sem internet agora. Conecte para baixar.';
      return;
    }
    botao.disabled = true;
    perguntarAoSw('baixar-tudo', r => {
      if (!r.fim) {
        texto.textContent = `Baixando… ${r.total - r.faltam} de ${r.total} partes.`;
        return;
      }
      mostrar(r);
      if (r.faltam) texto.textContent = `Não consegui baixar ${r.faltam} partes. O resto ficou guardado. Tente de novo.`;
    });
  });
  if (!perguntarAoSw('quanto-falta', mostrar)) texto.textContent = 'O app ainda está se preparando para funcionar sem internet. Abra de novo em instantes.';
  return h('div', { class: 'card offline-card' },
    h('div', { class: 'nivel-titulo' }, '📶 Usar sem internet'),
    texto,
    botao
  );
}

function cartaoMetricas() {
  const ligadas = metricasLigadas();
  const botao = h('button', { class: 'btn ' + (ligadas ? 'btn-branco' : 'btn-azul'), type: 'button' }, ligadas ? 'DESLIGAR' : 'LIGAR');
  botao.addEventListener('click', () => {
    definirMetricas(!ligadas);
    telaPrivacidade();
  });
  return h('div', { class: 'card metricas-card' },
    h('div', { class: 'metricas-textos' },
      h('div', { class: 'nivel-titulo' }, '📊 Contagem anônima de uso'),
      h('div', { class: 'privacidade-linha' }, 'Para saber se o app está sendo usado, ele registra apenas três coisas: que alguém abriu o app hoje, que alguém concluiu uma lição e que alguém instalou o app pelo navegador.'),
      h('div', { class: 'privacidade-linha' }, 'Não vai junto nenhum identificador. Sem conta, sem cookie, sem localização, sem nada que ligue o registro a você. Nem eu consigo saber que foi você.'),
      h('div', { class: 'privacidade-linha' }, ligadas ? 'Está ligada. Pode desligar quando quiser.' : 'Está desligada. Nada é enviado.')
    ),
    botao
  );
}

export function telaPrivacidade() {
  limparTela();
  window.scrollTo(0, 0);
  definirTelaAtiva('privacidade');
  registrarRota('privacidade');
  app.innerHTML = '';
  const bloco = (titulo, ...linhas) => h('div', { class: 'card' },
    h('div', { class: 'nivel-titulo' }, titulo),
    ...linhas.map(l => h('div', { class: 'privacidade-linha' }, l))
  );
  app.append(
    h('div', { class: 'topo' },
      h('button', { class: 'pilula btn-perfil', type: 'button', 'aria-label': 'Voltar', onclick: () => voltarTela(telaPerfil) }, '← Voltar'),
      h('div', { class: 'espaco' }),
      h('div', { class: 'logo', role: 'heading', 'aria-level': '1' }, '🔒 Privacidade')
    ),
    bloco('📱 O que fica no seu aparelho',
      'Todo o seu progresso (XP, streak, estrelas, conquistas, agenda de revisão e os padrões de erro do tutor) mora no armazenamento local do navegador.',
      'Também ficam aqui a sua escolha de tema, de voz e de velocidade da fala, e o registro de erros do diagnóstico (?debug).',
      'O registro de erros nunca sai do aparelho: não é enviado para lugar nenhum, e some quando você sai da conta.'
    ),
    bloco('☁️ O que vai para a nuvem se você criar conta',
      'Sem conta, o seu progresso não sai do aparelho.',
      'Com conta, o Supabase guarda o seu e-mail, um identificador da conta e o mesmo pacote de progresso. Se você entra com Google, ele também envia o seu perfil básico, como nome e foto.',
      'O app não guarda a sua senha: quem cuida dela é o Supabase Auth. Se você entra com Google, nem senha existe.',
      'Cada pessoa só enxerga a própria linha. Isso é garantido no banco, não só no aplicativo.'
    ),
    bloco('🎤 O que sai quando você usa um recurso',
      'Microfone: quem transforma a fala em texto é o navegador, que pode enviar o áudio ao serviço de voz dele. O app só recebe o texto, e dá para responder por escrito.',
      'Comparar a sua voz: a gravação de até 8 segundos fica no aparelho.',
      ...(noAppAndroid ? [] : ['Parceiro de conversa: se você ligar, as mensagens vão para o Gemini, do Google, com a sua chave.'])
    ),
    bloco('🙋 O que você controla',
      'Exportar: baixe todo o seu progresso em um arquivo JSON, no cartão de Backup do perfil.',
      'Apagar: o botão "Apagar minha conta" remove a conta e o progresso da nuvem de uma vez, sem passar por ninguém.',
      'Sair: ao sair da conta, o aparelho é limpo (quando o progresso já está salvo na nuvem).'
    ),
    cartaoMetricas(),
    bloco('🚫 O que o app não faz',
      'Não usa cookies, nem rastreadores, nem publicidade.',
      'Não coleta localização, contatos ou qualquer dado além do descrito acima.',
      'Não vende seus dados. Como em qualquer site, os servidores do app (Vercel ou GitHub Pages, e o Supabase) veem o IP da requisição. O código é aberto. Dá para conferir cada linha.'
    ),
    h('div', { class: 'card sobre-botoes' },
      h('a', { class: 'pilula btn-perfil sobre-link', href: 'privacidade.html' }, 'Política de privacidade'),
      h('a', { class: 'pilula btn-perfil sobre-link', href: 'excluir-conta.html' }, 'Excluir a conta')
    )
  );
  focarTela();
}

export function telaNovidades() {
  limparTela();
  window.scrollTo(0, 0);
  definirTelaAtiva('novidades');
  registrarRota('novidades');
  localStorage.setItem('gringolingo:versao-vista', VERSAO_APP);
  app.innerHTML = '';
  app.append(
    h('div', { class: 'topo' },
      h('button', { class: 'pilula btn-perfil', type: 'button', 'aria-label': 'Voltar', onclick: () => voltarTela(telaPerfil) }, '← Voltar'),
      h('div', { class: 'espaco' }),
      h('div', { class: 'logo', role: 'heading', 'aria-level': '1' }, '✨ Novidades')
    ),
    ...NOVIDADES.map(n => h('div', { class: 'card' },
      h('div', { class: 'novidade-cab' },
        h('span', { class: 'nivel-titulo' }, n.titulo),
        h('span', { class: 'dic-tag' }, 'v' + n.versao)
      ),
      h('ul', { class: 'novidade-lista' }, n.itens.map(i => h('li', {}, i)))
    ))
  );
  focarTela();
}

// Fora destas telas pode haver um exercício no meio: o aviso e a recarga esperam.
const TELAS_SEM_EXERCICIO = new Set(['inicial', 'conversa', 'perfil', 'painel', 'dicionario', 'vocabulario', 'novidades', 'privacidade', 'debug']);

function acompanharTela(fazer) {
  fazer();
  new MutationObserver(fazer).observe(app, { childList: true });
}

let recargaPedida = false;

function recarregarSemInterromper() {
  if (recargaPedida) return;
  recargaPedida = true;
  let foi = false;
  acompanharTela(() => {
    if (foi || !TELAS_SEM_EXERCICIO.has(telaAtiva)) return;
    foi = true;
    location.reload();
  });
}

function avisarAtualizacao(registro) {
  if (document.querySelector('.aviso-versao:not(.aviso-metricas)')) return;
  const btn = h('button', {
    class: 'aviso-versao',
    type: 'button',
    onclick() {
      btn.disabled = true;
      btn.textContent = 'Atualizando…';
      if (registro.waiting) registro.waiting.postMessage('atualizar');
      else if (!perguntarAoSw('trocar', () => {})) location.reload();
    }
  }, '✨ Nova versão disponível. Tocar para atualizar');
  document.body.append(btn);
  acompanharTela(() => { btn.hidden = !TELAS_SEM_EXERCICIO.has(telaAtiva); });
}

const CHAVE_CONFERIDA = 'gringolingo:versao-conferida';
const ENTRE_CONFERENCIAS = 12 * 60 * 60 * 1000;

// O navegador só olha o sw.js. Duas vezes por dia, o app confere também os arquivos guardados.
function conferirArquivos(registro) {
  if (registro.installing || registro.waiting || navigator.onLine === false) return;
  const passou = Date.now() - Number(localStorage.getItem(CHAVE_CONFERIDA) || 0);
  const procurar = passou < 0 || passou >= ENTRE_CONFERENCIAS;
  perguntarAoSw(procurar ? 'procurar-troca' : 'ha-troca', r => {
    if (r.troca) avisarAtualizacao(registro);
    if (!procurar || r.falhou) return;
    try {
      localStorage.setItem(CHAVE_CONFERIDA, String(Date.now()));
    } catch {}
  });
}

export function registrarServiceWorker() {
  if (!('serviceWorker' in navigator)) return;
  let tinhaControlador = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (tinhaControlador) recarregarSemInterromper();
    tinhaControlador = true;
  });
  navigator.serviceWorker.addEventListener('message', evento => {
    if (evento.data === 'trocada') recarregarSemInterromper();
  });
  navigator.serviceWorker.register('./sw.js').then(registro => {
    if (registro.waiting && navigator.serviceWorker.controller) avisarAtualizacao(registro);
    registro.addEventListener('updatefound', () => {
      const novo = registro.installing;
      if (!novo) return;
      novo.addEventListener('statechange', () => {
        if (novo.state === 'installed' && navigator.serviceWorker.controller) avisarAtualizacao(registro);
      });
    });
    // Espera a abertura terminar, para não disputar a rede com ela.
    setTimeout(() => conferirArquivos(registro), 4000);
    // No celular o app fica dias aberto em segundo plano, sem carregar a página de novo.
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState !== 'visible') return;
      registro.update().then(() => conferirArquivos(registro)).catch(() => {});
    });
  }).catch(() => {});
}

export function telaDebug() {
  limparTela();
  window.scrollTo(0, 0);
  definirTelaAtiva('debug');
  registrarRota('debug');
  const log = logSalvo();
  app.innerHTML = '';
  app.append(
    h('div', { class: 'topo' },
      h('button', { class: 'pilula btn-perfil', type: 'button', 'aria-label': 'Voltar', onclick: () => voltarTela() }, '← Voltar'),
      h('div', { class: 'espaco' }),
      h('div', { class: 'logo', role: 'heading', 'aria-level': '1' }, '🐛 Diagnóstico')
    ),
    h('div', { class: 'card' },
      h('div', { class: 'nivel-titulo' }, `${log.length} erro${log.length === 1 ? '' : 's'} registrado${log.length === 1 ? '' : 's'}`),
      h('div', { class: 'revisao-sub' }, 'Compartilhe esta tela se algo quebrar. Nada é enviado automaticamente.')
    ),
    ...log.slice().reverse().map(e => h('div', { class: 'card debug-item' },
      h('div', { class: 'debug-quando' }, e.quando + ' · ' + e.origem + ' · tela ' + e.tela),
      h('div', { class: 'debug-msg' }, e.mensagem),
      h('div', { class: 'debug-pilha' }, e.pilha)
    )),
    h('div', { class: 'resultado-botoes' },
      h('button', { class: 'btn btn-vermelho', type: 'button', onclick: () => { limparLog(); telaDebug(); } }, 'LIMPAR LOG')
    )
  );
}

export function avisarMetricas() {
  if (!metricasLigadas() || localStorage.getItem('gringolingo:aviso-metricas')) return;
  try {
    localStorage.setItem('gringolingo:aviso-metricas', '1');
  } catch {}
  const btn = h('button', {
    class: 'aviso-versao aviso-metricas',
    type: 'button',
    'aria-live': 'polite',
    onclick() {
      btn.remove();
      document.body.classList.remove('com-aviso-metricas');
      telaPrivacidade();
    }
  }, '📊 Contamos aberturas de forma anônima. Toque para entender e desligar');
  document.body.classList.add('com-aviso-metricas');
  document.body.append(btn);
  setTimeout(() => {
    btn.remove();
    document.body.classList.remove('com-aviso-metricas');
  }, 12000);
}
