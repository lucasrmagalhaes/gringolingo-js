// Perfil: tropeços, voz, jornada, backup, lembrete e tamanho da fonte.

import { BADGES, VERSAO_APP } from './data.js';
import { mascote } from './mascote.js';
import { estado, streakAtual, streakEmRisco, nivelInfo, itensAprendidos, itensVencidos, memorizadas, salvar, exportarEstado, importarEstado, resumoBackup, textoResumoBackup, nomeArquivoBackup, LIMITE_BACKUP, distribuicaoDeCaixas, historicoRecente, licoesConcluidas, palavrasFracas, palavrasDoPadrao, resumoPadroes, INTERVALOS } from './game.js';
import { sons, falar, temTts, vozesDisponiveis, vozAtual, definirVoz, velocidadeAtual, definirVelocidade, mudo, definirMudo, VELOCIDADES } from './audio.js';
import { gerarExercicios } from './exercises.js';
import { noAppAndroid } from './android.js';
import { rotuloChave, textoDoPadrao } from './dicas.js';
import { h } from './util.js';
import { provedoresDaConta } from './nuvem.js';
import { compartilharCard } from './compartilhar.js';
import { app, usuarioEmail, telaAtiva, temGoogle, provedores, timerLembrete, timerDeTela, limparTela, registrarRota, voltarTela, diaLocalAgora, focarTela, botaoTema, calar, definirTelaAtiva, definirProvedores, definirSessao, definirTimerLembrete } from './nucleo.js';
import { cartaoSobre, cartaoOffline } from './telas-sistema.js';
import { atualizarItensExtras } from './telas-dicionario.js';
import { telaExercicio } from './telas-licao.js';
import { iniciarPontosFracos, iniciarCaixa } from './telas-revisao.js';
import { checarGoogle, cartaoConta } from './telas-conta.js';
import { telaInicial } from './telas-inicio.js';
import { chipSync, topoVoltar, cartaoIa } from './telas-atalhos.js';

export function telaPerfil() {
  limparTela();
  window.scrollTo(0, 0);
  definirTelaAtiva('perfil');
  registrarRota('perfil');
  checarGoogle();
  if (temGoogle && usuarioEmail) {
    provedoresDaConta().then(p => {
      if (telaAtiva !== 'perfil') return;
      if (JSON.stringify(p) !== JSON.stringify(provedores)) {
        definirProvedores(p);
        telaPerfil();
      }
    });
  }
  const nv = nivelInfo();
  const palavras = new Set(itensAprendidos().map(i => i.en)).size;
  const precisao = estado.stats.respostas ? Math.round(estado.stats.acertos / estado.stats.respostas * 100) : 0;
  app.innerHTML = '';
  app.append(
    h('div', { class: 'topo' },
      h('button', { class: 'pilula btn-perfil', type: 'button', 'aria-label': 'Voltar', onclick: () => voltarTela() }, '← Voltar'),
      h('div', { class: 'espaco' }),
      botaoTema(),
      h('div', { class: 'logo', role: 'heading', 'aria-level': '1' }, '👤 Seu perfil'),
      chipSync()
    ),
    h('section', { class: 'perfil-hero' },
      h('div', { class: 'perfil-faixa', 'aria-hidden': 'true' }),
      h('div', { class: 'perfil-avatar' }, mascote('feliz', 72)),
      h('div', { class: 'nivel-titulo' }, `Nível ${nv.numero} · ${nv.titulo}`),
      h('div', { class: 'nivel-xp' }, nv.prox ? `${estado.xp} / ${nv.prox.xp} XP` : 'Nível máximo')
    ),
    h('div', { class: 'vitrine-herois' },
      streakAtual() > 0
        ? statPilula('🔥', streakAtual(), 'dias seguidos')
        : h('button', {
          class: 'card stat stat-cta',
          type: 'button',
          onclick: () => telaInicial()
        },
          h('div', { class: 'stat-emoji', 'aria-hidden': 'true' }, '🌱'),
          h('div', {},
            h('div', { class: 'stat-valor' }, 'Comece hoje'),
            h('div', { class: 'stat-rotulo' }, 'Uma lição curta')
          )
        ),
      statPilula('🎯', precisao + '%', 'precisão média'),
      statPilula('🌱', memorizadas(), 'na memória longa')
    ),
    h('button', {
      class: 'btn btn-branco',
      type: 'button',
      'aria-expanded': 'false',
      'aria-controls': 'stats-mais',
      onclick(ev) {
        const mais = document.getElementById('stats-mais');
        if (!mais) return;
        const escondido = mais.hasAttribute('hidden');
        if (escondido) mais.removeAttribute('hidden');
        else mais.setAttribute('hidden', '');
        ev.currentTarget.setAttribute('aria-expanded', escondido ? 'true' : 'false');
        ev.currentTarget.textContent = escondido ? 'VER MENOS' : 'VER MAIS';
      }
    }, 'VER MAIS'),
    h('div', { class: 'secao-titulo' }, '🏅 Conquistas'),
    h('div', { class: 'badges-grid badges-fila' },
      BADGES.map(b => {
        const tem = estado.badges.includes(b.id);
        return h('div', { class: 'badge-card' + (tem ? '' : ' trancada') },
          h('div', { class: 'badge-emoji' }, b.emoji),
          h('div', { class: 'badge-nome' }, b.nome),
          h('div', { class: 'badge-desc' }, b.desc)
        );
      })
    ),
    cartaoJornada(),
    h('div', { id: 'stats-mais', class: 'stats-grid', hidden: true },
      statPilula('📚', licoesConcluidas(), 'lições concluídas'),
      statPilula('🗣️', palavras, 'palavras aprendidas'),
      statPilula('⚡', 'x' + estado.stats.comboMax, 'combo máximo'),
      statPilula('🧠', estado.stats.revisoes, 'revisões turbo'),
      statPilula('📅', itensVencidos().length, 'vencendo hoje'),
      statPilula('🧊', estado.protetores, 'protetores de streak')
    ),
    cartaoTropecos(),
    cartaoVoz(),
    cartaoFonte(),
    noAppAndroid ? '' : cartaoIa(),
    cartaoLembrete(),
    cartaoOffline(),
    cartaoBackup(),
    cartaoCompartilhar(),
    cartaoConta(),
    cartaoSobre()
  );
  focarTela();
}

function cartaoTropecos() {
  const padroes = resumoPadroes(3);
  const fracos = palavrasFracas(itensAprendidos()).slice(0, 5);
  if (!padroes.length && !fracos.length) {
    if (!estado.stats.respostas) return '';
    return h('div', { class: 'card' },
      h('div', { class: 'nivel-titulo' }, '🧭 Pontos fracos'),
      h('p', { class: 'dica-dia-corpo' }, 'Quando um erro se repetir, ele aparece aqui. A revisão passa a cobrar essa palavra primeiro.')
    );
  }
  return h('div', { class: 'card' },
    h('div', { class: 'nivel-titulo' }, '🧭 Pontos fracos'),
    h('p', { class: 'dica-dia-corpo' }, 'A revisão turbo prioriza estas palavras. O padrão diz o porquê.'),
    ...padroes.map(p => h('div', { class: 'tropeco' },
      h('div', { class: 'tropeco-nome' }, `${rotuloChave(p.chave, p.tipo)} · ${p.n}`),
      h('p', { class: 'tropeco-dica' }, textoDoPadrao(p.chave, p.tipo))
    )),
    fracos.length ? h('div', { class: 'tropeco-lista' },
      fracos.map(f => h('div', { class: 'tropeco-palavra' },
        h('span', { lang: 'en' }, f.item.en),
        h('span', { class: 'tropeco-saldo' }, `${f.saldo}×`)
      ))
    ) : '',
    h('div', { class: 'backup-botoes' },
      h('button', { class: 'btn btn-branco tropeco-btn', type: 'button', onclick: telaPontosFracos }, 'VER PADRÕES'),
      fracos.length ? h('button', { class: 'btn btn-verde tropeco-btn', type: 'button', onclick: iniciarPontosFracos }, 'TREINAR AGORA') : ''
    )
  );
}

export function telaPontosFracos() {
  calar();
  limparTela();
  window.scrollTo(0, 0);
  definirTelaAtiva('fracos');
  registrarRota('fracos');
  const aprendidos = itensAprendidos();
  const padroes = resumoPadroes(8);
  const fracos = palavrasFracas(aprendidos);
  app.innerHTML = '';
  const linhas = padroes.map(p => {
    const rotulo = rotuloChave(p.chave, p.tipo);
    const itens = palavrasDoPadrao(p.chave, aprendidos);
    const attrs = {
      class: 'btn ' + (itens.length ? 'btn-verde' : 'btn-branco') + ' tropeco-btn',
      type: 'button',
      'aria-label': itens.length
        ? `Treinar o padrão ${rotulo}, ${p.n} vezes`
        : `Padrão ${rotulo} sem palavra aberta agora`
    };
    if (itens.length) attrs.onclick = () => treinarPadrao(p.chave);
    else attrs.disabled = '';
    return h('div', { class: 'tropeco' },
      h('div', { class: 'tropeco-nome' }, `${rotulo} · ${p.n}`),
      h('p', { class: 'tropeco-dica' }, textoDoPadrao(p.chave, p.tipo)),
      itens.length
        ? h('p', { class: 'tropeco-dica' }, itens.slice(0, 4).map(f => f.item.en).join(', '))
        : h('p', { class: 'tropeco-dica' }, 'Nenhuma palavra aberta com esse padrão agora.'),
      h('button', attrs, itens.length ? 'TREINAR' : 'SEM PALAVRA')
    );
  });
  app.append(
    topoVoltar('🧭 Meus pontos fracos', () => voltarTela()),
    h('p', { class: 'ia-aviso' }, 'O padrão que mais volta fica no topo. Cada um tem o próprio treino.'),
    h('div', { class: 'card', 'data-foco': '1' },
      h('div', { class: 'nivel-titulo' }, padroes.length ? 'Padrões que mais voltam' : 'Nenhum padrão repetido ainda'),
      h('p', { class: 'dica-dia-corpo' }, padroes.length
        ? 'Dois erros do mesmo tipo entram na lista. O botão treina só as palavras daquele padrão.'
        : 'Quando um erro se repetir, ele aparece aqui, com um botão para treinar só ele.')
    ),
    ...linhas.map(linha => h('div', { class: 'card' }, linha)),
    fracos.length
      ? h('button', { class: 'btn btn-verde', type: 'button', onclick: iniciarPontosFracos }, 'TREINAR TODAS AS PALAVRAS')
      : ''
  );
  focarTela();
}

function treinarPadrao(chave) {
  const aprendidos = itensAprendidos();
  const fracos = palavrasDoPadrao(chave, aprendidos);
  const itens = fracos.slice(0, 8).map(f => f.item);
  if (!itens.length) return;
  const fila = gerarExercicios(itens, aprendidos, Math.min(8, Math.max(4, itens.length * 2)));
  if (!fila.length) return;
  definirSessao({
    tipo: 'revisao', pool: aprendidos, fila, itens,
    idx: 0, planejados: fila.length, acertos: 0, respostas: 0,
    xp: 0, combo: 0, comboMax: 0, erros: [], resultados: new Map(), deslizes: []
  });
  telaExercicio();
}

const SOTAQUES = {
  'en-US': 'EUA',
  'en-GB': 'Reino Unido',
  'en-AU': 'Austrália',
  'en-CA': 'Canadá',
  'en-IE': 'Irlanda',
  'en-IN': 'Índia',
  'en-NZ': 'Nova Zelândia',
  'en-ZA': 'África do Sul',
  'en-SG': 'Singapura',
  'en-PH': 'Filipinas',
  'en-NG': 'Nigéria',
  'en-KE': 'Quênia'
};

function rotuloSotaque(lang) {
  return SOTAQUES[lang] ?? '🌎 ' + lang.toUpperCase();
}

function nomeCurto(nome) {
  return nome
    .replace(/^(Microsoft|Google|Apple)\s+/i, '')
    .replace(/\s*[-–]\s*English.*$/i, '')
    .replace(/\s*\(English[^)]*\)/i, '')
    .replace(/\s*Online\s*/i, ' ')
    .replace(/\s+/g, ' ')
    .trim() || nome;
}

export function repintarCartaoVoz() {
  document.querySelector('.voz-card')?.replaceWith(cartaoVoz());
}

function cartaoVoz() {
  if (!temTts) return '';
  const lista = vozesDisponiveis();
  const velocidade = velocidadeAtual();
  const chipsVelocidade = h('div', { class: 'metas', role: 'group', 'aria-label': 'Velocidade da fala' },
    VELOCIDADES.map(v => h('button', {
      class: 'meta-opcao' + (v.id === velocidade.id ? ' ativa' : ''),
      type: 'button',
      'aria-pressed': v.id === velocidade.id ? 'true' : 'false',
      onclick() {
        definirVelocidade(v.id);
        falar('Hello! Let us practice English.');
        repintarCartaoVoz();
      }
    }, v.rotulo))
  );
  if (!lista.length) {
    return h('div', { class: 'card voz-card' },
      h('div', { class: 'nivel-titulo' }, '🔊 Voz do app'),
      h('div', { class: 'revisao-sub' }, 'Nenhuma voz em inglês instalada neste aparelho. A pronúncia usa a voz padrão do sistema.'),
      h('div', { class: 'voz-linha' }, h('span', { class: 'voz-rotulo' }, 'Velocidade'), chipsVelocidade),
      linhaSom()
    );
  }
  const atual = lista.find(v => v.uri === vozAtual()) ?? lista[0];
  const langs = [...new Set(lista.map(v => v.lang))].sort();
  const doSotaque = lista.filter(v => v.lang === atual.lang);
  return h('div', { class: 'card voz-card' },
    h('div', { class: 'voz-cab' },
      h('div', {},
        h('div', { class: 'nivel-titulo' }, '🔊 Voz do app'),
        h('div', { class: 'revisao-sub' }, `${rotuloSotaque(atual.lang)} · ${nomeCurto(atual.nome)}`)
      ),
      h('button', {
        class: 'btn btn-azul',
        type: 'button',
        onclick: () => falar('Hello! Let us practice English together.')
      }, '▶ TESTAR')
    ),
    langs.length > 1 ? h('div', { class: 'voz-linha' },
      h('span', { class: 'voz-rotulo' }, 'Sotaque'),
      h('div', { class: 'voz-chips' }, langs.map(lang => h('button', {
        class: 'voz-chip' + (lang === atual.lang ? ' ativa' : ''),
        type: 'button',
        'aria-pressed': lang === atual.lang ? 'true' : 'false',
        onclick() {
          const primeira = lista.find(v => v.lang === lang);
          definirVoz(primeira.uri);
          falar('Hello! Let us practice English.');
          repintarCartaoVoz();
        }
      }, rotuloSotaque(lang))))
    ) : '',
    doSotaque.length > 1 ? h('div', { class: 'voz-linha' },
      h('span', { class: 'voz-rotulo' }, 'Voz'),
      h('div', { class: 'voz-chips' }, doSotaque.map(v => h('button', {
        class: 'voz-chip' + (v.uri === atual.uri ? ' ativa' : ''),
        type: 'button',
        'aria-pressed': v.uri === atual.uri ? 'true' : 'false',
        title: v.nome,
        onclick() {
          definirVoz(v.uri);
          falar('Hello! Let us practice English.');
          repintarCartaoVoz();
        }
      }, nomeCurto(v.nome))))
    ) : '',
    h('div', { class: 'voz-linha' }, h('span', { class: 'voz-rotulo' }, 'Velocidade'), chipsVelocidade),
    linhaSom()
  );
}

function linhaSom() {
  const botao = h('button', { class: 'voz-chip' + (mudo() ? '' : ' ativa'), type: 'button', 'aria-pressed': mudo() ? 'false' : 'true' }, mudo() ? '🔇 Sons desligados' : '🔊 Sons ligados');
  botao.addEventListener('click', () => {
    definirMudo(!mudo());
    if (!mudo()) sons.acerto();
    repintarCartaoVoz();
  });
  return h('div', { class: 'voz-linha' },
    h('span', { class: 'voz-rotulo' }, 'Efeitos'),
    h('div', { class: 'voz-chips' }, botao)
  );
}

function cartaoCompartilhar() {
  if (!estado.stats.licoes) return '';
  const msg = h('div', { class: 'revisao-sub', role: 'status' }, 'Gere um card com seu nível, XP e sequência');
  const botao = h('button', { class: 'btn btn-azul', type: 'button' }, '📤 COMPARTILHAR');
  botao.addEventListener('click', async () => {
    botao.disabled = true;
    const nv = nivelInfo();
    const ultima = BADGES.filter(b => estado.badges.includes(b.id)).at(-1);
    try {
      const r = await compartilharCard({
        nivel: nv.numero,
        titulo: nv.titulo,
        emoji: nv.emoji,
        xp: estado.xp,
        streak: streakAtual(),
        palavras: new Set(itensAprendidos().map(i => i.en)).size,
        badge: ultima
      });
      msg.textContent = r === 'baixado' ? 'Imagem baixada! É só postar 🎉' : 'Mandado! 🎉';
    } catch (e) {
      if (e?.name !== 'AbortError') msg.textContent = 'Não rolou compartilhar: ' + e.message;
    }
    botao.disabled = false;
  });
  return h('div', { class: 'card backup-card' },
    h('div', { class: 'backup-textos' },
      h('div', { class: 'nivel-titulo' }, '📤 Mostrar seu progresso'),
      msg
    ),
    botao
  );
}

function jornadaVazia() {
  return h('div', { class: 'card estado-vazio jornada-vazia' },
    h('div', { class: 'jornada-vazia-arte', 'aria-hidden': 'true' },
      mascote('vazio', 84),
      h('span', { class: 'jornada-cal' }, '📅')
    ),
    h('p', { class: 'vazio-titulo' }, 'Sua jornada'),
    h('p', { class: 'vazio-sub' }, 'Complete 1 lição pra começar a jornada'),
    h('button', { class: 'btn btn-verde', type: 'button', onclick: () => telaInicial() }, 'COMEÇAR')
  );
}

function cartaoJornada() {
  if (!estado.xp || !estado.stats.licoes) return jornadaVazia();
  const dias = historicoRecente(30);
  const total = dias.reduce((s, d) => s + d.xp, 0);
  if (!total) return jornadaVazia();
  const ativos = dias.filter(d => d.xp > 0).length;
  const caixas = distribuicaoDeCaixas();
  const totalItens = caixas.reduce((a, b) => a + b, 0);
  const rotulos = INTERVALOS.map(n => `${n} dia${n > 1 ? 's' : ''}`);
  return h('div', { class: 'card jornada-card' },
    h('div', { class: 'nivel-titulo' }, '📈 Sua jornada'),
    h('div', { class: 'jornada-calor', role: 'img', 'aria-label': `XP dos últimos 30 dias, total ${total}` },
      dias.map(d => h('div', {
        class: 'calor-dia' + (d.xp >= estado.meta ? ' cheio' : d.xp ? ' quente' : ''),
        title: `${d.data.slice(8, 10)}/${d.data.slice(5, 7)}: ${d.xp} XP`
      }))
    ),
    h('div', { class: 'jornada-resumo' },
      h('span', {}, `${total} XP em 30 dias`),
      h('span', {}, `${ativos} dia${ativos === 1 ? '' : 's'} ativo${ativos === 1 ? '' : 's'}`),
      h('span', {}, `média ${Math.round(total / 30)} XP/dia`)
    ),
    totalItens ? h('div', { class: 'caixas' },
      h('div', { class: 'caixas-titulo' }, '🧠 Saúde da memória'),
      h('p', { class: 'aviso-fala' }, 'Toque numa faixa com palavras para treinar só ela.'),
      caixas.map((n, i) => {
        const miolo = [
          h('span', { class: 'caixa-rotulo' }, rotulos[i]),
          h('div', { class: 'progresso caixa-prog' }, h('div', { style: `width:${totalItens ? n / totalItens * 100 : 0}%` })),
          h('span', { class: 'caixa-num' }, String(n))
        ];
        if (!n) return h('div', { class: 'caixa-linha' }, miolo);
        return h('button', {
          class: 'caixa-linha caixa-treinavel',
          type: 'button',
          'aria-label': `Treinar ${n} palavra${n > 1 ? 's' : ''} da caixa de ${rotulos[i]}`,
          onclick: () => iniciarCaixa(i)
        }, miolo);
      })
    ) : ''
  );
}

function cartaoBackup() {
  const msg = h('div', { class: 'revisao-sub', role: 'status' }, 'Baixe uma cópia do seu progresso ou traga de outro aparelho');
  const escolha = h('div', { class: 'backup-botoes' });
  const entrada = h('input', {
    type: 'file',
    accept: 'application/json,.json',
    class: 'arquivo-escondido',
    id: 'backup-arquivo',
    'aria-label': 'Arquivo JSON de backup'
  });
  const aplicar = (dados, modo) => {
    escolha.innerHTML = '';
    try {
      const r = importarEstado(dados, modo);
      atualizarItensExtras();
      msg.textContent = modo === 'substituir'
        ? `Backup restaurado! XP: ${r.antes} → ${r.depois}`
        : `Mesclado! XP: ${r.antes} → ${r.depois}`;
      msg.className = 'login-msg ok';
      timerDeTela(() => {
        if (telaAtiva === 'perfil') telaPerfil();
      }, 1400);
    } catch (e) {
      msg.textContent = e.message;
      msg.className = 'login-msg erro';
    }
  };
  entrada.addEventListener('change', async () => {
    const arquivo = entrada.files?.[0];
    if (!arquivo) return;
    escolha.innerHTML = '';
    if (arquivo.size > LIMITE_BACKUP) {
      msg.textContent = 'Arquivo grande demais para ser um backup do GringoLingo';
      msg.className = 'login-msg erro';
      return;
    }
    try {
      const dados = JSON.parse(await arquivo.text());
      const resumo = resumoBackup(dados);
      if (!resumo) throw new Error('Arquivo não parece um backup do GringoLingo');
      msg.textContent = textoResumoBackup(resumo) + ' Mesclar junta os dois. Substituir troca o progresso deste aparelho.';
      msg.className = 'login-msg';
      let confirmando = false;
      const btnSubstituir = h('button', { class: 'btn btn-branco perigo', type: 'button' }, 'SUBSTITUIR TUDO');
      btnSubstituir.addEventListener('click', () => {
        if (!confirmando) {
          confirmando = true;
          btnSubstituir.textContent = 'TEM CERTEZA? TOQUE DE NOVO';
          btnSubstituir.classList.add('btn-vermelho');
          msg.textContent = 'Toque de novo para substituir o progresso deste aparelho.';
          return;
        }
        aplicar(dados, 'substituir');
      });
      escolha.append(
        h('button', { class: 'btn btn-azul', type: 'button', onclick: () => aplicar(dados, 'mesclar') }, 'MESCLAR'),
        btnSubstituir
      );
    } catch {
      msg.textContent = 'Arquivo não parece um backup do GringoLingo';
      msg.className = 'login-msg erro';
    } finally {
      entrada.value = '';
    }
  });
  return h('div', { class: 'card backup-card' },
    h('div', { class: 'backup-textos' },
      h('div', { class: 'nivel-titulo' }, '💾 Backup e dados'),
      msg,
      escolha
    ),
    h('div', { class: 'backup-botoes' },
      h('button', {
        class: 'btn btn-branco',
        type: 'button',
        onclick() {
          const nome = nomeArquivoBackup(diaLocalAgora(), VERSAO_APP);
          const blob = new Blob([JSON.stringify(exportarEstado(VERSAO_APP), null, 2)], { type: 'application/json' });
          const url = URL.createObjectURL(blob);
          const a = h('a', { href: url, download: nome });
          document.body.append(a);
          a.click();
          a.remove();
          msg.textContent = `Arquivo ${nome} baixado neste aparelho.`;
          msg.className = 'revisao-sub';
          timerDeTela(() => URL.revokeObjectURL(url), 1000);
        }
      }, 'EXPORTAR'),
      h('button', { class: 'btn btn-branco', type: 'button', 'aria-controls': 'backup-arquivo', onclick: () => entrada.click() }, 'IMPORTAR'),
      entrada
    )
  );
}

function cartaoLembrete() {
  if (!('Notification' in window)) return '';
  const ativo = !!estado.lembrete;
  const trocarNoLugar = () => document.querySelector('.lembrete-card')?.replaceWith(cartaoLembrete());
  const msg = h('div', { class: 'revisao-sub', role: 'status' }, ativo
    ? `Aviso diário às ${estado.lembrete} enquanto o app estiver aberto`
    : 'Receba um lembrete no horário que você escolher');
  const hora = h('input', { class: 'entrada hora-input', type: 'time', value: estado.lembrete ?? '20:00', 'aria-label': 'Horário do lembrete' });
  const botao = h('button', { class: 'btn ' + (ativo ? 'btn-branco' : 'btn-azul'), type: 'button' }, ativo ? 'DESLIGAR' : 'ATIVAR');
  botao.addEventListener('click', async () => {
    if (ativo) {
      estado.lembrete = null;
      salvar();
      agendarLembrete();
      trocarNoLugar();
      return;
    }
    botao.disabled = true;
    const permissao = await Notification.requestPermission();
    if (permissao !== 'granted') {
      msg.textContent = 'Permissão negada. Libere as notificações do site para usar 🔕';
      botao.disabled = false;
      return;
    }
    estado.lembrete = hora.value;
    salvar();
    agendarLembrete();
    trocarNoLugar();
  });
  return h('div', { class: 'card lembrete-card' },
    h('div', { class: 'lembrete-textos' },
      h('div', { class: 'nivel-titulo' }, '🔔 Lembrete diário'),
      msg
    ),
    ativo ? '' : hora,
    botao
  );
}

export function agendarLembrete() {
  clearTimeout(timerLembrete);
  if (!estado.lembrete || !('Notification' in window) || Notification.permission !== 'granted') return;
  const [hh, mm] = estado.lembrete.split(':').map(Number);
  const agora = new Date();
  const alvo = new Date();
  alvo.setHours(hh, mm, 0, 0);
  if (alvo <= agora) alvo.setDate(alvo.getDate() + 1);
  definirTimerLembrete(setTimeout(() => {
    if (!estado.lembrete) return;
    try {
      new Notification('GringoLingo 🦜', {
        body: streakEmRisco() ? 'Seu streak vence hoje! Bora salvar 🔥' : 'Hora do inglês! 5 minutinhos 💪',
        icon: 'icones/icone-192.png'
      });
    } catch {}
    agendarLembrete();
  }, alvo - agora));
}

function statPilula(emoji, valor, rotulo) {
  return h('div', { class: 'stat' },
    h('div', { class: 'stat-emoji' }, emoji),
    h('div', {},
      h('div', { class: 'stat-valor' }, String(valor)),
      h('div', { class: 'stat-rotulo' }, rotulo)
    )
  );
}

export function aplicarFonte(valor) {
  const grande = valor === 'grande';
  if (grande) document.documentElement.dataset.fonte = 'grande';
  else delete document.documentElement.dataset.fonte;
  try {
    if (grande) localStorage.setItem('gringolingo:fonte', 'grande');
    else localStorage.removeItem('gringolingo:fonte');
  } catch {}
}

function cartaoFonte() {
  const grande = document.documentElement.dataset.fonte === 'grande';
  return h('div', { class: 'card' },
    h('div', { class: 'nivel-titulo' }, '🔤 Tamanho do texto'),
    h('p', {}, 'O maior ajuda a ler no celular. O tema escuro continua valendo.'),
    h('div', { class: 'fila-botoes' },
      h('button', {
        class: 'btn ' + (grande ? 'btn-branco' : 'btn-verde'),
        type: 'button',
        onclick() {
          aplicarFonte('normal');
          telaPerfil();
        }
      }, 'NORMAL'),
      h('button', {
        class: 'btn ' + (grande ? 'btn-verde' : 'btn-branco'),
        type: 'button',
        onclick() {
          aplicarFonte('grande');
          telaPerfil();
        }
      }, 'MAIOR')
    ),
    h('p', { class: 'ia-aviso' }, 'Nas escolhas, as teclas 1, 2 e 3 marcam a opção. Enter segue em frente.')
  );
}
