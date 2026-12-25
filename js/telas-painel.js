// Painel da fala, resumo da semana, plano e histórico.

import { estado, definirMetaMinutos, deslizesVencidos, errosMaisComuns } from './game.js';
import { serieFala, resumoFala } from './pronuncia.js';
import { resumoSemana, sugestaoSemana } from './fluencia.js';
import { contarFaladas, lembreteMeta } from './opiniao.js';
import { somarSemana, textoMinutos, textoGrupo, lembreteMinutos, METAS_MINUTOS } from './semana.js';
import { CATEGORIAS as GRUPOS_HUB } from './hub.js';
import { h } from './util.js';
import { T, carregarTreinos, app, limparTela, registrarRota, voltarTela, diaLocalAgora, focarTela, calar, definirTelaAtiva } from './nucleo.js';
import { topoVoltar } from './fala-comum.js';
import { telaNivel, telaLivres } from './treinos-fluencia.js';
import { telaRapidos } from './treinos-opiniao.js';
import { telaContos, telaClaros, telaEnfases } from './treinos-escuta.js';
import { telaDeslizes } from './treinos-tecnico.js';
import { telaConversa } from './telas-conversa.js';

const LETRAS_SEMANA = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
const NOMES_SEMANA = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];

function diaDaSemana(iso) {
  const [ano, mes, dia] = iso.split('-').map(Number);
  return new Date(ano, mes - 1, dia).getDay();
}

function cartaoSemana() {
  const hojeIso = diaLocalAgora();
  const soma = somarSemana(estado.painel, hojeIso);
  const frase = textoMinutos(soma.segundos);
  const aviso = lembreteMinutos(soma.minutos, estado.metaMinutos, hojeIso);
  const teto = Number(estado.metaMinutos) || 0;
  const pct = teto ? Math.min(100, Math.round((soma.minutos / teto) * 100)) : 0;
  const card = h('div', { class: 'card', id: 'semana-falada', role: 'region', 'aria-label': `${frase} ${aviso}` },
    h('div', { class: 'nivel-titulo' }, 'Semana falada'),
    h('p', {}, frase),
    h('p', { class: 'revisao-sub' }, 'Cada resposta soma cerca de 12 segundos. Os grupos são os treinos da fluência.'),
    h('ul', { class: 'semana-grupos', 'aria-label': 'Treinos por grupo' },
      ...GRUPOS_HUB.map(c => h('li', {}, textoGrupo(soma.grupos[c.id] || 0, c.titulo)))
    ),
    h('p', { id: 'semana-lembrete' }, aviso),
    h('p', { class: 'ia-aviso' }, 'O lembrete fica nesta tela. O app não pede aviso do celular.'),
    h('div', {
      class: 'progresso',
      role: 'meter',
      'aria-valuemin': '0',
      'aria-valuemax': String(teto),
      'aria-valuenow': String(Math.min(soma.minutos, teto)),
      'aria-label': aviso,
      'aria-valuetext': aviso
    }, h('div', { style: `width:${pct}%` })),
    h('div', { class: 'metas', role: 'group', 'aria-label': 'Escolher meta semanal de minutos' },
      METAS_MINUTOS.map(m => h('button', {
        class: 'meta-opcao' + (m === estado.metaMinutos ? ' ativa' : ''),
        type: 'button',
        'aria-pressed': m === estado.metaMinutos ? 'true' : 'false',
        'aria-label': `${m} minutos`,
        onclick() {
          definirMetaMinutos(m);
          card.replaceWith(cartaoSemana());
          const barras = document.querySelector('.semana-fala');
          if (!barras) return;
          const agora = somarSemana(estado.painel, diaLocalAgora());
          const fraseNova = textoMinutos(agora.segundos);
          const avisoNovo = lembreteMinutos(agora.minutos, estado.metaMinutos, diaLocalAgora());
          barras.setAttribute('aria-label', `Nota média dos últimos 7 dias. ${fraseNova} ${avisoNovo}`);
        }
      }, String(m)))
    )
  );
  return card;
}

export function telaPainel() {
  if (!T) { carregarTreinos().then(() => telaPainel()); return; }
  calar();
  limparTela();
  window.scrollTo(0, 0);
  definirTelaAtiva('painel');
  registrarRota('painel');
  const serie = serieFala(estado.painel, diaLocalAgora());
  const resumo = resumoFala(serie);
  const historia = T.historicoFala(estado.painel, diaLocalAgora(), 14);
  const erros = errosMaisComuns(5);
  const fraseSemana = textoMinutos(somarSemana(estado.painel, diaLocalAgora()).segundos);
  const avisoSemana = lembreteMinutos(somarSemana(estado.painel, diaLocalAgora()).minutos, estado.metaMinutos, diaLocalAgora());
  app.innerHTML = '';
  const diasTexto = serie.map(d => {
    const indice = diaDaSemana(d.data);
    return d.media == null ? `${NOMES_SEMANA[indice]}: sem treino` : `${NOMES_SEMANA[indice]}: nota ${d.media}`;
  }).join('. ');
  const barras = h('div', { class: 'semana-fala', role: 'img', 'aria-label': `Notas dos últimos 7 dias. ${diasTexto}. ${fraseSemana} ${avisoSemana}` },
    serie.map(d => {
      const indice = diaDaSemana(d.data);
      const altura = d.media == null ? 6 : Math.max(8, Math.round(d.media * 0.88));
      return h('div', { class: 'semana-fala-col' },
        h('div', {
          class: 'col' + (d.media == null ? ' col-vazia' : ''),
          style: `height:${altura}px`,
          title: d.media == null ? `${NOMES_SEMANA[indice]}: sem treino` : `${NOMES_SEMANA[indice]}: ${d.media}`
        }),
        h('div', { class: 'semana-fala-dia' }, LETRAS_SEMANA[indice])
      );
    })
  );
  app.append(
    topoVoltar('📊 Painel da fala', () => voltarTela(telaConversa)),
    resumo.treinos
      ? h('div', { class: 'card' },
        h('div', { class: 'nivel-titulo' }, resumo.media == null ? 'Sem nota ainda' : `Média da semana: ${resumo.media}`),
        h('p', {}, resumo.precisao == null
          ? `${resumo.treinos} treino${resumo.treinos > 1 ? 's' : ''} em ${resumo.dias} dia${resumo.dias > 1 ? 's' : ''}.`
          : `Precisão ${resumo.precisao}% · ${resumo.acertos} de ${resumo.respostas} respostas certas.`),
        barras
      )
      : h('div', { class: 'card' },
        h('div', { class: 'nivel-titulo' }, 'Ainda sem treino'),
        h('p', {}, 'Termine um diálogo, uma sombra ou o desafio para ver o painel.'),
        barras
      ),
    cartaoSemana(),
    erros.length
      ? h('div', { class: 'card' },
        h('div', { class: 'nivel-titulo' }, 'Erros que mais voltam'),
        ...erros.map(e => h('div', { class: 'painel-erro' },
          h('div', { class: 'fala-en', lang: 'en' }, e.en),
          e.pt ? h('div', { class: 'fala-pt' }, e.pt) : '',
          h('span', { class: 'pilula' }, `${e.n} vez${e.n > 1 ? 'es' : ''}`)
        ))
      )
      : h('p', { class: 'ia-aviso' }, 'Quando uma frase escapar, ela aparece aqui.'),
    cartaoHistorico(historia),
    h('button', { class: 'btn btn-verde', type: 'button', onclick: telaDeslizes }, deslizesVencidos().length ? `REVISAR ${deslizesVencidos().length}` : 'DESLIZES DE FALA'),
    h('button', { class: 'btn btn-branco', type: 'button', onclick: telaResumo }, 'RESUMO DA SEMANA')
  );
  focarTela();
}

function barrasDaSemana(dias) {
  return h('div', { class: 'semana-fala', role: 'img', 'aria-label': 'Nota média desta semana, de segunda a domingo' },
    dias.map(d => {
      const indice = diaDaSemana(d.data);
      const vazio = d.media == null;
      const altura = vazio ? 6 : Math.max(8, Math.round(d.media * 0.88));
      return h('div', { class: 'semana-fala-col' },
        h('div', {
          class: 'col' + (vazio ? ' col-vazia' : ''),
          style: `height:${altura}px`,
          title: vazio ? `${NOMES_SEMANA[indice]}: sem treino` : `${NOMES_SEMANA[indice]}: ${d.media}`
        }),
        h('div', { class: 'semana-fala-dia' }, LETRAS_SEMANA[indice])
      );
    })
  );
}

export function telaResumo() {
  if (!T) { carregarTreinos().then(() => telaResumo()); return; }
  calar();
  limparTela();
  window.scrollTo(0, 0);
  definirTelaAtiva('resumo');
  registrarRota('resumo');
  const hojeIso = diaLocalAgora();
  const resumo = resumoSemana(estado.painel, hojeIso);
  const sugestao = sugestaoSemana({
    nivel: estado.nivelFala,
    perguntas: estado.stats.perguntas,
    reduzidas: estado.stats.reduzidas,
    verbos: estado.stats.verbosFala,
    livres: estado.stats.livres,
    media: resumo.media
  });
  const erros = errosMaisComuns(3);
  app.innerHTML = '';
  app.append(
    topoVoltar('📅 Resumo da semana', () => voltarTela(telaConversa)),
    h('p', { class: 'ia-aviso' }, 'O gráfico é desta semana, de segunda a domingo. Os contadores de perguntas, fala rápida, phrasal verbs e fala livre são do tempo todo, não só destes sete dias.'),
    h('div', { class: 'card' },
      h('div', { class: 'nivel-titulo' }, resumo.media == null ? 'Sem nota nesta semana' : `Média da semana: ${resumo.media}`),
      h('p', {}, resumo.treinos
        ? `${resumo.treinos} treino${resumo.treinos > 1 ? 's' : ''}${resumo.precisao == null ? '.' : `. Precisão ${resumo.precisao}%.`}`
        : 'Termine um teste, uma pergunta ou uma fala para pintar a barra.'),
      barrasDaSemana(resumo.dias)
    ),
    h('div', { class: 'card' },
      h('div', { class: 'nivel-titulo' }, 'Sugestão'),
      h('p', {}, sugestao)
    ),
    cartaoPlano(),
    h('div', { class: 'card' },
      h('div', { class: 'nivel-titulo' }, estado.nivelFala ? `Nível de fala ${estado.nivelFala}` : 'Nível de fala ainda aberto'),
      h('p', {}, `Perguntas ${estado.stats.perguntas} · fala rápida ${estado.stats.reduzidas} · phrasal verbs ${estado.stats.verbosFala} · fala livre ${estado.stats.livres}.`),
      h('p', {}, `Trabalho ${estado.stats.tecnicos} · idioms ${estado.stats.idiomas} · pergunta do dia ${estado.stats.diasPergunta}.`),
      h('p', {}, `Deslizes ${estado.stats.revisoesFala} · entrevista ${estado.stats.entrevistas} · histórias ${estado.stats.contos} · números ${estado.stats.numeros}.`),
      h('p', {}, `Opiniões ${estado.stats.opinioes} · cenas ${estado.stats.cenasFala} · respostas rápidas ${estado.stats.rapidos}.`),
      h('p', {}, `Relatos ${estado.stats.relatos} · reviews ${estado.stats.cortesias} · papo de call ${estado.stats.aquecimentos} · esclarecer ${estado.stats.esclarecimentos}.`),
      h('p', {}, `Demos ${estado.stats.demos} · prazos ${estado.stats.negociacoes} · STAR ${estado.stats.stars} · ênfase ${estado.stats.enfases}.`),
      h('p', {}, `Decisões ${estado.stats.decisoes} · pair ${estado.stats.pares} · plantões ${estado.stats.incidentes}.`),
      h('p', {}, `Retros ${estado.stats.retros} · onboardings ${estado.stats.chegadas} · conectores ${estado.stats.ligacoes}.`),
      h('p', {}, `Estimativas ${estado.stats.estimativas} · consensos ${estado.stats.consensos} · atendimentos ${estado.stats.atendimentos}.`),
      h('p', {}, `1:1 ${estado.stats.gestores} · perguntas finais ${estado.stats.finais} · viagens ${estado.stats.viagens} · revisões de 3 min ${estado.stats.misturas}.`),
      h('p', {}, `Linhas ${estado.stats.linhas} · slacks ${estado.stats.slacks} · sociais ${estado.stats.sociais} · termos ${estado.stats.termos}.`),
      h('p', {}, `Salários ${estado.stats.salarios} · projetos ${estado.stats.projetos} · sotaques ${estado.stats.sotaques} · desafios ${estado.stats.desafios}.`),
      h('p', {}, `Requisitos ${estado.stats.requisitos} · métricas ${estado.stats.metricas} · lições ${estado.stats.aprendizados} · passeios ${estado.stats.passeios}.`),
      h('p', {}, `Falhas ${estado.stats.falhas} · mentorias ${estado.stats.mentorias} · socorros ${estado.stats.socorros}.`),
      h('p', {}, `Palestras ${estado.stats.palestras} · dúvidas ${estado.stats.duvidas} · sinais ${estado.stats.sinais}.`),
      h('p', {}, `Sistemas ${estado.stats.sistemas} · códigos ${estado.stats.codigos} · colegas ${estado.stats.colegas} · simulados ${estado.stats.simulados}.`),
      h('p', {}, `Modelos ${estado.stats.modelos} · furos ${estado.stats.furos} · rotinas ${estado.stats.rotinas} · papos ${estado.stats.papos} · futuros ${estado.stats.futuros}.`),
      h('p', {}, `Culturas ${estado.stats.culturas} · aumentos ${estado.stats.aumentos} · rotas ${estado.stats.rotas}.`),
      h('p', {}, `Ao vivo ${estado.stats.vivos} · produto ${estado.stats.produtos} · perguntas ${estado.stats.fechos} · revisões ${estado.stats.espacos}.`),
      h('p', {}, `Mapas ${estado.stats.mapas} · pontos difíceis ${estado.stats.duros} · propostas ${estado.stats.propostas}.`),
      h('p', {}, `Narrados ${estado.stats.narras} · bancos ${estado.stats.bancos} · recusas ${estado.stats.recusas}.`),
      h('p', {}, `Sprints ${estado.stats.sprints} · decisões seguras ${estado.stats.seguros} · meetups ${estado.stats.meetups} · entrevistas completas ${estado.stats.completas}.`),
      h('p', {}, `Mesas ${estado.stats.rodadas} · migrações ${estado.stats.migras} · estreias ${estado.stats.estreias} · focos ${estado.stats.focos}.`),
      h('p', {}, `Cartas ${estado.stats.pokers} · contas de IA ${estado.stats.leigos} · ligações ${estado.stats.recrutas}.`),
      h('p', {}, `Desculpas ${estado.stats.culpas} · relâmpagos ${estado.stats.raios} · ofertas ${estado.stats.ofertas}.`),
      h('p', {}, `Esclarecimentos ${estado.stats.pedidos} · coberturas ${estado.stats.coberturas} · vídeos ${estado.stats.looms} · vocabulário ${estado.stats.cadernos}.`),
      h('p', {}, `Gráficos ${estado.stats.graficos} · handoffs ${estado.stats.handoffs} · elevadores ${estado.stats.elevadores} · semanas ${estado.stats.juntas}.`),
      h('p', {}, `Bugs raros ${estado.stats.pistas} · calmas ${estado.stats.calmas} · folgas ${estado.stats.folgas} · abertas ${estado.stats.abertas}.`),
      h('p', {}, `Respeito ${estado.stats.respeitos} · dívidas ${estado.stats.debitos} · indicações ${estado.stats.indicacoes}.`),
      h('p', {}, `Contrastes ${estado.stats.uxs} · fóruns ${estado.stats.foruns} · vistos ${estado.stats.vistos} · meses ${estado.stats.meses}.`),
      h('p', {}, `Facilitadores ${estado.stats.facils} · escolhas ${estado.stats.stacks} · sábados ${estado.stats.sabados} · surpresas ${estado.stats.surpresas}.`),
      h('p', {}, `Falhas ${estado.stats.brechas} · mudanças ${estado.stats.mudas} · chimarrões ${estado.stats.gauchos}.`),
      h('p', {}, `Radares ${estado.stats.radares} · aplausos ${estado.stats.aplausos} · gripes ${estado.stats.gripes}.`),
      h('p', {}, `Prazos com o PM ${estado.stats.pms} · laudos ${estado.stats.laudos} · rumos ${estado.stats.rumos}.`),
      h('p', {}, `Acessos ${estado.stats.acessos} · licenças ${estado.stats.licencas} · notas simples ${estado.stats.jargoes}.`),
      h('p', {}, `Bandeiras ${estado.stats.bandeiras} · gelos ${estado.stats.gelos} · limites ${estado.stats.limites}.`),
      h('p', {}, `Canários ${estado.stats.canarios} · despedidas ${estado.stats.despedidas} · repetições ${estado.stats.repeticoes}.`),
      h('p', {}, `Cargas ${estado.stats.cargas} · boletins ${estado.stats.boletins} · donos ${estado.stats.donos}.`),
      h('p', {}, `Manuais ${estado.stats.manuais} · lados verdes ${estado.stats.verdes} · certificados ${estado.stats.certificados}.`),
      h('p', {}, `Rebases ${estado.stats.rebases} · consultas ${estado.stats.consultas} · réplicas ${estado.stats.replicas}.`),
      h('p', {}, `Ensaios ${estado.stats.ensaios} · discos ${estado.stats.discos} · páginas ${estado.stats.paginas}.`),
      h('p', {}, `Squash ${estado.stats.squashes} · circuitos ${estado.stats.circuitos} · jobs ${estado.stats.jobs}.`),
      h('p', {}, `Colheitas ${estado.stats.colheitas} · sessões ${estado.stats.sessoes} · tanques ${estado.stats.tanques}.`),
      h('p', {}, `Sondas ${estado.stats.sondas} · sementes ${estado.stats.sementes} · registros ${estado.stats.registros}.`),
      h('p', {}, `Rastros ${estado.stats.rastros} · paradas ${estado.stats.paradas} · pods ${estado.stats.pods}.`),
      h('p', {}, `Lints ${estado.stats.lints} · origens ${estado.stats.origens} · links ${estado.stats.links}.`),
      h('p', {}, `Processadores ${estado.stats.cpus} · cópias ${estado.stats.copias} · estouros ${estado.stats.estouros}.`),
      h('p', {}, `Impasses ${estado.stats.impasses} · domínios ${estado.stats.dominios} · cartas mortas ${estado.stats.mortas}.`),
      h('p', {}, `Ponteiros ${estado.stats.ponteiros} · eleições ${estado.stats.eleicoes} · freios ${estado.stats.freios}.`),
      h('p', {}, `Pausas ${estado.stats.pausas} · derivas ${estado.stats.derivas} · descritores ${estado.stats.descritores}.`),
      h('p', {}, `Reservas ${estado.stats.reservas} · varreduras ${estado.stats.varreduras} · portas ${estado.stats.portas}.`),
      h('p', {}, `Inodos ${estado.stats.inodos} · saídas ${estado.stats.saidas} · manadas ${estado.stats.manadas}.`),
      h('p', {}, `Gotejos ${estado.stats.gotejos} · frios ${estado.stats.frios} · cadeados ${estado.stats.cadeados}.`),
      h('p', {}, `Cotas ${estado.stats.cotas} · ciclos ${estado.stats.ciclos} · zumbis ${estado.stats.zumbis}.`),
      h('p', {}, `Cisões ${estado.stats.cisoes} · rajadas ${estado.stats.rajadas} · brasas ${estado.stats.brasas}.`),
      h('p', {}, `Datagramas ${estado.stats.datagramas} · passes ${estado.stats.passes} · carimbos ${estado.stats.carimbos}.`),
      h('p', {}, `Pilhas ${estado.stats.pilhas} · canos ${estado.stats.canos} · giros ${estado.stats.giros}.`),
      h('p', {}, `Compactações ${estado.stats.compactas} · diários ${estado.stats.diarios} · vagões ${estado.stats.vagoes}.`),
      h('p', {}, `Corridas ${estado.stats.corridas} · índices ${estado.stats.indices} · percentis ${estado.stats.percentis}.`),
      h('p', {}, `Segredos ${estado.stats.segredos} · fantasmas ${estado.stats.fantasmas} · inteiros ${estado.stats.inteiros}.`),
      h('p', {}, `Filtros ${estado.stats.filtros} · ordens ${estado.stats.ordens} · provas ${estado.stats.provas}.`),
      h('p', {}, `Órfãos ${estado.stats.orfaos} · acenos ${estado.stats.acenos} · gastos ${estado.stats.gastos}.`),
      h('p', {}, `Instáveis ${estado.stats.instaveis} · duplicados ${estado.stats.duplicados} · apagões ${estado.stats.apagoes}.`),
      h('p', {}, `Replays ${estado.stats.replays} · ecos ${estado.stats.ecos} · leques ${estado.stats.leques}.`),
      h('p', {}, `Sagas ${estado.stats.sagas} · caixas ${estado.stats.caixas} · apagados ${estado.stats.apagados}.`),
      h('p', {}, `Esperas ${estado.stats.esperas} · cursores ${estado.stats.cursores} · filas ${estado.stats.filas}.`),
      h('p', {}, `Disjuntores ${estado.stats.disjuntores} · aluguéis ${estado.stats.alugueis} · pulsos ${estado.stats.pulsos}.`),
      h('p', {}, `Piscinas ${estado.stats.piscinas} · baldes ${estado.stats.baldes} · cercas ${estado.stats.cercas}.`),
      h('p', {}, `Tremores ${estado.stats.tremores} · portarias ${estado.stats.portarias} · colas ${estado.stats.colas}.`),
      h('p', {}, `Anteparos ${estado.stats.anteparos} · descartes ${estado.stats.descartes} · cronômetros ${estado.stats.cronometros}.`),
      h('p', {}, `Amostras ${estado.stats.amostras} · nichos ${estado.stats.nichos} · lacres ${estado.stats.lacres}.`),
      h('p', {}, `Semáforos ${estado.stats.semaforos} · barreiras ${estado.stats.barreiras} · trincos ${estado.stats.trincos}.`),
      h('p', {}, `Recuos ${estado.stats.recuos} · vigias ${estado.stats.vigias} · ampulhetas ${estado.stats.ampulhetas}.`),
      h('p', {}, `Caronas ${estado.stats.caronas} · venenos ${estado.stats.venenos} · faróis ${estado.stats.farois}.`),
      h('p', {}, `Âncoras ${estado.stats.ancoras} · malhas ${estado.stats.malhas} · fendas ${estado.stats.fendas}.`),
      h('p', {}, `Cofres ${estado.stats.cofres} · audiências ${estado.stats.audiencias} · revogações ${estado.stats.revogacoes}.`),
      h('p', {}, `Quóruns ${estado.stats.quoruns} · maiorias ${estado.stats.maiorias} · árbitros ${estado.stats.arbitros}.`),
      h('p', {}, `Líderes ${estado.stats.lideres} · mandatos ${estado.stats.mandatos} · seguidores ${estado.stats.seguidores}.`),
      h('p', {}, `Orquestradores ${estado.stats.orquestradores} · coreografias ${estado.stats.coreografias} · compensações ${estado.stats.compensacoes}.`),
      h('p', {}, `Primários ${estado.stats.primarios} · espelhos ${estado.stats.espelhos} · ascensões ${estado.stats.ascensoes}.`),
      h('p', {}, `Travessias ${estado.stats.travessias} · retaguardas ${estado.stats.retaguardas} · contornos ${estado.stats.contornos}.`),
      h('p', {}, `Rumores ${estado.stats.rumores} · reparos ${estado.stats.reparos} · deixas ${estado.stats.deixas}.`),
      h('p', {}, `Flocos ${estado.stats.flocos} · épocas ${estado.stats.epocas} · vetores ${estado.stats.vetores}.`),
      h('p', {}, `Sujeiras ${estado.stats.sujeiras} · instantâneos ${estado.stats.instantaneos} · seriais ${estado.stats.seriais}.`),
      h('p', {}, `Fomes ${estado.stats.fomes} · inversões ${estado.stats.inversoes} · idades ${estado.stats.idades}.`),
      h('p', {}, `Sidecars ${estado.stats.sidecars} · embaixadores ${estado.stats.embaixadores} · adaptadores ${estado.stats.adaptadores}.`),
      h('p', {}, `Bizantinos ${estado.stats.bizantinos} · partições ${estado.stats.particoes} · generais ${estado.stats.generais}.`),
      h('p', {}, `Wals ${estado.stats.wals} · lsns ${estado.stats.lsns} · checkpoints ${estado.stats.checkpoints}.`),
      h('p', {}, `Nonces ${estado.stats.nonces} · hmacs ${estado.stats.hmacs} · envelopes ${estado.stats.envelopes}.`),
      h('p', {}, `Leases ${estado.stats.leases} · renovações ${estado.stats.renovacoes} · vencimentos ${estado.stats.vencimentos}.`),
      h('p', {}, `Outboxes ${estado.stats.outboxes} · inboxes ${estado.stats.inboxes} · relays ${estado.stats.relays}.`),
      h('p', {}, `Offsets ${estado.stats.offsets} · lags ${estado.stats.lags} · acks ${estado.stats.acks}.`),
      h('p', {}, `Snapshots ${estado.stats.snapshots} · restores ${estado.stats.restores} · promotes ${estado.stats.promotes}.`),
      h('p', {}, `Blooms ${estado.stats.blooms} · cucos ${estado.stats.cucos} · esboços ${estado.stats.esbocos}.`),
      h('p', {}, `Merkles ${estado.stats.merkles} · radixes ${estado.stats.radixes} · tries ${estado.stats.tries}.`),
      h('p', {}, `Gossips ${estado.stats.gossips} · phis ${estado.stats.phis} · accruals ${estado.stats.accruals}.`),
      h('p', {}, `Hints ${estado.stats.hints} · vacuums ${estado.stats.vacuums} · freezes ${estado.stats.freezes}.`),
      h('p', {}, `Bitmaps ${estado.stats.bitmaps} · roarings ${estado.stats.roarings} · hypers ${estado.stats.hypers}.`),
      h('p', {}, `Crdts ${estado.stats.crdts} · lwws ${estado.stats.lwws} · orsets ${estado.stats.orsets}.`),
      h('p', {}, `Vectors ${estado.stats.vectors} · dots ${estado.stats.dots} · causals ${estado.stats.causals}.`),
      h('p', {}, `Shards ${estado.stats.shards} · rebalances ${estado.stats.rebalances} · splits ${estado.stats.splits}.`),
      h('p', {}, `Watermarks ${estado.stats.watermarks} · barriers ${estado.stats.barriers} · aligns ${estado.stats.aligns}.`),
      h('p', {}, `Witnesses ${estado.stats.witnesses} · voters ${estado.stats.voters} · learners ${estado.stats.learners}.`),
      h('p', {}, `Checksums ${estado.stats.checksums} · bulkheads ${estado.stats.bulkheads} · fallbacks ${estado.stats.fallbacks}.`),
      h('p', {}, `Tombstones ${estado.stats.tombstones} · purges ${estado.stats.purges} · reclaims ${estado.stats.reclaims}.`),
      h('p', {}, `Journals ${estado.stats.journals} · segments ${estado.stats.segments} · spills ${estado.stats.spills}.`),
      h('p', {}, `Stripes ${estado.stats.stripes} · parities ${estado.stats.parities} · rebuilds ${estado.stats.rebuilds}.`),
      h('p', {}, `Epochs ${estado.stats.epochs} · ballots ${estado.stats.ballots} · fences ${estado.stats.fences}.`),
      h('p', {}, `Flushes ${estado.stats.flushes} · memtables ${estado.stats.memtables} · extents ${estado.stats.extents}.`),
      h('p', {}, `Manifests ${estado.stats.manifests} · hedges ${estado.stats.hedges} · debounces ${estado.stats.debounces}.`),
      h('p', {}, `Sstables ${estado.stats.sstables} · latches ${estado.stats.latches} · throttles ${estado.stats.throttles}.`),
      h('p', {}, `Iterators ${estado.stats.iterators} · pagers ${estado.stats.pagers} · evicts ${estado.stats.evicts}.`),
      h('p', {}, `Histograms ${estado.stats.histograms} · gauges ${estado.stats.gauges} · backfills ${estado.stats.backfills}.`),
      h('p', {}, `Skews ${estado.stats.skews} · hotspots ${estado.stats.hotspots} · tails ${estado.stats.tails}.`),
      h('p', {}, `Slos ${estado.stats.slos} · slis ${estado.stats.slis} · probes ${estado.stats.probes}.`),
      h('p', {}, `Traces ${estado.stats.traces} · scrapes ${estado.stats.scrapes} · rollups ${estado.stats.rollups}.`),
      h('p', {}, `Webhooks ${estado.stats.webhooks} · fanouts ${estado.stats.fanouts} · ingests ${estado.stats.ingests}.`),
      h('p', {}, `Otels ${estado.stats.otels} · samplers ${estado.stats.samplers} · exemplars ${estado.stats.exemplars}.`),
      h('p', {}, `Egresses ${estado.stats.egresses} · gateways ${estado.stats.gateways} · failovers ${estado.stats.failovers}.`),
      h('p', {}, `Oncalls ${estado.stats.oncalls} · severities ${estado.stats.severities} · incidents ${estado.stats.incidents}.`),
      h('p', {}, lembreteMeta(contarFaladas(estado.painel, hojeIso), estado.metaFala, hojeIso))
    ),
    erros.length
      ? h('div', { class: 'card' },
        h('div', { class: 'nivel-titulo' }, 'Erros que mais voltam'),
        ...erros.map(e => h('div', { class: 'painel-erro' },
          h('div', { class: 'fala-en', lang: 'en' }, e.en),
          e.pt ? h('div', { class: 'fala-pt' }, e.pt) : ''
        ))
      )
      : '',
    h('button', { class: 'btn btn-branco', type: 'button', onclick: telaNivel }, 'TESTE DE NÍVEL')
  );
  focarTela();
}

function cartaoPlano() {
  const plano = T.planoDaSemana({
    deslizes: deslizesVencidos().length,
    padroes: estado.padroes
  });
  return h('div', { class: 'card' },
    h('div', { class: 'nivel-titulo' }, 'Plano da semana'),
    h('p', {}, 'Treinos a partir do que já escapou na fala.'),
    ...plano.map(item => h('div', { class: 'plano-item' },
      h('div', { class: 'revisao-titulo' }, item.titulo),
      h('p', {}, item.porque),
      h('button', {
        class: 'btn btn-branco',
        type: 'button',
        'aria-label': T.nomeDoTreino(item.titulo),
        onclick: () => abrirPlano(item.id)
      }, 'TREINAR')
    ))
  );
}

function abrirPlano(id) {
  const destinos = {
    deslize: telaDeslizes,
    conto: telaContos,
    enfase: telaEnfases,
    claro: telaClaros,
    rapido: telaRapidos,
    livre: telaLivres
  };
  (destinos[id] || telaConversa)();
}

function cartaoHistorico(dias) {
  const maxTreinos = Math.max(1, ...dias.map(d => d.treinos));
  return h('div', { class: 'card' },
    h('div', { class: 'nivel-titulo' }, 'Últimos 14 dias'),
    h('p', {}, T.rotuloHistorico(dias)),
    h('div', { class: 'historico-fala', 'aria-hidden': 'true' },
      dias.map(d => h('div', { class: 'historico-col' },
        h('div', {
          class: 'historico-acerto' + (d.precisao == null ? ' historico-vazio' : ''),
          style: `height:${d.precisao == null ? 6 : Math.max(8, Math.round(d.precisao * 0.64))}px`
        }),
        h('div', {
          class: 'historico-treino' + (d.treinos ? '' : ' historico-vazio'),
          style: `height:${d.treinos ? Math.max(8, Math.round(d.treinos / maxTreinos * 48)) : 6}px`
        }),
        h('div', { class: 'historico-dia' }, d.data.slice(8))
      ))
    ),
    h('div', { class: 'historico-legenda' },
      h('span', {}, 'Verde: treinos'),
      h('span', {}, 'Azul: acerto')
    )
  );
}
