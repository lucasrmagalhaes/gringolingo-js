// A tela inicial: nível, metas, missões, instalação e as unidades do curso.

import { UNIDADES, HISTORIAS } from './data.js';
import { mascote } from './mascote.js';
import { estado, streakAtual, streakEmRisco, nivelInfo, definirMetaFala, xpDoDia, metaBatida, definirMeta, semanaAtual, missoesDeHoje, METAS, METAS_FALA } from './game.js';
import { contarFaladas, lembreteMeta } from './opiniao.js';
import { somarSemana, lembreteMinutos } from './semana.js';
import { dicaDoDia } from './dicas.js';
import { h } from './util.js';
import { nuvemConfigurada } from './nuvem.js';
import { app, usuarioEmail, telaAtiva, syncPendente, semRede, pedidoInstalar, authCarregando, limparTela, normalizarHistorico, diaLocalAgora, focarTela, botaoTema, definirTelaAtiva, definirAvisoPerfil, definirSessao, definirPedidoInstalar } from './nucleo.js';
import { chipSync, descartarVoz } from './fala-comum.js';
import { telaNivel } from './treinos-fluencia.js';
import { telaRapidos } from './treinos-opiniao.js';
import { cartaoPerguntaDia, telaPerguntaDia, cartaoDeslizes } from './treinos-tecnico.js';
import { botaoVocabulario, botaoDicionario } from './telas-dicionario.js';
import { iniciarHistoria, iniciarChefao, iniciarLicao } from './telas-licao.js';
import { bannerDesafio } from './telas-resultado.js';
import { botaoPontosFracos, botaoMinhaLista, botaoEscuta, botaoRelampago, botaoVerbos, botaoRevisao } from './telas-revisao.js';
import { telaPainel } from './telas-painel.js';
import { telaLogin } from './telas-conta.js';
import { telaPerfil } from './telas-perfil.js';
import { cartaoNivel } from './hub-treinos.js';
import { botaoConversa, cartaoPronuncia, cartaoFala } from './telas-conversa.js';

function licaoFeita(l) {
  return !!estado.licoes[l.id];
}

function unidadeDesbloqueada(u) {
  const i = UNIDADES.indexOf(u);
  return i === 0 || UNIDADES[i - 1].licoes.every(licaoFeita);
}

function licaoDesbloqueada(u, idx) {
  return idx === 0 || licaoFeita(u.licoes[idx - 1]);
}

export function telaInicial() {
  limparTela();
  descartarVoz();
  window.scrollTo(0, 0);
  definirTelaAtiva('inicial');
  definirAvisoPerfil(null);
  definirSessao(null);
  normalizarHistorico();
  const nv = nivelInfo();
  app.innerHTML = '';
  app.append(
    h('div', { class: 'topo' },
      h('div', { class: 'logo logo-marca', role: 'heading', 'aria-level': '1' },
        h('span', { 'aria-hidden': 'true' }, '🦜'),
        h('span', { class: 'logo-nome' }, 'GringoLingo')
      ),
      h('div', { class: 'espaco' }),
      h('div', {
        class: 'pilula' + (streakAtual() > 0 ? ' pilula-fogo' : ''),
        role: 'img',
        'aria-label': `${streakAtual()} dia${streakAtual() === 1 ? '' : 's'} seguidos de estudo`,
        title: 'Dias seguidos'
      }, '🔥 ' + streakAtual()),
      h('div', {
        class: 'pilula',
        role: 'img',
        'aria-label': `${estado.xp} XP acumulados`,
        title: 'XP total acumulado'
      },
        '⭐ ' + estado.xp,
        h('span', { class: 'pilula-unidade' }, 'XP')
      ),
      botaoTema(),
      chipSync(),
      ...pilulasDeConta()
    ),
    h('div', { class: 'card nivel-card' },
      anelXp(Math.round(nv.progresso * 100), 'Progresso do nível'),
      h('span', { class: 'nivel-emoji' }, nv.emoji),
      h('div', { class: 'nivel-info' },
        h('div', { class: 'nivel-titulo' }, `Nível ${nv.numero} · ${nv.titulo}`),
        h('div', {
          class: 'progresso nivel-prog',
          role: 'progressbar',
          'aria-valuemin': '0',
          'aria-valuemax': '100',
          'aria-valuenow': String(Math.round(nv.progresso * 100)),
          'aria-label': 'Progresso do nível'
        }, h('div', { style: `width:${Math.round(nv.progresso * 100)}%` })),
        h('div', { class: 'nivel-xp' }, nv.prox ? `${estado.xp} / ${nv.prox.xp} XP` : 'Nível máximo! 👑')
      )
    ),
    bannerDesafio(),
    bannerStreak(),
    faixaOffline(),
    cartaoBoasVindas(),
    h('div', { class: 'rotulo', role: 'heading', 'aria-level': '2' }, 'HOJE'),
    cartaoMeta(),
    cartaoFala(),
    cartaoPerguntaDia(),
    cartaoDeslizes(),
    cartaoNivel(),
    faixaSemana(),
    cartaoMetaFala(),
    cartaoMinutos(),
    cartaoMissoes(),
    cartaoDicaDoDia(),
    botaoPontosFracos(),
    botaoEscuta(),
    botaoConversa(),
    cartaoPronuncia(),
    cartaoInstalar(),
    botaoRevisao(),
    botaoMinhaLista(),
    botaoRelampago(),
    botaoVerbos(),
    botaoVocabulario(),
    botaoDicionario(),
    h('div', { class: 'rotulo', role: 'heading', 'aria-level': '2' }, 'TRILHA'),
    ...UNIDADES.map(cartaoUnidade)
  );
  focarTela();
}

export function botaoPerfil() {
  return h('button', { class: 'pilula btn-perfil', type: 'button', 'aria-label': 'Seu perfil', title: 'Seu perfil', onclick: telaPerfil }, '👤');
}

function pilulasDeConta() {
  if (!nuvemConfigurada) return [botaoPerfil()];
  if (authCarregando) return [h('div', { class: 'pilula estado-carregando', title: 'Conectando na nuvem…', role: 'status' }, h('span', { class: 'carregando-anel', 'aria-hidden': 'true' }), 'Conectando'), botaoPerfil()];
  if (!usuarioEmail) {
    return [
      h('button', { class: 'pilula btn-perfil', type: 'button', 'aria-label': 'Entrar', onclick: () => telaLogin() }, '🔑 Entrar'),
      botaoPerfil()
    ];
  }
  const apelido = usuarioEmail.split('@')[0];
  return [h('button', {
    class: 'pilula btn-perfil pilula-conta' + (syncPendente ? ' pendente' : ''),
    type: 'button',
    'aria-label': `Perfil de ${usuarioEmail}${syncPendente ? '. Progresso ainda não sincronizado' : ''}`,
    title: syncPendente ? 'Progresso ainda não sincronizado. Abra o perfil' : usuarioEmail,
    onclick: telaPerfil
  },
    h('span', { 'aria-hidden': 'true' }, syncPendente ? '⚠️' : '☁️'),
    h('span', { class: 'pilula-nome' }, apelido)
  )];
}

function bannerStreak() {
  if (!streakEmRisco()) return '';
  return h('div', { class: 'banner-streak' },
    h('span', {}, '🔥'),
    h('span', {}, `Sua sequência de ${streakAtual()} dia${streakAtual() > 1 ? 's' : ''} vence hoje! Uma lição salva ela.`)
  );
}

function cartaoMeta() {
  const feito = xpDoDia();
  const pct = Math.min(100, Math.round(feito / estado.meta * 100));
  const pronto = metaBatida();
  const card = h('div', { class: 'card meta-card' + (pronto ? ' meta-pronta' : '') },
    h('span', { class: 'meta-emoji' }, pronto ? '🎉' : '🎯'),
    h('div', { class: 'meta-info' },
      h('div', { class: 'meta-titulo' }, pronto ? 'Meta do dia batida!' : 'Meta do dia'),
      h('div', {
        class: 'progresso meta-prog',
        role: 'progressbar',
        'aria-valuemin': '0',
        'aria-valuemax': String(estado.meta),
        'aria-valuenow': String(Math.min(feito, estado.meta)),
        'aria-label': 'XP de hoje'
      }, h('div', { style: `width:${pct}%` })),
      h('div', { class: 'meta-xp' }, `${feito} / ${estado.meta} XP de hoje`)
    ),
    h('div', { class: 'metas', role: 'group', 'aria-label': 'Escolher meta diária de XP' },
      METAS.map(m => h('button', {
        class: 'meta-opcao' + (m === estado.meta ? ' ativa' : ''),
        type: 'button',
        'aria-pressed': m === estado.meta ? 'true' : 'false',
        title: `Meta de ${m} XP por dia`,
        onclick() {
          definirMeta(m);
          card.replaceWith(cartaoMeta());
        }
      }, String(m)))
    )
  );
  return card;
}

function cartaoMetaFala() {
  const hojeIso = diaLocalAgora();
  const n = contarFaladas(estado.painel, hojeIso);
  const meta = estado.metaFala || 3;
  const pronto = n >= meta;
  const card = h('div', { class: 'card meta-card meta-fala' + (pronto ? ' meta-pronta' : '') },
    h('span', { class: 'meta-emoji' }, pronto ? '🎉' : '🗣️'),
    h('div', { class: 'meta-info' },
      h('div', { class: 'meta-titulo' }, pronto ? 'Meta de fala da semana' : 'Falas desta semana'),
      h('div', { class: 'meta-xp' }, lembreteMeta(n, meta, hojeIso)),
      h('p', { class: 'ia-aviso' }, 'O lembrete fica nesta tela. O app não pede aviso do celular.'),
      h('button', { class: 'btn btn-verde meta-fala-acao', type: 'button', onclick: telaRapidos }, 'PENSAR EM INGLÊS')
    ),
    h('div', { class: 'metas', role: 'group', 'aria-label': 'Escolher meta semanal de falas' },
      METAS_FALA.map(m => h('button', {
        class: 'meta-opcao' + (m === meta ? ' ativa' : ''),
        type: 'button',
        'aria-pressed': m === meta ? 'true' : 'false',
        title: `Meta de ${m} falas na semana`,
        onclick() {
          definirMetaFala(m);
          card.replaceWith(cartaoMetaFala());
        }
      }, String(m)))
    )
  );
  return card;
}

function cartaoMinutos() {
  const hojeIso = diaLocalAgora();
  const soma = somarSemana(estado.painel, hojeIso);
  const aviso = lembreteMinutos(soma.minutos, estado.metaMinutos, hojeIso);
  return h('div', { class: 'card meta-card', id: 'lembrete-minutos' },
    h('span', { class: 'meta-emoji' }, '📊'),
    h('div', { class: 'meta-info' },
      h('div', { class: 'meta-titulo' }, 'Minutos desta semana'),
      h('div', { class: 'meta-xp' }, aviso),
      h('p', { class: 'ia-aviso' }, 'O lembrete fica nesta tela. O app não pede aviso do celular.'),
      h('button', { class: 'btn btn-verde', type: 'button', onclick: telaPainel }, 'ABRIR A SEMANA')
    )
  );
}

function faixaSemana() {
  if (!estado.stats.licoes) return '';
  const dias = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D'];
  const nomes = ['segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado', 'domingo'];
  return h('div', { class: 'semana', role: 'list', 'aria-label': 'XP desta semana' },
    semanaAtual().map((d, i) => h('div', {
      class: 'semana-dia' + (d.xp ? ' feito' : '') + (d.hoje ? ' hoje' : '') + (d.futuro ? ' futuro' : ''),
      role: 'listitem',
      'aria-label': `${nomes[i]}${d.hoje ? ' (hoje)' : ''}: ${d.xp} XP`,
      title: `${d.data}: ${d.xp} XP`
    },
      h('span', { class: 'semana-letra', 'aria-hidden': 'true' }, dias[i]),
      h('span', { class: 'semana-bolinha', 'aria-hidden': 'true' }, d.xp ? '🔥' : '·')
    ))
  );
}

function cartaoDicaDoDia() {
  const dia = diaLocalAgora();
  if (localStorage.getItem('gringolingo:dica-dia') === dia) return '';
  const dica = dicaDoDia(dia);
  const card = h('div', { class: 'card dica-dia' },
    h('div', { class: 'dica-dia-topo' },
      h('div', { class: 'nivel-titulo' }, '💡 Dica do dia'),
      h('button', {
        class: 'fechar',
        type: 'button',
        'aria-label': 'Esconder a dica de hoje',
        onclick() {
          localStorage.setItem('gringolingo:dica-dia', dia);
          card.remove();
        }
      }, '✖')
    ),
    h('div', { class: 'dica-dia-titulo' }, dica.titulo),
    h('p', { class: 'dica-dia-corpo' }, dica.corpo)
  );
  return card;
}

function cartaoMissoes() {
  if (!estado.stats.licoes) return '';
  const missoes = missoesDeHoje();
  return h('div', { class: 'card missoes-card' },
    h('div', { class: 'missoes-titulo' }, '🎯 Missões de hoje'),
    ...missoes.map(m => h('div', { class: 'missao' + (m.concluida ? ' concluida' : '') },
      h('span', { class: 'missao-emoji' }, m.concluida ? '✅' : m.emoji),
      h('div', { class: 'missao-corpo' },
        h('div', { class: 'missao-nome' }, m.titulo),
        h('div', { class: 'progresso missao-prog' }, h('div', { style: `width:${Math.round(m.valor / m.alvo * 100)}%` }))
      ),
      h('span', { class: 'missao-xp' }, '+' + m.xp)
    ))
  );
}

function cartaoBoasVindas() {
  if (estado.xp > 0 || estado.stats.licoes || estado.nivelFala) return '';
  return h('div', { class: 'card boas-vindas' },
    h('div', { class: 'boas-emoji' }, mascote('feliz', 64)),
    h('div', { class: 'boas-texto' },
      h('div', { class: 'boas-titulo' }, 'Por onde começar'),
      h('div', { class: 'boas-sub' }, 'Uma lição curta, um teste de nível ou a pergunta do dia. Dá para trocar depois. Tudo fica neste aparelho.')
    ),
    h('div', { class: 'boas-acoes' },
      h('button', { class: 'btn btn-verde', type: 'button', onclick: () => iniciarLicao(UNIDADES[0], UNIDADES[0].licoes[0]) }, 'PRIMEIRA LIÇÃO'),
      h('button', { class: 'btn btn-branco', type: 'button', onclick: telaNivel }, 'TESTE DE NÍVEL'),
      h('button', { class: 'btn btn-branco', type: 'button', onclick: telaPerguntaDia }, 'PERGUNTA DO DIA')
    )
  );
}

export function jaInstalado() {
  return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
}

function pareceIOS() {
  const ua = navigator.userAgent || '';
  return /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}

function faixaOffline() {
  if (!semRede) return '';
  return h('div', { class: 'faixa-offline', role: 'status' }, 'Sem internet agora. As lições e o seu progresso continuam neste aparelho.');
}

function cartaoInstalar() {
  if (jaInstalado() || localStorage.getItem('gringolingo:ocultar-instalar') === '1') return '';
  if (pedidoInstalar) {
    return h('div', { class: 'card instalar-card' },
      h('div', { class: 'revisao-titulo' }, '📥 Instalar o app'),
      h('p', { class: 'dica-dia-corpo' }, 'Fica no celular e abre em tela cheia. As lições continuam offline.'),
      h('div', { class: 'instalar-botoes' },
        h('button', {
          class: 'btn btn-verde',
          type: 'button',
          onclick: async () => {
            pedidoInstalar.prompt();
            try { await pedidoInstalar.userChoice; } catch {}
            definirPedidoInstalar(null);
            if (telaAtiva === 'inicial') telaInicial();
          }
        }, 'INSTALAR'),
        h('button', {
          class: 'btn btn-branco',
          type: 'button',
          onclick() {
            localStorage.setItem('gringolingo:ocultar-instalar', '1');
            if (telaAtiva === 'inicial') telaInicial();
          }
        }, 'AGORA NÃO')
      )
    );
  }
  if (!pareceIOS()) return '';
  return h('div', { class: 'card instalar-card' },
    h('div', { class: 'revisao-titulo' }, '📥 Instalar no iPhone'),
    h('p', { class: 'dica-dia-corpo' }, 'Toque em Compartilhar e depois em Adicionar à Tela de Início. O app abre sozinho e segue offline.'),
    h('button', {
      class: 'btn btn-branco',
      type: 'button',
      onclick() {
        localStorage.setItem('gringolingo:ocultar-instalar', '1');
        if (telaAtiva === 'inicial') telaInicial();
      }
    }, 'ENTENDI')
  );
}

function cartaoUnidade(u) {
  const aberta = unidadeDesbloqueada(u);
  const feitas = u.licoes.filter(licaoFeita).length;
  return h('div', { class: 'unidade', style: `--cor-unidade:${u.cor}` },
    h('div', { class: 'unidade-cab', style: `background-color:${u.cor}` },
      h('span', { class: 'unidade-emoji' }, u.emoji),
      h('div', {},
        h('div', { class: 'unidade-titulo' }, u.titulo),
        h('div', { class: 'unidade-sub' }, `${feitas}/${u.licoes.length} lições`)
      ),
      aberta ? '' : h('span', { class: 'cadeado' }, '🔒')
    ),
    h('div', { class: 'licoes' },
      u.licoes.map((l, idx) => {
        const liberada = aberta && licaoDesbloqueada(u, idx);
        const prog = estado.licoes[l.id];
        const estrelas = prog?.estrelas ?? 0;
        const b = h('button', {
          class: 'licao' + (liberada ? '' : ' bloqueada') + (estrelas ? ' feita' : ''),
          type: 'button',
          'aria-label': `${l.titulo}${/[.!?]$/.test(l.titulo) ? '' : '.'} ${liberada ? estrelas + ' de 3 estrelas' : 'bloqueada'}`
        },
          h('div', { class: 'licao-emoji', 'aria-hidden': 'true' }, liberada ? l.emoji : '🔒'),
          h('div', { class: 'licao-titulo' }, l.titulo),
          h('div', { class: 'estrelas', 'aria-hidden': 'true' }, [1, 2, 3].map(n => h('span', { class: estrelas >= n ? 'ganha' : '' }, '★')))
        );
        if (liberada) b.addEventListener('click', () => iniciarLicao(u, l));
        else b.disabled = true;
        return b;
      }),
      nodoChefao(u, aberta),
      nodoHistoria(u, aberta)
    )
  );
}

function nodoHistoria(u, aberta) {
  const historia = HISTORIAS.find(h2 => h2.unidade === u.id);
  if (!historia) return '';
  const completa = u.licoes.every(licaoFeita);
  const feita = !!estado.licoes['historia:' + u.id];
  const liberado = aberta && completa;
  const b = h('button', {
    class: 'licao historia-no' + (liberado ? '' : ' bloqueada') + (feita ? ' feita' : ''),
    type: 'button',
    'aria-label': `Diálogo "${historia.titulo}"${/[.!?]$/.test(historia.titulo) ? '' : '.'} ${feita ? 'concluído' : liberado ? 'liberado' : 'complete as 4 lições para liberar'}`
  },
    h('div', { class: 'licao-emoji', 'aria-hidden': 'true' }, liberado || feita ? historia.emoji : '🔒'),
    h('div', { class: 'licao-titulo' }, 'Diálogo'),
    h('div', { class: 'estrelas', 'aria-hidden': 'true' }, h('span', { class: feita ? 'ganha' : '' }, '★'))
  );
  if (liberado) b.addEventListener('click', () => iniciarHistoria(u, historia));
  else b.disabled = true;
  return b;
}

function nodoChefao(u, aberta) {
  const completa = u.licoes.every(licaoFeita);
  const vencido = !!estado.licoes['chefao:' + u.id];
  const liberado = aberta && completa;
  const b = h('button', {
    class: 'licao chefao' + (liberado ? '' : ' bloqueada') + (vencido ? ' feita' : ''),
    type: 'button',
    'aria-label': `Chefão de ${u.titulo}${/[.!?]$/.test(u.titulo) ? '' : '.'} ${vencido ? 'conquistado' : liberado ? 'liberado' : 'complete as 4 lições para liberar'}`
  },
    h('div', { class: 'licao-emoji', 'aria-hidden': 'true' }, liberado || vencido ? '👑' : '🔒'),
    h('div', { class: 'licao-titulo' }, 'Chefão'),
    h('div', { class: 'estrelas', 'aria-hidden': 'true' }, vencido ? h('span', { class: 'ganha' }, '★') : h('span', {}, '★'))
  );
  if (liberado) b.addEventListener('click', () => iniciarChefao(u));
  else b.disabled = true;
  return b;
}

function anelXp(pct, rotulo) {
  const valor = Math.max(0, Math.min(100, Math.round(pct)));
  const raio = 26;
  const volta = 2 * Math.PI * raio;
  const cheio = (valor / 100) * volta;
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 72 72');
  svg.setAttribute('class', 'anel-xp');
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', rotulo || `Progresso ${valor}%`);
  const fundo = document.createElementNS(ns, 'circle');
  fundo.setAttribute('cx', '36');
  fundo.setAttribute('cy', '36');
  fundo.setAttribute('r', String(raio));
  fundo.setAttribute('class', 'anel-trilho');
  const arco = document.createElementNS(ns, 'circle');
  arco.setAttribute('cx', '36');
  arco.setAttribute('cy', '36');
  arco.setAttribute('r', String(raio));
  arco.setAttribute('class', 'anel-valor');
  arco.setAttribute('stroke-dasharray', `${cheio.toFixed(1)} ${(volta - cheio).toFixed(1)}`);
  const numero = document.createElementNS(ns, 'text');
  numero.setAttribute('x', '36');
  numero.setAttribute('y', '41');
  numero.setAttribute('class', 'anel-num');
  numero.textContent = `${valor}%`;
  svg.append(fundo, arco, numero);
  return svg;
}
