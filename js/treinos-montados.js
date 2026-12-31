// Treinos montados na hora: papo, simulado, foco, caderno, junta, mês, surpresa e abertas.

import { estado, registrarSimulado, registrarPapo, registrarCompleta, registrarFoco, registrarCaderno, registrarJunta, registrarAberta, registrarMes, armarSurpresa, resumoSurpresa, marcarEspaco, revisarDeslize, INTERVALOS } from './game.js';
import { sons } from './audio.js';
import { temFala } from './exercises.js';
import { avaliarResposta } from './conversa.js';
import { termosDaFala, avaliarPalavra } from './caderno.js';
import { textoDaJunta, avaliarPassoJunta } from './grafico.js';
import { montarAbertas, avaliarAberta, textoDaAberta, textoDasAbertas, textoDoPreenchimento, textoDosConectores } from './pista.js';
import { montarMes, textoDoMes, textoDaSemana, rotuloSemana } from './visto.js';
import { textoDaSurpresa, textoDoRecorde } from './facil.js';
import { diasAoAcertar, textoVolta } from './espaco.js';
import { h } from './util.js';
import { montarPapo } from './lar.js';
import { montarSimulado, faixaDoSimulado } from './banca.js';
import { montarCompleta, faixaDaCompleta } from './completa.js';
import { T, app, timerDeTela, limparTela, registrarRota, voltarTela, diaLocalAgora, focarTela, calar, definirTelaAtiva } from './nucleo.js';
import { reconhecerFala, campoResposta, cartaoTutor, pintarFim, fecharNota, descartarVoz, finalizarGravacao, barraGravar, barraModelo } from './fala-comum.js';
import { novaCena, pintarCenaLista } from './motor-cenas.js';
import { relogioLivre } from './treinos-fluencia.js';
import { abrirSombra } from './telas-frases.js';
import { abrirTreino } from './mapa-treinos.js';
import { telaConversa } from './telas-conversa.js';
import { planoDaJunta } from './hub-treinos.js';
import { topoVoltar } from './telas-atalhos.js';

export function telaPapo() {
  calar();
  limparTela();
  descartarVoz();
  window.scrollTo(0, 0);
  definirTelaAtiva('papo');
  registrarRota('papo');
  papoSessao = null;
  const cena = montarPapo(diaLocalAgora());
  app.innerHTML = '';
  app.append(
    topoVoltar('💬 Conversa livre', () => voltarTela(telaConversa)),
    h('p', { class: 'ia-aviso' }, cena
      ? `Três assuntos de hoje: ${cena.assuntos.join(', ')}. Cada um tem uma pergunta de acompanhamento. A frase modelo só aparece depois.`
      : 'A conversa precisa de uma data válida.'),
    cena ? h('button', { class: 'btn btn-verde', type: 'button', onclick: abrirPapo }, 'COMEÇAR') : ''
  );
  focarTela();
}

function abrirPapo() {
  const cena = montarPapo(diaLocalAgora());
  if (!cena) return telaPapo();
  descartarVoz();
  papoSessao = novaCena(cena);
  pintarPapo();
}

export function pintarPapo() {
  pintarCenaLista(papoSessao, {
    rota: 'papo',
    aoLista: telaPapo,
    repintar: pintarPapo,
    avaliar: avaliarResposta,
    registrar: registrarPapo,
    tituloFim: 'Papo feito!'
  });
}

export function telaSimulado() {
  calar();
  limparTela();
  descartarVoz();
  window.scrollTo(0, 0);
  definirTelaAtiva('simulado');
  registrarRota('simulado');
  simuladoSessao = null;
  const cena = montarSimulado(diaLocalAgora());
  app.innerHTML = '';
  app.append(
    topoVoltar('🎯 Simulado remoto', () => voltarTela(telaConversa)),
    h('p', { class: 'ia-aviso' }, cena
      ? `Seis falas de treinos que você já fez: ${cena.rodadas.map(r => r.etapa).join(', ')}. A nota sai no fim. A frase modelo só aparece depois.`
      : 'O simulado precisa de uma data válida.'),
    cena ? h('button', { class: 'btn btn-verde', type: 'button', onclick: abrirSimulado }, 'COMEÇAR') : ''
  );
  focarTela();
}

function abrirSimulado() {
  const cena = montarSimulado(diaLocalAgora());
  if (!cena) return telaSimulado();
  descartarVoz();
  simuladoSessao = novaCena(cena);
  pintarSimulado();
}

export function pintarSimulado() {
  pintarCenaLista(simuladoSessao, {
    rota: 'simulado',
    aoLista: telaSimulado,
    repintar: pintarSimulado,
    avaliar: avaliarResposta,
    registrar: registrarSimulado,
    tituloFim: 'Simulado feito!',
    sub: nota => faixaDoSimulado(nota)
  });
}

export function telaCompleta() {
  calar();
  limparTela();
  descartarVoz();
  window.scrollTo(0, 0);
  definirTelaAtiva('completa');
  registrarRota('completa');
  completaSessao = null;
  const cena = montarCompleta(diaLocalAgora());
  app.innerHTML = '';
  app.append(
    topoVoltar('🎓 Entrevista completa', () => voltarTela(telaConversa)),
    h('p', { class: 'ia-aviso' }, cena
      ? 'Cinco treinos em sequência: Portfólio, Sistema, Salário, STAR, Pergunta. A nota sai no fim. A frase modelo só aparece depois.'
      : 'A entrevista precisa de uma data válida.'),
    cena ? h('ol', { id: 'completa-passos', 'aria-label': 'Cinco treinos da entrevista' },
      cena.rodadas.map(r => h('li', {}, r.etapa))
    ) : '',
    cena ? h('button', { class: 'btn btn-verde', type: 'button', onclick: abrirCompleta }, 'COMEÇAR') : ''
  );
  focarTela();
}

function abrirCompleta() {
  const cena = montarCompleta(diaLocalAgora());
  if (!cena) return telaCompleta();
  descartarVoz();
  completaSessao = novaCena(cena);
  pintarCompleta();
}

export function pintarCompleta() {
  pintarCenaLista(completaSessao, {
    rota: 'completa',
    aoLista: telaCompleta,
    repintar: pintarCompleta,
    avaliar: avaliarResposta,
    registrar: registrarCompleta,
    tituloFim: 'Entrevista feita!',
    sub: nota => faixaDaCompleta(nota),
    rotulo: s => `Treino ${s.i + 1} de ${s.cena.rodadas.length} · ${s.cena.rodadas[s.i].etapa}`
  });
}

function textoNotaFoco(nota) {
  const nome = T.FOCOS.find(f => f.id === nota.foco)?.nome || nota.foco;
  return `${nota.dia} · ${nome} · ${nota.nota} · ${T.faixaDoFoco(nota.nota)}`;
}

export function telaFoco() {
  calar();
  limparTela();
  descartarVoz();
  window.scrollTo(0, 0);
  definirTelaAtiva('foco');
  registrarRota('foco');
  focoSessao = null;
  const foco = T.FOCOS.find(f => f.id === focoEscolhido) || T.FOCOS[0];
  focoEscolhido = foco.id;
  const cena = T.montarFoco(diaLocalAgora(), foco.id);
  const notas = Array.isArray(estado.notasFoco) ? estado.notasFoco : [];
  app.innerHTML = '';
  app.append(
    topoVoltar('🧩 Entrevista por foco', () => voltarTela(telaConversa)),
    h('p', { class: 'ia-aviso' }, cena
      ? 'Cinco treinos do foco escolhido. A nota sai no fim e fica neste aparelho. A frase modelo só aparece depois.'
      : 'A entrevista precisa de uma data válida.'),
    h('div', { id: 'foco-escolha', class: 'fila-botoes', role: 'group', 'aria-label': 'Foco da entrevista' },
      T.FOCOS.map(item => h('button', {
        class: 'pilula',
        type: 'button',
        'aria-pressed': item.id === foco.id ? 'true' : 'false',
        onclick() {
          focoEscolhido = item.id;
          telaFoco();
        }
      }, item.nome))
    ),
    cena ? h('ol', { id: 'foco-passos', 'aria-label': 'Cinco treinos deste foco' },
      cena.rodadas.map(r => h('li', {}, r.etapa))
    ) : '',
    h('div', { class: 'card', id: 'foco-notas' },
      h('div', { class: 'nivel-titulo' }, 'Notas neste aparelho'),
      notas.length
        ? h('ol', { 'aria-label': 'Histórico de notas' }, notas.map(n => h('li', {}, textoNotaFoco(n))))
        : h('p', { class: 'revisao-sub' }, 'Ainda não há nota neste aparelho.')
    ),
    cena ? h('button', { class: 'btn btn-verde', type: 'button', onclick: abrirFoco }, 'COMEÇAR') : ''
  );
  focarTela();
}

function abrirFoco() {
  const cena = T.montarFoco(diaLocalAgora(), focoEscolhido);
  if (!cena) return telaFoco();
  descartarVoz();
  focoSessao = novaCena(cena);
  pintarFoco();
}

export function pintarFoco() {
  pintarCenaLista(focoSessao, {
    rota: 'foco',
    aoLista: telaFoco,
    repintar: pintarFoco,
    avaliar: avaliarResposta,
    registrar: d => registrarFoco({ ...d, foco: focoEscolhido }),
    tituloFim: 'Foco feito!',
    sub: nota => T.faixaDoFoco(nota),
    rotulo: s => `Treino ${s.i + 1} de ${s.cena.rodadas.length} · ${s.cena.rodadas[s.i].etapa}`
  });
}

export function telaSombra() {
  abrirSombra();
}

export function telaCaderno() {
  cadernoPalavra = '';
  cadernoFeedback = null;
  pintarCaderno();
}

function abrirPalavra(en) {
  if (!termosDaFala(estado.errosFala).some(item => item.en === en)) return telaCaderno();
  cadernoPalavra = en;
  cadernoFeedback = null;
  pintarCaderno();
}

export function pintarCaderno() {
  calar();
  limparTela();
  window.scrollTo(0, 0);
  definirTelaAtiva('caderno');
  registrarRota('caderno');
  const lista = termosDaFala(estado.errosFala);
  app.innerHTML = '';
  if (!cadernoPalavra) {
    app.append(
      topoVoltar('📒 Meu vocabulário', () => voltarTela(telaConversa)),
      h('p', { class: 'ia-aviso' }, 'Palavras que escaparam nas falas deste aparelho. Use cada uma numa frase curta.'),
      lista.length
        ? h('div', { role: 'list', 'aria-label': 'Palavras que escaparam nas falas' },
          ...lista.map(item => h('button', {
            class: 'card revisao',
            type: 'button',
            role: 'listitem',
            onclick: () => abrirPalavra(item.en)
          },
            h('div', { class: 'revisao-textos' },
              h('div', { class: 'revisao-titulo', lang: 'en' }, item.en),
              h('div', { class: 'revisao-sub' }, `${item.n} vez${item.n > 1 ? 'es' : ''} nas falas`)
            )
          ))
        )
        : h('p', { class: 'ia-aviso', role: 'status', 'data-foco': '1' }, 'Ainda não há palavra neste aparelho.')
    );
    focarTela();
    return;
  }
  const palavra = cadernoPalavra;
  const campo = campoResposta('Escreva uma frase em inglês...');
  const miolo = [
    topoVoltar('📒 Meu vocabulário', () => telaCaderno()),
    h('div', { class: 'revisao-sub', role: 'status', 'aria-live': 'polite' }, 'Uma frase com a palavra'),
    h('p', { class: 'sombra-frase', lang: 'en' }, palavra),
    h('p', { class: 'ia-aviso' }, 'Use a palavra numa frase de pelo menos três palavras.')
  ];
  if (cadernoFeedback) {
    campo.status.textContent = '';
    miolo.push(cartaoTutor(cadernoFeedback));
    miolo.push(barraModelo(cadernoFeedback.melhor, campo.status));
    miolo.push(campo.status);
    miolo.push(h('button', {
      class: 'btn btn-verde',
      type: 'button',
      onclick() {
        const aval = cadernoFeedback;
        const evento = registrarCaderno({
          xp: 10 + (aval.ok ? 8 : 0),
          acertos: aval.ok ? 1 : 0,
          respostas: 1,
          nota: aval.nota,
          errosFala: [],
          perfeita: false,
          comboMax: 0
        });
        cadernoPalavra = '';
        cadernoFeedback = null;
        pintarFim({
          titulo: aval.ok ? 'Palavra usada!' : 'Palavra revista',
          sub: palavra,
          nota: aval.nota,
          xp: 10 + (aval.ok ? 8 : 0) + (evento.bonusMissoes ?? 0),
          evento,
          destino: telaCaderno,
          painel: true,
          resumo: true
        });
      }
    }, 'CONCLUIR'));
  } else {
    miolo.push(barraGravar(campo.status));
    miolo.push(campo.status, campo.mic, campo.entrada);
    const conferir = h('button', { class: 'btn btn-verde', type: 'button', disabled: true }, 'CONFERIR');
    campo.entrada.addEventListener('input', () => {
      conferir.disabled = !campo.entrada.value.trim();
    });
    const enviar = async () => {
      if (!campo.entrada.value.trim() || cadernoFeedback) return;
      await finalizarGravacao();
      cadernoFeedback = avaliarPalavra(palavra, campo.entrada.value);
      if (cadernoFeedback.ok) sons.acerto();
      else sons.erro();
      pintarCaderno();
    };
    campo.entrada.addEventListener('keydown', e => {
      if (e.key === 'Enter') enviar();
    });
    conferir.addEventListener('click', () => { enviar(); });
    miolo.push(conferir);
  }
  app.append(h('div', {}, miolo));
  focarTela();
  if (!cadernoFeedback) campo.entrada.focus();
}

export function telaJunta() {
  juntaSessao = null;
  pintarJunta();
}

function abrirJunta() {
  const plano = planoDaJunta();
  for (const passo of plano.passos) {
    if (passo.tipo === 'frase') marcarEspaco(passo.en, passo.pt);
  }
  descartarVoz();
  juntaSessao = {
    plano,
    i: 0,
    acertos: 0,
    notas: [],
    feedback: null,
    quando: '',
    concluido: false
  };
  pintarJunta();
}

function concluirJunta() {
  if (!juntaSessao || juntaSessao.concluido) return;
  const nota = fecharNota(juntaSessao.notas);
  const xp = 10 + juntaSessao.acertos * 8;
  const evento = registrarJunta({
    xp,
    acertos: juntaSessao.acertos,
    respostas: juntaSessao.plano.passos.length,
    nota,
    errosFala: [],
    perfeita: false,
    comboMax: 0
  });
  juntaSessao.concluido = true;
  pintarFim({
    titulo: 'Semana junta!',
    sub: textoDaJunta(juntaSessao.plano),
    nota,
    xp: xp + (evento.bonusMissoes ?? 0),
    evento,
    destino: telaJunta,
    painel: true,
    resumo: true
  });
}

export function pintarJunta() {
  calar();
  limparTela();
  window.scrollTo(0, 0);
  definirTelaAtiva('junta');
  registrarRota('junta');
  if (!juntaSessao || juntaSessao.concluido) {
    const plano = planoDaJunta();
    app.innerHTML = '';
    app.append(
      topoVoltar('🗂️ A semana junta', () => voltarTela(telaConversa)),
      h('p', { class: 'ia-aviso' }, 'Vocabulário, frases mais erradas e a meta de minutos, neste aparelho.'),
      h('p', { class: 'ia-aviso', role: 'status', 'data-foco': '1' }, textoDaJunta(plano)),
      h('button', { class: 'btn btn-verde', type: 'button', onclick: abrirJunta }, 'COMEÇAR')
    );
    focarTela();
    return;
  }
  const passos = juntaSessao.plano.passos;
  const passo = passos[juntaSessao.i];
  const campo = campoResposta('Escreva em inglês...');
  const rotulo = passo.tipo === 'palavra' ? 'Palavra' : passo.tipo === 'frase' ? 'Frase' : 'Minutos';
  app.innerHTML = '';
  const miolo = [
    topoVoltar('🗂️ A semana junta', () => telaJunta()),
    h('div', { class: 'revisao-sub', role: 'status', 'aria-live': 'polite' }, `Passo ${juntaSessao.i + 1} de ${passos.length} · ${rotulo}`)
  ];
  if (passo.tipo === 'palavra') {
    miolo.push(h('p', { class: 'sombra-frase', lang: 'en' }, passo.en));
    miolo.push(h('p', { class: 'ia-aviso' }, passo.missao));
  } else {
    miolo.push(h('p', { class: 'sombra-frase' }, passo.missao));
  }
  if (juntaSessao.feedback) {
    campo.status.textContent = '';
    miolo.push(cartaoTutor(juntaSessao.feedback));
    if (juntaSessao.quando) miolo.push(h('p', { class: 'revisao-sub' }, juntaSessao.quando));
    miolo.push(barraModelo(juntaSessao.feedback.melhor, campo.status));
    miolo.push(campo.status);
    miolo.push(h('button', {
      class: 'btn btn-verde',
      type: 'button',
      onclick() {
        if (juntaSessao.i + 1 >= passos.length) concluirJunta();
        else {
          descartarVoz();
          juntaSessao.i++;
          juntaSessao.feedback = null;
          juntaSessao.quando = '';
          pintarJunta();
        }
      }
    }, juntaSessao.i + 1 >= passos.length ? 'CONCLUIR' : 'PRÓXIMA'));
  } else {
    miolo.push(barraGravar(campo.status));
    miolo.push(campo.status, campo.mic, campo.entrada);
    const conferir = h('button', { class: 'btn btn-verde', type: 'button', disabled: true }, 'CONFERIR');
    campo.entrada.addEventListener('input', () => {
      conferir.disabled = !campo.entrada.value.trim();
    });
    const enviar = async () => {
      if (!campo.entrada.value.trim() || juntaSessao.feedback) return;
      await finalizarGravacao();
      const aval = avaliarPassoJunta(passo, campo.entrada.value);
      if (passo.tipo === 'frase') {
        const dias = aval.ok ? diasAoAcertar(passo.caixa, INTERVALOS) : 1;
        revisarDeslize(passo.en, aval.ok);
        juntaSessao.quando = textoVolta(dias);
      }
      juntaSessao.notas.push(aval.nota);
      if (aval.ok) {
        juntaSessao.acertos++;
        sons.acerto();
      } else sons.erro();
      juntaSessao.feedback = aval;
      pintarJunta();
    };
    campo.entrada.addEventListener('keydown', e => {
      if (e.key === 'Enter') enviar();
    });
    conferir.addEventListener('click', () => { enviar(); });
    miolo.push(conferir);
  }
  app.append(h('div', {}, miolo));
  focarTela();
  if (!juntaSessao.feedback) campo.entrada.focus();
}

export function telaMes() {
  if (!estado.stats.meses) {
    registrarMes({
      xp: 10,
      nota: null,
      acertos: 0,
      respostas: 0,
      perfeita: false,
      comboMax: 0,
      errosFala: []
    });
  }
  pintarMes();
}

function pintarMes() {
  calar();
  limparTela();
  window.scrollTo(0, 0);
  definirTelaAtiva('mes');
  registrarRota('mes');
  const plano = montarMes(estado.painel, diaLocalAgora());
  app.innerHTML = '';
  app.append(
    topoVoltar('📆 O mês', () => voltarTela(telaConversa)),
    h('p', { class: 'ia-aviso' }, 'Notas, minutos e preenchimentos das últimas quatro semanas, neste aparelho.'),
    h('p', { class: 'ia-aviso', role: 'status', 'data-foco': '1' }, textoDoMes(plano)),
    ...plano.map(semana => h('div', { class: 'card' },
      h('div', { class: 'nivel-titulo' }, rotuloSemana(semana.inicio)),
      h('p', {}, textoDaSemana(semana))
    ))
  );
  focarTela();
}

export function telaSurpresa() {
  calar();
  limparTela();
  window.scrollTo(0, 0);
  definirTelaAtiva('surpresa');
  registrarRota('surpresa');
  const info = resumoSurpresa(diaLocalAgora());
  const treino = info.treino;
  app.innerHTML = '';
  const miolo = [
    topoVoltar('🎁 Treino surpresa', () => voltarTela(telaConversa)),
    h('p', { class: 'ia-aviso' }, 'Um treino por dia, neste aparelho. A sequência é só deste modo.'),
    h('p', { class: 'ia-aviso', role: 'status', 'data-foco': '1' }, `${textoDaSurpresa(treino, info)} ${textoDoRecorde(info.recorde)}`)
  ];
  if (treino) {
    miolo.push(h('button', {
      class: 'btn btn-verde',
      type: 'button',
      onclick() {
        armarSurpresa(treino.id);
        abrirTreino(treino.id);
      }
    }, info.feito ? 'REPETIR' : 'COMEÇAR'));
  }
  app.append(h('div', {}, miolo));
  focarTela();
}

export function telaAbertas() {
  abertaSessao = null;
  pintarAberta();
}

function abrirAberta() {
  const perguntas = montarAbertas(diaLocalAgora());
  descartarVoz();
  abertaSessao = {
    perguntas,
    i: 0,
    acertos: 0,
    notas: [],
    feedback: null,
    inicio: Date.now(),
    muletas: 0,
    concluido: false
  };
  pintarAberta();
}

function concluirAberta() {
  if (!abertaSessao || abertaSessao.concluido) return;
  const nota = fecharNota(abertaSessao.notas);
  const xp = 10 + abertaSessao.acertos * 8;
  const evento = registrarAberta({
    xp,
    acertos: abertaSessao.acertos,
    respostas: abertaSessao.perguntas.length,
    nota,
    errosFala: [],
    perfeita: false,
    comboMax: 0,
    muletas: abertaSessao.muletas
  });
  abertaSessao.concluido = true;
  pintarFim({
    titulo: 'Perguntas respondidas!',
    sub: textoDasAbertas(abertaSessao.perguntas),
    nota,
    xp: xp + (evento.bonusMissoes ?? 0),
    evento,
    destino: telaAbertas,
    painel: true,
    resumo: true
  });
}

function pulsarAberta() {
  if (!abertaSessao || abertaSessao.feedback || abertaSessao.concluido) return;
  const el = document.querySelector('[data-cronometro-aberta]');
  if (el) el.textContent = relogioLivre(Math.max(0, Math.round((Date.now() - abertaSessao.inicio) / 1000)));
  timerDeTela(pulsarAberta, 1000);
}

export function pintarAberta() {
  calar();
  limparTela();
  window.scrollTo(0, 0);
  definirTelaAtiva('abertas');
  registrarRota('abertas');
  const perguntas = abertaSessao?.perguntas || montarAbertas(diaLocalAgora());
  if (!abertaSessao || abertaSessao.concluido) {
    app.innerHTML = '';
    app.append(
      topoVoltar('💭 Perguntas abertas', () => voltarTela(telaConversa)),
      h('p', { class: 'ia-aviso' }, 'Cinco perguntas de entrevista, neste aparelho. Não há frase modelo. Um, like e basically ficam marcados.'),
      h('p', { class: 'ia-aviso', role: 'status', 'data-foco': '1' }, textoDasAbertas(perguntas)),
      ...perguntas.map((p, i) => h('div', { class: 'card' },
        h('div', { class: 'nivel-titulo' }, `${i + 1}. ${p.pt}`),
        h('p', { class: 'fala-en', lang: 'en' }, p.en)
      )),
      h('button', { class: 'btn btn-verde', type: 'button', onclick: abrirAberta }, 'COMEÇAR')
    );
    focarTela();
    return;
  }
  const pergunta = perguntas[abertaSessao.i];
  app.innerHTML = '';
  const miolo = [
    topoVoltar('💭 Perguntas abertas', () => telaAbertas()),
    h('div', { class: 'revisao-sub', role: 'status', 'aria-live': 'polite' }, `Pergunta ${abertaSessao.i + 1} de ${perguntas.length}`),
    h('p', { class: 'sombra-frase', lang: 'en' }, pergunta.en),
    h('p', { class: 'ia-aviso' }, pergunta.pt),
    h('div', {
      class: 'nota-grande',
      'data-cronometro-aberta': '1',
      role: 'timer',
      'aria-label': 'Tempo desta resposta'
    }, relogioLivre(Math.max(0, Math.round((Date.now() - abertaSessao.inicio) / 1000))))
  ];
  if (abertaSessao.feedback) {
    const aval = abertaSessao.feedback;
    miolo.push(h('p', { class: 'ia-aviso', role: 'status', 'data-foco': '1' }, `${textoDaAberta(aval)} ${textoDoPreenchimento(aval)} ${textoDosConectores(aval)}`));
    if (aval.partes?.length) {
      miolo.push(h('p', { class: 'fala-en', lang: 'en' }, aval.partes.map((p, i) => [
        p.preenchimento ? h('span', { class: 'preenchimento' }, p.t) : p.t,
        i + 1 < aval.partes.length ? ' ' : ''
      ])));
    }
    miolo.push(h('button', {
      class: 'btn btn-verde',
      type: 'button',
      onclick() {
        if (abertaSessao.i + 1 >= perguntas.length) concluirAberta();
        else {
          descartarVoz();
          abertaSessao.i++;
          abertaSessao.feedback = null;
          abertaSessao.inicio = Date.now();
          pintarAberta();
        }
      }
    }, abertaSessao.i + 1 >= perguntas.length ? 'CONCLUIR' : 'PRÓXIMA'));
  } else {
    const entrada = h('textarea', {
      class: 'entrada',
      lang: 'en',
      autocomplete: 'off',
      autocapitalize: 'off',
      spellcheck: 'false',
      placeholder: 'Fale ou escreva em inglês',
      'aria-label': 'Sua resposta em inglês'
    });
    const status = h('div', { class: 'ia-aviso', role: 'status' }, temFala
      ? 'Toque em Falar ou escreva. O relógio conta o tempo desta resposta.'
      : 'Sem microfone neste navegador. Escreva a resposta.');
    const mic = temFala
      ? h('button', { class: 'btn btn-branco', type: 'button', onclick: () => reconhecerFala(status, entrada) }, 'FALAR')
      : '';
    const contar = h('button', { class: 'btn btn-verde', type: 'button', disabled: true }, 'CONTAR');
    entrada.addEventListener('input', () => {
      contar.disabled = !entrada.value.trim();
    });
    const enviar = async () => {
      if (!entrada.value.trim() || abertaSessao.feedback) return;
      await finalizarGravacao();
      const segundos = Math.max(0, Math.round((Date.now() - abertaSessao.inicio) / 1000));
      const aval = avaliarAberta(entrada.value, segundos);
      abertaSessao.notas.push(aval.nota);
      abertaSessao.muletas += aval.preenchimentos?.length || 0;
      if (aval.ok) {
        abertaSessao.acertos++;
        sons.acerto();
      } else sons.erro();
      abertaSessao.feedback = aval;
      pintarAberta();
    };
    entrada.addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') enviar();
    });
    contar.addEventListener('click', () => { enviar(); });
    miolo.push(status, mic, entrada, contar);
  }
  app.append(h('div', {}, miolo));
  focarTela();
  if (!abertaSessao.feedback) {
    const campo = app.querySelector('textarea');
    if (campo) campo.focus();
    pulsarAberta();
  }
}

export let simuladoSessao = null;
export let papoSessao = null;
export let completaSessao = null;
export let focoSessao = null;
let focoEscolhido = 'frontend';
let cadernoPalavra = '';
let cadernoFeedback = null;
let juntaSessao = null;
let abertaSessao = null;

export function telasDeMontados() {
  return {
    simulado: telaSimulado,
    papo: telaPapo,
    completa: telaCompleta,
    foco: telaFoco,
    sombra: telaSombra,
    caderno: telaCaderno,
    junta: telaJunta,
    abertas: telaAbertas,
    mes: telaMes,
    surpresa: telaSurpresa
  };
}

export function rotasDeMontados() {
  return {
    simulado: () => (simuladoSessao && !simuladoSessao.concluido ? pintarSimulado() : telaSimulado()),
    papo: () => (papoSessao && !papoSessao.concluido ? pintarPapo() : telaPapo()),
    completa: () => (completaSessao && !completaSessao.concluido ? pintarCompleta() : telaCompleta()),
    foco: () => (focoSessao && !focoSessao.concluido ? pintarFoco() : telaFoco()),
    caderno: () => pintarCaderno(),
    junta: () => pintarJunta(),
    abertas: () => pintarAberta(),
    mes: () => telaMes(),
    surpresa: () => telaSurpresa()
  };
}
