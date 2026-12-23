import './armazem.js';
import { UNIDADES, HISTORIAS } from './data.js';
import { mascote } from './mascote.js';
import { registrarEvento, registrarAberturaDoDia } from './metricas.js';
import { estado, streakAtual, streakEmRisco, nivelInfo, definirMetaFala, ativarSync, mesclarDeOutraAba, limparEstadoMemoria, xpDoDia, metaBatida, definirMeta, semanaAtual, missoesDeHoje, tentarReenviar, observarPendencia, enfileirarMudanca, syncLigado, METAS, METAS_FALA } from './game.js';
import { destravarAudio, aoCarregarVozes } from './audio.js';
import { contarFaladas, lembreteMeta } from './opiniao.js';
import { somarSemana, lembreteMinutos } from './semana.js';
import { dicaDoDia } from './dicas.js';
import { h } from './util.js';
import { nuvemConfigurada, sessaoAtual, aoMudarAuth } from './nuvem.js';
import { modoDebug, contextoDoLog } from './erros.js';
import { app, mostrarResultado, usuarioEmail, telaAtiva, syncPendente, semRede, pedidoInstalar, authCarregando, geracaoAuth, limparTela, TELAS_POR_NOME, normalizarHistorico, aoVoltarDoNavegador, diaLocalAgora, pintarBarraDoSistema, focarTela, botaoTema, definirTelaAtiva, definirAvisoPerfil, definirSessao, definirPedidoInstalar, definirDesafioAtivo, definirAvisoPendente, definirAuthCarregando, definirSemRede, definirSyncPendente, definirGeracaoAuth, definirUsuarioEmail } from './nucleo.js';
import { chipSync, descartarVoz } from './fala-comum.js';
import { telaSondas, pintarSonda, telaSementes, pintarSemente, telaRegistros, pintarRegistro, telaRastros, pintarRastro, telaParadas, pintarParada, telaPods, pintarPod, telaLints, pintarLint, telaOrigens, pintarOrigem, telaLinks, pintarLink, telaCpus, pintarCpu, telaCopias, pintarCopia, telaEstouros, pintarEstouro, sondaSessao, sementeSessao, registroSessao, rastroSessao, paradaSessao, podSessao, lintSessao, origemSessao, linkSessao, cpuSessao, copiaSessao, estouroSessao } from './cenas-operacao.js';
import { telaFlushes, pintarFlush, telaMemtables, pintarMemtable, telaExtents, pintarExtent, telaManifests, pintarManifest, telaHedges, pintarHedge, telaDebounces, pintarDebounce, telaSstables, pintarSstable, telaLatches, pintarLatch, telaThrottles, pintarThrottle, telaIterators, pintarIterator, telaPagers, pintarPager, telaEvicts, pintarEvict, flushSessao, memtableSessao, extentSessao, manifestSessao, hedgeSessao, debounceSessao, sstableSessao, latchSessao, throttleSessao, iteratorSessao, pagerSessao, evictSessao } from './cenas-lsm.js';
import { telaHistograms, pintarHistogram, telaGauges, pintarGauge, telaBackfills, pintarBackfill, telaSkews, pintarSkew, telaHotspots, pintarHotspot, telaTails, pintarTail, telaSlos, pintarSlo, telaSlis, pintarSli, telaProbes, pintarProbe, telaTraces, pintarTrace, telaScrapes, pintarScrape, telaRollups, pintarRollup, telaWebhooks, pintarWebhook, telaFanouts, pintarFanout, telaIngests, pintarIngest, telaOtels, pintarOtel, telaSamplers, pintarSampler, telaExemplars, pintarExemplar, telaEgresses, pintarEgress, telaGateways, pintarGateway, telaFailovers, pintarFailover, telaOncalls, pintarOncall, telaSeverities, pintarSeverity, telaIncidents, pintarIncident, histogramSessao, gaugeSessao, backfillSessao, skewSessao, hotspotSessao, tailSessao, sloSessao, sliSessao, probeSessao, traceSessao, scrapeSessao, rollupSessao, webhookSessao, fanoutSessao, ingestSessao, otelSessao, samplerSessao, exemplarSessao, egressSessao, gatewaySessao, failoverSessao, oncallSessao, severitySessao, incidentSessao } from './cenas-observabilidade.js';
import { telaManuais, pintarManual, telaVerdes, pintarVerde, telaCertificados, pintarCertificado, telaRebases, pintarRebase, telaConsultas, pintarConsulta, telaReplicas, pintarReplica, telaEnsaios, pintarEnsaio, telaDiscos, pintarDisco, telaPaginas, pintarPagina, telaSquashes, pintarSquash, telaCircuitos, pintarCircuito, telaJobs, pintarJob, telaColheitas, pintarColheita, telaSessoes, pintarSessao, telaTanques, pintarTanque, manualSessao, verdeSessao, certificadoSessao, rebaseSessao, consultaSessao, replicaSessao, ensaioSessao, discoSessao, paginaSessao, squashSessao, circuitoSessao, jobSessao, colheitaSessao, sessaoFala, tanqueSessao } from './cenas-entrega.js';
import { telaSegredos, pintarSegredo, telaFantasmas, pintarFantasma, telaInteiros, pintarInteiro, telaFiltros, pintarFiltro, telaOrdens, pintarOrdem, telaProvas, pintarProva, telaOrfaos, pintarOrfao, telaAcenos, pintarAceno, telaGastos, pintarGasto, telaInstaveis, pintarInstavel, telaDuplicados, pintarDuplicado, telaApagoes, pintarApagao, telaReplays, pintarReplay, telaEcos, pintarEco, telaLeques, pintarLeque, segredoSessao, fantasmaSessao, inteiroSessao, filtroSessao, ordemSessao, provaSessao, orfaoSessao, acenoSessao, gastoSessao, instavelSessao, duplicadoSessao, apagaoSessao, replaySessao, ecoSessao, lequeSessao } from './cenas-integridade.js';
import { telaFlocos, pintarFloco, telaEpocas, pintarEpoca, telaVetores, pintarVetor, telaSujeiras, pintarSujeira, telaInstantaneos, pintarInstantaneo, telaSeriais, pintarSerial, telaFomes, pintarFome, telaInversoes, pintarInversao, telaIdades, pintarIdade, telaSidecars, pintarSidecar, telaEmbaixadores, pintarEmbaixador, telaAdaptadores, pintarAdaptador, telaBizantinos, pintarBizantino, telaParticoes, pintarParticao, telaGenerais, pintarGeneral, flocoSessao, epocaSessao, vetorSessao, sujeiraSessao, instantaneoSessao, serialSessao, fomeSessao, inversaoSessao, idadeSessao, sidecarSessao, embaixadorSessao, adaptadorSessao, bizantinoSessao, particaoSessao, generalSessao } from './cenas-isolamento.js';
import { telaImpasses, pintarImpasse, telaDominios, pintarDominio, telaMortas, pintarMorta, telaPonteiros, pintarPonteiro, telaEleicoes, pintarEleicao, telaFreios, pintarFreio, telaPausas, pintarPausa, telaDerivas, pintarDeriva, telaDescritores, pintarDescritor, telaReservas, pintarReserva, telaVarreduras, pintarVarredura, telaPortas, pintarPorta, telaInodos, pintarInodo, telaSaidas, pintarSaida, telaManadas, pintarManada, telaGotejos, pintarGotejo, telaFrios, pintarFrio, telaCadeados, pintarCadeado, impasseSessao, dominioSessao, mortaSessao, ponteiroSessao, eleicaoSessao, freioSessao, pausaSessao, derivaSessao, descritorSessao, reservaSessao, varreduraSessao, portaSessao, inodoSessao, saidaSessao, manadaSessao, gotejoSessao, frioSessao, cadeadoSessao } from './cenas-processos.js';
import { telaCotas, pintarCota, telaCiclos, pintarCiclo, telaZumbis, pintarZumbi, telaCisoes, pintarCisao, telaRajadas, pintarRajada, telaBrasas, pintarBrasa, telaDatagramas, pintarDatagrama, telaPasses, pintarPasse, telaCarimbos, pintarCarimbo, telaPilhas, pintarPilha, telaCanos, pintarCano, telaGiros, pintarGiro, telaCompactas, pintarCompacta, telaDiarios, pintarDiario, telaVagoes, pintarVagao, telaCorridas, pintarCorrida, telaIndices, pintarIndice, telaPercentis, pintarPercentil, cotaSessao, cicloSessao, zumbiSessao, cisaoSessao, rajadaSessao, brasaSessao, datagramaSessao, passeSessao, carimboSessao, pilhaSessao, canoSessao, giroSessao, compactaSessao, diarioSessao, vagaoSessao, corridaSessao, indiceSessao, percentilSessao } from './cenas-limites.js';
import { telaSagas, pintarSaga, telaCaixas, pintarCaixa, telaApagados, pintarApagado, telaEsperas, pintarEspera, telaCursores, pintarCursor, telaFilas, pintarFila, telaDisjuntores, pintarDisjuntor, telaAlugueis, pintarAluguel, telaPulsos, pintarPulso, telaPiscinas, pintarPiscina, telaBaldes, pintarBalde, telaCercas, pintarCerca, telaTremores, pintarTremor, telaPortarias, pintarPortaria, telaColas, pintarCola, telaAnteparos, pintarAnteparo, telaDescartes, pintarDescarte, telaCronometros, pintarCronometro, sagaSessao, caixaSessao, apagadoSessao, esperaSessao, cursorSessao, filaSessao, disjuntorSessao, aluguelSessao, pulsoSessao, piscinaSessao, baldeSessao, cercaSessao, tremorSessao, portariaSessao, colaSessao, anteparoSessao, descarteSessao, cronometroSessao } from './cenas-filas.js';
import { telaAmostras, pintarAmostra, telaNichos, pintarNicho, telaLacres, pintarLacre, telaSemaforos, pintarSemaforo, telaBarreiras, pintarBarreira, telaTrincos, pintarTrinco, telaRecuos, pintarRecuo, telaVigias, pintarVigia, telaAmpulhetas, pintarAmpulheta, telaCaronas, pintarCarona, telaVenenos, pintarVeneno, telaFarois, pintarFarol, telaAncoras, pintarAncora, telaMalhas, pintarMalha, telaFendas, pintarFenda, telaCofres, pintarCofre, telaAudiencias, pintarAudiencia, telaRevogacoes, pintarRevogacao, amostraSessao, nichoSessao, lacreSessao, semaforoSessao, barreiraSessao, trincoSessao, recuoSessao, vigiaSessao, ampulhetaSessao, caronaSessao, venenoSessao, farolSessao, ancoraSessao, malhaSessao, fendaSessao, cofreSessao, audienciaSessao, revogacaoSessao } from './cenas-acesso.js';
import { telaQuoruns, pintarQuorum, telaMaiorias, pintarMaioria, telaArbitros, pintarArbitro, telaLideres, pintarLider, telaMandatos, pintarMandato, telaSeguidores, pintarSeguidor, telaOrquestradores, pintarOrquestrador, telaCoreografias, pintarCoreografia, telaCompensacoes, pintarCompensacao, telaPrimarios, pintarPrimario, telaEspelhos, pintarEspelho, telaAscensoes, pintarAscensao, telaTravessias, pintarTravessia, telaRetaguardas, pintarRetaguarda, telaContornos, pintarContorno, telaRumores, pintarRumor, telaReparos, pintarReparo, telaDeixas, pintarDeixa, quorumSessao, maioriaSessao, arbitroSessao, liderSessao, mandatoSessao, seguidorSessao, orquestradorSessao, coreografiaSessao, compensacaoSessao, primarioSessao, espelhoSessao, ascensaoSessao, travessiaSessao, retaguardaSessao, contornoSessao, rumorSessao, reparoSessao, deixaSessao } from './cenas-consenso.js';
import { telaWals, pintarWal, telaLsns, pintarLsn, telaCheckpoints, pintarCheckpoint, telaNonces, pintarNonce, telaHmacs, pintarHmac, telaEnvelopes, pintarEnvelope, telaLeases, pintarLease, telaRenovacoes, pintarRenovacao, telaVencimentos, pintarVencimento, telaOutboxes, pintarOutbox, telaInboxes, pintarInbox, telaRelays, pintarRelay, telaOffsets, pintarOffset, telaLags, pintarLag, telaAcks, pintarAck, telaSnapshots, pintarSnapshot, telaRestores, pintarRestore, telaPromotes, pintarPromote, walSessao, lsnSessao, checkpointSessao, nonceSessao, hmacSessao, envelopeSessao, leaseSessao, renovacaoSessao, vencimentoSessao, outboxSessao, inboxSessao, relaySessao, offsetSessao, lagSessao, ackSessao, snapshotSessao, restoreSessao, promoteSessao } from './cenas-registro.js';
import { telaBrechas, pintarBrecha, telaMudas, pintarMuda, telaGauchos, pintarGaucho, telaRadares, pintarRadar, telaAplausos, pintarAplauso, telaGripes, pintarGripe, telaPms, pintarPm, telaLaudos, pintarLaudo, telaRumos, pintarRumo, telaAcessos, pintarAcesso, telaLicencas, pintarLicenca, telaJargoes, pintarJargao, telaBandeiras, pintarBandeira, telaGelos, pintarGelo, telaLimites, pintarLimite, telaCanarios, pintarCanario, telaDespedidas, pintarDespedida, telaRepeticoes, pintarRepeticao, telaCargas, pintarCarga, telaBoletins, pintarBoletim, telaDonos, pintarDono, brechaSessao, mudaSessao, gauchoSessao, radarSessao, aplausoSessao, gripeSessao, pmSessao, laudoSessao, rumoSessao, acessoSessao, licencaSessao, jargaoSessao, bandeiraSessao, geloSessao, limiteSessao, canarioSessao, despedidaSessao, repeticaoSessao, cargaSessao, boletimSessao, donoSessao } from './cenas-combinados.js';
import { telaBlooms, pintarBloom, telaCucos, pintarCuco, telaEsbocos, pintarEsboco, telaMerkles, pintarMerkle, telaRadixes, pintarRadix, telaTries, pintarTrie, telaGossips, pintarGossip, telaPhis, pintarPhi, telaAccruals, pintarAccrual, telaHints, pintarHint, telaVacuums, pintarVacuum, telaFreezes, pintarFreeze, telaBitmaps, pintarBitmap, telaRoarings, pintarRoaring, telaHypers, pintarHyper, telaCrdts, pintarCrdt, telaLwws, pintarLww, telaOrsets, pintarOrset, telaVectors, pintarVector, telaDots, pintarDot, telaCausals, pintarCausal, bloomSessao, cucoSessao, esbocoSessao, merkleSessao, radixSessao, trieSessao, gossipSessao, phiSessao, accrualSessao, hintSessao, vacuumSessao, freezeSessao, bitmapSessao, roaringSessao, hyperSessao, crdtSessao, lwwSessao, orsetSessao, vectorSessao, dotSessao, causalSessao } from './cenas-estruturas.js';
import { telaShards, pintarShard, telaRebalances, pintarRebalance, telaSplits, pintarSplit, telaWatermarks, pintarWatermark, telaBarriers, pintarBarrier, telaAligns, pintarAlign, telaWitnesses, pintarWitness, telaVoters, pintarVoter, telaLearners, pintarLearner, telaChecksums, pintarChecksum, telaBulkheads, pintarBulkhead, telaFallbacks, pintarFallback, telaTombstones, pintarTombstone, telaPurges, pintarPurge, telaReclaims, pintarReclaim, telaJournals, pintarJournal, telaSegments, pintarSegment, telaSpills, pintarSpill, telaStripes, pintarStripe, telaParities, pintarParity, telaRebuilds, pintarRebuild, telaEpochs, pintarEpoch, telaBallots, pintarBallot, telaFences, pintarFence, shardSessao, rebalanceSessao, splitSessao, watermarkSessao, barrierSessao, alignSessao, witnessSessao, voterSessao, learnerSessao, checksumSessao, bulkheadSessao, fallbackSessao, tombstoneSessao, purgeSessao, reclaimSessao, journalSessao, segmentSessao, spillSessao, stripeSessao, paritySessao, rebuildSessao, epochSessao, ballotSessao, fenceSessao } from './cenas-shards.js';
import { telaPistas, pintarPista, telaCalmas, pintarCalma, telaFolgas, pintarFolga, telaRespeitos, pintarRespeito, telaDebitos, pintarDebito, telaIndicacoes, pintarIndicacao, telaUx, pintarUx, telaForum, pintarForum, telaVisto, pintarVisto, telaFacils, pintarFacil, telaStacks, pintarStack, telaSabados, pintarSabado, pistaSessao, calmaSessao, folgaSessao, respeitoSessao, debitoSessao, indicacaoSessao, uxSessao, forumSessao, vistoSessao, facilSessao, stackSessao, sabadoSessao } from './cenas-vida.js';
import { futuroSessao, culturaSessao, aumentoSessao, rotaSessao, vivoSessao, produtoSessao, fechoSessao, mapaSessao, duroSessao, propostaSessao, narraSessao, bancoSessao, recusaSessao, telaCulturas, pintarCultura, telaAumentos, pintarAumento, telaRotas, pintarRota, telaVivos, pintarVivo, telaProdutos, pintarProduto, telaFechos, pintarFecho, telaNarras, pintarNarra, telaBancos, pintarBanco, telaRecusas, pintarRecusa, telaMapas, pintarMapa, telaDuros, pintarDuro, telaPropostas, pintarProposta, telaFuturos, pintarFuturo } from './cenas-carreira.js';
import { telaSprints, pintarSprint, telaSeguros, pintarSeguro, telaMeetups, pintarMeetup, telaRodadas, pintarRodada, telaMigras, pintarMigra, telaEstreias, pintarEstreia, telaPokers, pintarPoker, telaLeigos, pintarLeigo, telaRecrutas, pintarRecruta, telaCulpas, pintarCulpa, telaRaios, pintarRaio, telaOfertas, pintarOferta, telaPedidos, pintarPedido, telaCoberturas, pintarCobertura, telaLooms, pintarLoom, telaGraficos, pintarGrafico, telaHandoffs, pintarHandoff, telaElevadores, pintarElevador, sprintSessao, seguroSessao, meetupSessao, rodadaSessao, migraSessao, estreiaSessao, pokerSessao, leigoSessao, recrutaSessao, culpaSessao, raioSessao, ofertaSessao, pedidoSessao, coberturaSessao, loomSessao, graficoSessao, handoffSessao, elevadorSessao } from './cenas-equipe.js';
import { gestorSessao, finalSessao, viagemSessao, linhaSessao, slackSessao, socialSessao, termoSessao, salarioSessao, projetoSessao, falhaSessao, mentoriaSessao, socorroSessao, palestraSessao, duvidaSessao, sinalSessao, sistemaSessao, codigoSessao, colegaSessao, modeloSessao, furoSessao, rotinaSessao, telaSistemas, pintarSistema, telaCodigos, pintarCodigo, telaColegas, pintarColega, telaModelos, pintarModelo, telaFuros, pintarFuro, telaRotinas, pintarRotina, telaPalestras, pintarPalestra, telaDuvidas, pintarDuvida, telaSinais, pintarSinal, telaFalhas, pintarFalha, telaMentorias, pintarMentoria, telaSocorros, pintarSocorro, telaSalarios, pintarSalario, telaProjetos, pintarProjeto, telaLinhas, pintarLinha, telaSlacks, pintarSlack, telaSociais, pintarSocial, telaTermos, pintarTermo, telaGestores, pintarGestor, telaFinais, pintarFinal, telaViagens, pintarViagem } from './cenas-cotidiano.js';
import { relatoSessao, cortesiaSessao, aquecerSessao, demoSessao, prazoSessao, starSessao, decisaoSessao, parSessao, plantaoSessao, retroSessao, chegadaSessao, ligacaoSessao, estimativaSessao, consensoSessao, atendimentoSessao, requisitoSessao, metricaSessao, aprendizadoSessao, telaRelatos, pintarRelato, telaCortesias, pintarCortesia, telaAquecer, pintarAquecer, telaDecisoes, pintarDecisao, telaPares, pintarPar, telaPlantoes, pintarPlantao, telaEstimativas, pintarEstimativa, telaConsensos, pintarConsenso, telaAtendimentos, pintarAtendimento, telaRequisitos, pintarRequisito, telaMetricas, pintarMetrica, telaAprendizados, pintarAprendizado, telaRetros, pintarRetro, telaChegadas, pintarChegada, telaLigacoes, pintarLigacao, telaDemos, pintarDemo, telaPrazos, pintarPrazo, telaStars, pintarStar } from './cenas-reuniao.js';
import { nivelSessao, perguntaSessao, reducaoSessao, frasalSessao, livreSessao, telaNivel, pintarNivel, telaPerguntas, pintarPergunta, telaReducoes, pintarReducao, telaFrasais, pintarFrasal, telaLivres, pintarLivre } from './treinos-fluencia.js';
import { pronunciaSessao, ouvidoSessao, telaPronuncia, pintarPronuncia, telaOuvido, pintarOuvido } from './telas-ouvir.js';
import { opiniaoSessao, descreverSessao, rapidoSessao, telaOpinioes, pintarOpiniao, telaDescricoes, pintarDescrever, telaRapidos, pintarRapido } from './treinos-opiniao.js';
import { remotoSessao, contoSessao, numeroSessao, claroSessao, enfaseSessao, telaRemoto, pintarRemoto, telaContos, pintarConto, telaNumeros, pintarNumero, telaClaros, pintarClaro, telaEnfases, pintarEnfase } from './treinos-escuta.js';
import { tecnicoSessao, idiomaSessao, diaSessao, deslizeSessao, espacoSessao, telaTecnicos, pintarTecnico, telaIdiomas, pintarIdioma, cartaoPerguntaDia, telaPerguntaDia, pintarPerguntaDia, cartaoDeslizes, telaDeslizes, pintarDeslize, telaEspacos, pintarEspaco } from './treinos-tecnico.js';
import { misturaSessao, sotaqueSessao, desafioSessao, passeioSessao, telaPasseio, pintarPasseio, telaSotaques, pintarSotaque, telaDesafio, pintarDesafio, telaMisturas, pintarMistura } from './treinos-passeio.js';
import { sombraSessao, pintarSombra, categoriaAtual, pratica, falaSessao, telaFrases, telaCategoria, pintarPratica, pintarFala } from './telas-frases.js';
import { telaPapo, pintarPapo, telaSimulado, pintarSimulado, telaCompleta, pintarCompleta, telaFoco, pintarFoco, pintarCaderno, pintarJunta, telaMes, telaSurpresa, pintarAberta, simuladoSessao, papoSessao, completaSessao, focoSessao } from './treinos-montados.js';
import { telaPrivacidade, telaNovidades, registrarServiceWorker, telaDebug, avisarMetricas } from './telas-sistema.js';
import { botaoVocabulario, telaVocabulario, atualizarItensExtras, botaoDicionario, telaDicionario } from './telas-dicionario.js';
import { iniciarHistoria, iniciarChefao, iniciarLicao } from './telas-licao.js';
import { lerDesafio, bannerDesafio } from './telas-resultado.js';
import { botaoPontosFracos, botaoMinhaLista, botaoEscuta, botaoRelampago, botaoVerbos, botaoRevisao } from './telas-revisao.js';
import { telaPainel, telaResumo } from './telas-painel.js';
import { telaLogin, erroNaUrl, checarGoogle, aposLogin, finalizarAuth, repintarTelaAtual } from './telas-conta.js';
import { telaPerfil, telaPontosFracos, repintarCartaoVoz, agendarLembrete, aplicarFonte } from './telas-perfil.js';
import { cartaoNivel } from './hub-treinos.js';
import { dialogo, botaoConversa, cartaoPronuncia, telaConversa, pintarDialogo, pintarRamo, telaParceiro, cartaoFala } from './telas-conversa.js';

document.addEventListener('pointerdown', destravarAudio, { once: true });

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

function jaInstalado() {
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

async function iniciar() {
  aplicarFonte(localStorage.getItem('gringolingo:fonte'));
  contextoDoLog(() => telaAtiva);
  Object.assign(TELAS_POR_NOME, {
    inicial: telaInicial,
    perfil: telaPerfil,
    dicionario: telaDicionario,
    vocabulario: telaVocabulario,
    login: telaLogin,
    privacidade: telaPrivacidade,
    novidades: telaNovidades,
    debug: telaDebug,
    conversa: telaConversa,
    dialogo: () => (dialogo?.ramo ? pintarRamo() : (dialogo ? pintarDialogo() : telaConversa())),
    sombra: () => (sombraSessao ? pintarSombra() : telaConversa()),
    parceiro: telaParceiro,
    frases: telaFrases,
    categoria: () => (categoriaAtual ? telaCategoria(categoriaAtual) : telaFrases()),
    pratica: () => (pratica ? pintarPratica() : telaFrases()),
    fala: () => (falaSessao && !falaSessao.concluido ? pintarFala() : telaInicial()),
    pronuncia: () => (pronunciaSessao && !pronunciaSessao.concluido ? pintarPronuncia() : telaPronuncia()),
    ouvido: () => (ouvidoSessao && !ouvidoSessao.concluido ? pintarOuvido() : telaOuvido()),
    painel: telaPainel,
    tecnico: () => (tecnicoSessao && !tecnicoSessao.concluido ? pintarTecnico() : telaTecnicos()),
    idioma: () => (idiomaSessao && !idiomaSessao.concluido ? pintarIdioma() : telaIdiomas()),
    dia: () => (diaSessao && !diaSessao.concluido ? pintarPerguntaDia() : telaPerguntaDia()),
    deslize: () => (deslizeSessao && !deslizeSessao.concluido ? pintarDeslize() : telaDeslizes()),
    remoto: () => (remotoSessao && !remotoSessao.concluido ? pintarRemoto() : telaRemoto()),
    conto: () => (contoSessao && !contoSessao.concluido ? pintarConto() : telaContos()),
    numero: () => (numeroSessao && !numeroSessao.concluido ? pintarNumero() : telaNumeros()),
    opiniao: () => (opiniaoSessao && !opiniaoSessao.concluido ? pintarOpiniao() : telaOpinioes()),
    descrever: () => (descreverSessao && !descreverSessao.concluido ? pintarDescrever() : telaDescricoes()),
    rapido: () => (rapidoSessao && !rapidoSessao.concluido ? pintarRapido() : telaRapidos()),
    relato: () => (relatoSessao && !relatoSessao.concluido ? pintarRelato() : telaRelatos()),
    cortesia: () => (cortesiaSessao && !cortesiaSessao.concluido ? pintarCortesia() : telaCortesias()),
    aquecer: () => (aquecerSessao && !aquecerSessao.concluido ? pintarAquecer() : telaAquecer()),
    claro: () => (claroSessao && !claroSessao.concluido ? pintarClaro() : telaClaros()),
    demo: () => (demoSessao && !demoSessao.concluido ? pintarDemo() : telaDemos()),
    prazo: () => (prazoSessao && !prazoSessao.concluido ? pintarPrazo() : telaPrazos()),
    star: () => (starSessao && !starSessao.concluido ? pintarStar() : telaStars()),
    enfase: () => (enfaseSessao && !enfaseSessao.concluido ? pintarEnfase() : telaEnfases()),
    decisao: () => (decisaoSessao && !decisaoSessao.concluido ? pintarDecisao() : telaDecisoes()),
    par: () => (parSessao && !parSessao.concluido ? pintarPar() : telaPares()),
    plantao: () => (plantaoSessao && !plantaoSessao.concluido ? pintarPlantao() : telaPlantoes()),
    retro: () => (retroSessao && !retroSessao.concluido ? pintarRetro() : telaRetros()),
    chegada: () => (chegadaSessao && !chegadaSessao.concluido ? pintarChegada() : telaChegadas()),
    ligacao: () => (ligacaoSessao && !ligacaoSessao.concluido ? pintarLigacao() : telaLigacoes()),
    estimativa: () => (estimativaSessao && !estimativaSessao.concluido ? pintarEstimativa() : telaEstimativas()),
    consenso: () => (consensoSessao && !consensoSessao.concluido ? pintarConsenso() : telaConsensos()),
    atendimento: () => (atendimentoSessao && !atendimentoSessao.concluido ? pintarAtendimento() : telaAtendimentos()),
    gestor: () => (gestorSessao && !gestorSessao.concluido ? pintarGestor() : telaGestores()),
    final: () => (finalSessao && !finalSessao.concluido ? pintarFinal() : telaFinais()),
    viagem: () => (viagemSessao && !viagemSessao.concluido ? pintarViagem() : telaViagens()),
    mistura: () => (misturaSessao && !misturaSessao.concluido ? pintarMistura() : telaMisturas()),
    linha: () => (linhaSessao && !linhaSessao.concluido ? pintarLinha() : telaLinhas()),
    slack: () => (slackSessao && !slackSessao.concluido ? pintarSlack() : telaSlacks()),
    social: () => (socialSessao && !socialSessao.concluido ? pintarSocial() : telaSociais()),
    termo: () => (termoSessao && !termoSessao.concluido ? pintarTermo() : telaTermos()),
    salario: () => (salarioSessao && !salarioSessao.concluido ? pintarSalario() : telaSalarios()),
    projeto: () => (projetoSessao && !projetoSessao.concluido ? pintarProjeto() : telaProjetos()),
    sotaque: () => (sotaqueSessao && !sotaqueSessao.concluido ? pintarSotaque() : telaSotaques()),
    desafio: () => (desafioSessao && !desafioSessao.concluido ? pintarDesafio() : telaDesafio()),
    requisito: () => (requisitoSessao && !requisitoSessao.concluido ? pintarRequisito() : telaRequisitos()),
    metrica: () => (metricaSessao && !metricaSessao.concluido ? pintarMetrica() : telaMetricas()),
    aprendizado: () => (aprendizadoSessao && !aprendizadoSessao.concluido ? pintarAprendizado() : telaAprendizados()),
    passeio: () => (passeioSessao && !passeioSessao.concluido ? pintarPasseio() : telaPasseio()),
    falha: () => (falhaSessao && !falhaSessao.concluido ? pintarFalha() : telaFalhas()),
    mentoria: () => (mentoriaSessao && !mentoriaSessao.concluido ? pintarMentoria() : telaMentorias()),
    socorro: () => (socorroSessao && !socorroSessao.concluido ? pintarSocorro() : telaSocorros()),
    palestra: () => (palestraSessao && !palestraSessao.concluido ? pintarPalestra() : telaPalestras()),
    duvida: () => (duvidaSessao && !duvidaSessao.concluido ? pintarDuvida() : telaDuvidas()),
    sinal: () => (sinalSessao && !sinalSessao.concluido ? pintarSinal() : telaSinais()),
    sistema: () => (sistemaSessao && !sistemaSessao.concluido ? pintarSistema() : telaSistemas()),
    codigo: () => (codigoSessao && !codigoSessao.concluido ? pintarCodigo() : telaCodigos()),
    colega: () => (colegaSessao && !colegaSessao.concluido ? pintarColega() : telaColegas()),
    simulado: () => (simuladoSessao && !simuladoSessao.concluido ? pintarSimulado() : telaSimulado()),
    modelo: () => (modeloSessao && !modeloSessao.concluido ? pintarModelo() : telaModelos()),
    furo: () => (furoSessao && !furoSessao.concluido ? pintarFuro() : telaFuros()),
    rotina: () => (rotinaSessao && !rotinaSessao.concluido ? pintarRotina() : telaRotinas()),
    papo: () => (papoSessao && !papoSessao.concluido ? pintarPapo() : telaPapo()),
    futuro: () => (futuroSessao && !futuroSessao.concluido ? pintarFuturo() : telaFuturos()),
    cultura: () => (culturaSessao && !culturaSessao.concluido ? pintarCultura() : telaCulturas()),
    aumento: () => (aumentoSessao && !aumentoSessao.concluido ? pintarAumento() : telaAumentos()),
    rota: () => (rotaSessao && !rotaSessao.concluido ? pintarRota() : telaRotas()),
    vivo: () => (vivoSessao && !vivoSessao.concluido ? pintarVivo() : telaVivos()),
    produto: () => (produtoSessao && !produtoSessao.concluido ? pintarProduto() : telaProdutos()),
    fecho: () => (fechoSessao && !fechoSessao.concluido ? pintarFecho() : telaFechos()),
    espaco: () => (espacoSessao && !espacoSessao.concluido ? pintarEspaco() : telaEspacos()),
    mapa: () => (mapaSessao && !mapaSessao.concluido ? pintarMapa() : telaMapas()),
    duro: () => (duroSessao && !duroSessao.concluido ? pintarDuro() : telaDuros()),
    proposta: () => (propostaSessao && !propostaSessao.concluido ? pintarProposta() : telaPropostas()),
    semana: telaPainel,
    narrar: () => (narraSessao && !narraSessao.concluido ? pintarNarra() : telaNarras()),
    banco: () => (bancoSessao && !bancoSessao.concluido ? pintarBanco() : telaBancos()),
    recusa: () => (recusaSessao && !recusaSessao.concluido ? pintarRecusa() : telaRecusas()),
    sprint: () => (sprintSessao && !sprintSessao.concluido ? pintarSprint() : telaSprints()),
    seguro: () => (seguroSessao && !seguroSessao.concluido ? pintarSeguro() : telaSeguros()),
    meetup: () => (meetupSessao && !meetupSessao.concluido ? pintarMeetup() : telaMeetups()),
    completa: () => (completaSessao && !completaSessao.concluido ? pintarCompleta() : telaCompleta()),
    rodada: () => (rodadaSessao && !rodadaSessao.concluido ? pintarRodada() : telaRodadas()),
    migra: () => (migraSessao && !migraSessao.concluido ? pintarMigra() : telaMigras()),
    estreia: () => (estreiaSessao && !estreiaSessao.concluido ? pintarEstreia() : telaEstreias()),
    foco: () => (focoSessao && !focoSessao.concluido ? pintarFoco() : telaFoco()),
    poker: () => (pokerSessao && !pokerSessao.concluido ? pintarPoker() : telaPokers()),
    leigo: () => (leigoSessao && !leigoSessao.concluido ? pintarLeigo() : telaLeigos()),
    recruta: () => (recrutaSessao && !recrutaSessao.concluido ? pintarRecruta() : telaRecrutas()),
    culpa: () => (culpaSessao && !culpaSessao.concluido ? pintarCulpa() : telaCulpas()),
    raio: () => (raioSessao && !raioSessao.concluido ? pintarRaio() : telaRaios()),
    oferta: () => (ofertaSessao && !ofertaSessao.concluido ? pintarOferta() : telaOfertas()),
    pedido: () => (pedidoSessao && !pedidoSessao.concluido ? pintarPedido() : telaPedidos()),
    cobertura: () => (coberturaSessao && !coberturaSessao.concluido ? pintarCobertura() : telaCoberturas()),
    loom: () => (loomSessao && !loomSessao.concluido ? pintarLoom() : telaLooms()),
    caderno: () => pintarCaderno(),
    grafico: () => (graficoSessao && !graficoSessao.concluido ? pintarGrafico() : telaGraficos()),
    handoff: () => (handoffSessao && !handoffSessao.concluido ? pintarHandoff() : telaHandoffs()),
    elevador: () => (elevadorSessao && !elevadorSessao.concluido ? pintarElevador() : telaElevadores()),
    junta: () => pintarJunta(),
    pista: () => (pistaSessao && !pistaSessao.concluido ? pintarPista() : telaPistas()),
    calma: () => (calmaSessao && !calmaSessao.concluido ? pintarCalma() : telaCalmas()),
    folga: () => (folgaSessao && !folgaSessao.concluido ? pintarFolga() : telaFolgas()),
    abertas: () => pintarAberta(),
    respeito: () => (respeitoSessao && !respeitoSessao.concluido ? pintarRespeito() : telaRespeitos()),
    debito: () => (debitoSessao && !debitoSessao.concluido ? pintarDebito() : telaDebitos()),
    indicacao: () => (indicacaoSessao && !indicacaoSessao.concluido ? pintarIndicacao() : telaIndicacoes()),
    ux: () => (uxSessao && !uxSessao.concluido ? pintarUx() : telaUx()),
    forum: () => (forumSessao && !forumSessao.concluido ? pintarForum() : telaForum()),
    visto: () => (vistoSessao && !vistoSessao.concluido ? pintarVisto() : telaVisto()),
    mes: () => telaMes(),
    facil: () => (facilSessao && !facilSessao.concluido ? pintarFacil() : telaFacils()),
    stack: () => (stackSessao && !stackSessao.concluido ? pintarStack() : telaStacks()),
    sabado: () => (sabadoSessao && !sabadoSessao.concluido ? pintarSabado() : telaSabados()),
    surpresa: () => telaSurpresa(),
    brecha: () => (brechaSessao && !brechaSessao.concluido ? pintarBrecha() : telaBrechas()),
    muda: () => (mudaSessao && !mudaSessao.concluido ? pintarMuda() : telaMudas()),
    gaucho: () => (gauchoSessao && !gauchoSessao.concluido ? pintarGaucho() : telaGauchos()),
    radar: () => (radarSessao && !radarSessao.concluido ? pintarRadar() : telaRadares()),
    aplauso: () => (aplausoSessao && !aplausoSessao.concluido ? pintarAplauso() : telaAplausos()),
    gripe: () => (gripeSessao && !gripeSessao.concluido ? pintarGripe() : telaGripes()),
    pm: () => (pmSessao && !pmSessao.concluido ? pintarPm() : telaPms()),
    laudo: () => (laudoSessao && !laudoSessao.concluido ? pintarLaudo() : telaLaudos()),
    rumo: () => (rumoSessao && !rumoSessao.concluido ? pintarRumo() : telaRumos()),
    acesso: () => (acessoSessao && !acessoSessao.concluido ? pintarAcesso() : telaAcessos()),
    licenca: () => (licencaSessao && !licencaSessao.concluido ? pintarLicenca() : telaLicencas()),
    jargao: () => (jargaoSessao && !jargaoSessao.concluido ? pintarJargao() : telaJargoes()),
    bandeira: () => (bandeiraSessao && !bandeiraSessao.concluido ? pintarBandeira() : telaBandeiras()),
    gelo: () => (geloSessao && !geloSessao.concluido ? pintarGelo() : telaGelos()),
    limite: () => (limiteSessao && !limiteSessao.concluido ? pintarLimite() : telaLimites()),
    canario: () => (canarioSessao && !canarioSessao.concluido ? pintarCanario() : telaCanarios()),
    despedida: () => (despedidaSessao && !despedidaSessao.concluido ? pintarDespedida() : telaDespedidas()),
    repeticao: () => (repeticaoSessao && !repeticaoSessao.concluido ? pintarRepeticao() : telaRepeticoes()),
    carga: () => (cargaSessao && !cargaSessao.concluido ? pintarCarga() : telaCargas()),
    boletim: () => (boletimSessao && !boletimSessao.concluido ? pintarBoletim() : telaBoletins()),
    dono: () => (donoSessao && !donoSessao.concluido ? pintarDono() : telaDonos()),
    manual: () => (manualSessao && !manualSessao.concluido ? pintarManual() : telaManuais()),
    verde: () => (verdeSessao && !verdeSessao.concluido ? pintarVerde() : telaVerdes()),
    certificado: () => (certificadoSessao && !certificadoSessao.concluido ? pintarCertificado() : telaCertificados()),
    rebase: () => (rebaseSessao && !rebaseSessao.concluido ? pintarRebase() : telaRebases()),
    consulta: () => (consultaSessao && !consultaSessao.concluido ? pintarConsulta() : telaConsultas()),
    replica: () => (replicaSessao && !replicaSessao.concluido ? pintarReplica() : telaReplicas()),
    ensaio: () => (ensaioSessao && !ensaioSessao.concluido ? pintarEnsaio() : telaEnsaios()),
    disco: () => (discoSessao && !discoSessao.concluido ? pintarDisco() : telaDiscos()),
    pagina: () => (paginaSessao && !paginaSessao.concluido ? pintarPagina() : telaPaginas()),
    squash: () => (squashSessao && !squashSessao.concluido ? pintarSquash() : telaSquashes()),
    circuito: () => (circuitoSessao && !circuitoSessao.concluido ? pintarCircuito() : telaCircuitos()),
    job: () => (jobSessao && !jobSessao.concluido ? pintarJob() : telaJobs()),
    colheita: () => (colheitaSessao && !colheitaSessao.concluido ? pintarColheita() : telaColheitas()),
    sessao: () => (sessaoFala && !sessaoFala.concluido ? pintarSessao() : telaSessoes()),
    tanque: () => (tanqueSessao && !tanqueSessao.concluido ? pintarTanque() : telaTanques()),
    sonda: () => (sondaSessao && !sondaSessao.concluido ? pintarSonda() : telaSondas()),
    semente: () => (sementeSessao && !sementeSessao.concluido ? pintarSemente() : telaSementes()),
    registro: () => (registroSessao && !registroSessao.concluido ? pintarRegistro() : telaRegistros()),
    rastro: () => (rastroSessao && !rastroSessao.concluido ? pintarRastro() : telaRastros()),
    parada: () => (paradaSessao && !paradaSessao.concluido ? pintarParada() : telaParadas()),
    pod: () => (podSessao && !podSessao.concluido ? pintarPod() : telaPods()),
    lint: () => (lintSessao && !lintSessao.concluido ? pintarLint() : telaLints()),
    origem: () => (origemSessao && !origemSessao.concluido ? pintarOrigem() : telaOrigens()),
    link: () => (linkSessao && !linkSessao.concluido ? pintarLink() : telaLinks()),
    cpu: () => (cpuSessao && !cpuSessao.concluido ? pintarCpu() : telaCpus()),
    copia: () => (copiaSessao && !copiaSessao.concluido ? pintarCopia() : telaCopias()),
    estouro: () => (estouroSessao && !estouroSessao.concluido ? pintarEstouro() : telaEstouros()),
    impasse: () => (impasseSessao && !impasseSessao.concluido ? pintarImpasse() : telaImpasses()),
    dominio: () => (dominioSessao && !dominioSessao.concluido ? pintarDominio() : telaDominios()),
    morta: () => (mortaSessao && !mortaSessao.concluido ? pintarMorta() : telaMortas()),
    ponteiro: () => (ponteiroSessao && !ponteiroSessao.concluido ? pintarPonteiro() : telaPonteiros()),
    eleicao: () => (eleicaoSessao && !eleicaoSessao.concluido ? pintarEleicao() : telaEleicoes()),
    freio: () => (freioSessao && !freioSessao.concluido ? pintarFreio() : telaFreios()),
    pausa: () => (pausaSessao && !pausaSessao.concluido ? pintarPausa() : telaPausas()),
    deriva: () => (derivaSessao && !derivaSessao.concluido ? pintarDeriva() : telaDerivas()),
    descritor: () => (descritorSessao && !descritorSessao.concluido ? pintarDescritor() : telaDescritores()),
    reserva: () => (reservaSessao && !reservaSessao.concluido ? pintarReserva() : telaReservas()),
    varredura: () => (varreduraSessao && !varreduraSessao.concluido ? pintarVarredura() : telaVarreduras()),
    porta: () => (portaSessao && !portaSessao.concluido ? pintarPorta() : telaPortas()),
    inodo: () => (inodoSessao && !inodoSessao.concluido ? pintarInodo() : telaInodos()),
    saida: () => (saidaSessao && !saidaSessao.concluido ? pintarSaida() : telaSaidas()),
    manada: () => (manadaSessao && !manadaSessao.concluido ? pintarManada() : telaManadas()),
    gotejo: () => (gotejoSessao && !gotejoSessao.concluido ? pintarGotejo() : telaGotejos()),
    frio: () => (frioSessao && !frioSessao.concluido ? pintarFrio() : telaFrios()),
    cadeado: () => (cadeadoSessao && !cadeadoSessao.concluido ? pintarCadeado() : telaCadeados()),
    cota: () => (cotaSessao && !cotaSessao.concluido ? pintarCota() : telaCotas()),
    ciclo: () => (cicloSessao && !cicloSessao.concluido ? pintarCiclo() : telaCiclos()),
    zumbi: () => (zumbiSessao && !zumbiSessao.concluido ? pintarZumbi() : telaZumbis()),
    cisao: () => (cisaoSessao && !cisaoSessao.concluido ? pintarCisao() : telaCisoes()),
    rajada: () => (rajadaSessao && !rajadaSessao.concluido ? pintarRajada() : telaRajadas()),
    brasa: () => (brasaSessao && !brasaSessao.concluido ? pintarBrasa() : telaBrasas()),
    datagrama: () => (datagramaSessao && !datagramaSessao.concluido ? pintarDatagrama() : telaDatagramas()),
    passe: () => (passeSessao && !passeSessao.concluido ? pintarPasse() : telaPasses()),
    carimbo: () => (carimboSessao && !carimboSessao.concluido ? pintarCarimbo() : telaCarimbos()),
    pilha: () => (pilhaSessao && !pilhaSessao.concluido ? pintarPilha() : telaPilhas()),
    cano: () => (canoSessao && !canoSessao.concluido ? pintarCano() : telaCanos()),
    giro: () => (giroSessao && !giroSessao.concluido ? pintarGiro() : telaGiros()),
    compacta: () => (compactaSessao && !compactaSessao.concluido ? pintarCompacta() : telaCompactas()),
    diario: () => (diarioSessao && !diarioSessao.concluido ? pintarDiario() : telaDiarios()),
    vagao: () => (vagaoSessao && !vagaoSessao.concluido ? pintarVagao() : telaVagoes()),
    corrida: () => (corridaSessao && !corridaSessao.concluido ? pintarCorrida() : telaCorridas()),
    indice: () => (indiceSessao && !indiceSessao.concluido ? pintarIndice() : telaIndices()),
    percentil: () => (percentilSessao && !percentilSessao.concluido ? pintarPercentil() : telaPercentis()),
    segredo: () => (segredoSessao && !segredoSessao.concluido ? pintarSegredo() : telaSegredos()),
    fantasma: () => (fantasmaSessao && !fantasmaSessao.concluido ? pintarFantasma() : telaFantasmas()),
    inteiro: () => (inteiroSessao && !inteiroSessao.concluido ? pintarInteiro() : telaInteiros()),
    filtro: () => (filtroSessao && !filtroSessao.concluido ? pintarFiltro() : telaFiltros()),
    ordem: () => (ordemSessao && !ordemSessao.concluido ? pintarOrdem() : telaOrdens()),
    prova: () => (provaSessao && !provaSessao.concluido ? pintarProva() : telaProvas()),
    orfao: () => (orfaoSessao && !orfaoSessao.concluido ? pintarOrfao() : telaOrfaos()),
    aceno: () => (acenoSessao && !acenoSessao.concluido ? pintarAceno() : telaAcenos()),
    gasto: () => (gastoSessao && !gastoSessao.concluido ? pintarGasto() : telaGastos()),
    instavel: () => (instavelSessao && !instavelSessao.concluido ? pintarInstavel() : telaInstaveis()),
    duplicado: () => (duplicadoSessao && !duplicadoSessao.concluido ? pintarDuplicado() : telaDuplicados()),
    apagao: () => (apagaoSessao && !apagaoSessao.concluido ? pintarApagao() : telaApagoes()),
    replay: () => (replaySessao && !replaySessao.concluido ? pintarReplay() : telaReplays()),
    eco: () => (ecoSessao && !ecoSessao.concluido ? pintarEco() : telaEcos()),
    leque: () => (lequeSessao && !lequeSessao.concluido ? pintarLeque() : telaLeques()),
    saga: () => (sagaSessao && !sagaSessao.concluido ? pintarSaga() : telaSagas()),
    caixa: () => (caixaSessao && !caixaSessao.concluido ? pintarCaixa() : telaCaixas()),
    apagado: () => (apagadoSessao && !apagadoSessao.concluido ? pintarApagado() : telaApagados()),
    espera: () => (esperaSessao && !esperaSessao.concluido ? pintarEspera() : telaEsperas()),
    cursor: () => (cursorSessao && !cursorSessao.concluido ? pintarCursor() : telaCursores()),
    fila: () => (filaSessao && !filaSessao.concluido ? pintarFila() : telaFilas()),
    disjuntor: () => (disjuntorSessao && !disjuntorSessao.concluido ? pintarDisjuntor() : telaDisjuntores()),
    aluguel: () => (aluguelSessao && !aluguelSessao.concluido ? pintarAluguel() : telaAlugueis()),
    pulso: () => (pulsoSessao && !pulsoSessao.concluido ? pintarPulso() : telaPulsos()),
    piscina: () => (piscinaSessao && !piscinaSessao.concluido ? pintarPiscina() : telaPiscinas()),
    balde: () => (baldeSessao && !baldeSessao.concluido ? pintarBalde() : telaBaldes()),
    cerca: () => (cercaSessao && !cercaSessao.concluido ? pintarCerca() : telaCercas()),
    tremor: () => (tremorSessao && !tremorSessao.concluido ? pintarTremor() : telaTremores()),
    portaria: () => (portariaSessao && !portariaSessao.concluido ? pintarPortaria() : telaPortarias()),
    cola: () => (colaSessao && !colaSessao.concluido ? pintarCola() : telaColas()),
    anteparo: () => (anteparoSessao && !anteparoSessao.concluido ? pintarAnteparo() : telaAnteparos()),
    descarte: () => (descarteSessao && !descarteSessao.concluido ? pintarDescarte() : telaDescartes()),
    cronometro: () => (cronometroSessao && !cronometroSessao.concluido ? pintarCronometro() : telaCronometros()),
    amostra: () => (amostraSessao && !amostraSessao.concluido ? pintarAmostra() : telaAmostras()),
    nicho: () => (nichoSessao && !nichoSessao.concluido ? pintarNicho() : telaNichos()),
    lacre: () => (lacreSessao && !lacreSessao.concluido ? pintarLacre() : telaLacres()),
    semaforo: () => (semaforoSessao && !semaforoSessao.concluido ? pintarSemaforo() : telaSemaforos()),
    barreira: () => (barreiraSessao && !barreiraSessao.concluido ? pintarBarreira() : telaBarreiras()),
    trinco: () => (trincoSessao && !trincoSessao.concluido ? pintarTrinco() : telaTrincos()),
    recuo: () => (recuoSessao && !recuoSessao.concluido ? pintarRecuo() : telaRecuos()),
    vigia: () => (vigiaSessao && !vigiaSessao.concluido ? pintarVigia() : telaVigias()),
    ampulheta: () => (ampulhetaSessao && !ampulhetaSessao.concluido ? pintarAmpulheta() : telaAmpulhetas()),
    carona: () => (caronaSessao && !caronaSessao.concluido ? pintarCarona() : telaCaronas()),
    veneno: () => (venenoSessao && !venenoSessao.concluido ? pintarVeneno() : telaVenenos()),
    farol: () => (farolSessao && !farolSessao.concluido ? pintarFarol() : telaFarois()),
    ancora: () => (ancoraSessao && !ancoraSessao.concluido ? pintarAncora() : telaAncoras()),
    malha: () => (malhaSessao && !malhaSessao.concluido ? pintarMalha() : telaMalhas()),
    fenda: () => (fendaSessao && !fendaSessao.concluido ? pintarFenda() : telaFendas()),
    cofre: () => (cofreSessao && !cofreSessao.concluido ? pintarCofre() : telaCofres()),
    audiencia: () => (audienciaSessao && !audienciaSessao.concluido ? pintarAudiencia() : telaAudiencias()),
    revogacao: () => (revogacaoSessao && !revogacaoSessao.concluido ? pintarRevogacao() : telaRevogacoes()),
    quorum: () => (quorumSessao && !quorumSessao.concluido ? pintarQuorum() : telaQuoruns()),
    maioria: () => (maioriaSessao && !maioriaSessao.concluido ? pintarMaioria() : telaMaiorias()),
    arbitro: () => (arbitroSessao && !arbitroSessao.concluido ? pintarArbitro() : telaArbitros()),
    lider: () => (liderSessao && !liderSessao.concluido ? pintarLider() : telaLideres()),
    mandato: () => (mandatoSessao && !mandatoSessao.concluido ? pintarMandato() : telaMandatos()),
    seguidor: () => (seguidorSessao && !seguidorSessao.concluido ? pintarSeguidor() : telaSeguidores()),
    orquestrador: () => (orquestradorSessao && !orquestradorSessao.concluido ? pintarOrquestrador() : telaOrquestradores()),
    coreografia: () => (coreografiaSessao && !coreografiaSessao.concluido ? pintarCoreografia() : telaCoreografias()),
    compensacao: () => (compensacaoSessao && !compensacaoSessao.concluido ? pintarCompensacao() : telaCompensacoes()),
    primario: () => (primarioSessao && !primarioSessao.concluido ? pintarPrimario() : telaPrimarios()),
    espelho: () => (espelhoSessao && !espelhoSessao.concluido ? pintarEspelho() : telaEspelhos()),
    ascensao: () => (ascensaoSessao && !ascensaoSessao.concluido ? pintarAscensao() : telaAscensoes()),
    travessia: () => (travessiaSessao && !travessiaSessao.concluido ? pintarTravessia() : telaTravessias()),
    retaguarda: () => (retaguardaSessao && !retaguardaSessao.concluido ? pintarRetaguarda() : telaRetaguardas()),
    contorno: () => (contornoSessao && !contornoSessao.concluido ? pintarContorno() : telaContornos()),
    rumor: () => (rumorSessao && !rumorSessao.concluido ? pintarRumor() : telaRumores()),
    reparo: () => (reparoSessao && !reparoSessao.concluido ? pintarReparo() : telaReparos()),
    deixa: () => (deixaSessao && !deixaSessao.concluido ? pintarDeixa() : telaDeixas()),
    floco: () => (flocoSessao && !flocoSessao.concluido ? pintarFloco() : telaFlocos()),
    epoca: () => (epocaSessao && !epocaSessao.concluido ? pintarEpoca() : telaEpocas()),
    vetor: () => (vetorSessao && !vetorSessao.concluido ? pintarVetor() : telaVetores()),
    sujeira: () => (sujeiraSessao && !sujeiraSessao.concluido ? pintarSujeira() : telaSujeiras()),
    instantaneo: () => (instantaneoSessao && !instantaneoSessao.concluido ? pintarInstantaneo() : telaInstantaneos()),
    serial: () => (serialSessao && !serialSessao.concluido ? pintarSerial() : telaSeriais()),
    fome: () => (fomeSessao && !fomeSessao.concluido ? pintarFome() : telaFomes()),
    inversao: () => (inversaoSessao && !inversaoSessao.concluido ? pintarInversao() : telaInversoes()),
    idade: () => (idadeSessao && !idadeSessao.concluido ? pintarIdade() : telaIdades()),
    sidecar: () => (sidecarSessao && !sidecarSessao.concluido ? pintarSidecar() : telaSidecars()),
    embaixador: () => (embaixadorSessao && !embaixadorSessao.concluido ? pintarEmbaixador() : telaEmbaixadores()),
    adaptador: () => (adaptadorSessao && !adaptadorSessao.concluido ? pintarAdaptador() : telaAdaptadores()),
    bizantino: () => (bizantinoSessao && !bizantinoSessao.concluido ? pintarBizantino() : telaBizantinos()),
    particao: () => (particaoSessao && !particaoSessao.concluido ? pintarParticao() : telaParticoes()),
    general: () => (generalSessao && !generalSessao.concluido ? pintarGeneral() : telaGenerais()),
    wal: () => (walSessao && !walSessao.concluido ? pintarWal() : telaWals()),
    lsn: () => (lsnSessao && !lsnSessao.concluido ? pintarLsn() : telaLsns()),
    checkpoint: () => (checkpointSessao && !checkpointSessao.concluido ? pintarCheckpoint() : telaCheckpoints()),
    nonce: () => (nonceSessao && !nonceSessao.concluido ? pintarNonce() : telaNonces()),
    hmac: () => (hmacSessao && !hmacSessao.concluido ? pintarHmac() : telaHmacs()),
    envelope: () => (envelopeSessao && !envelopeSessao.concluido ? pintarEnvelope() : telaEnvelopes()),
    lease: () => (leaseSessao && !leaseSessao.concluido ? pintarLease() : telaLeases()),
    renovacao: () => (renovacaoSessao && !renovacaoSessao.concluido ? pintarRenovacao() : telaRenovacoes()),
    vencimento: () => (vencimentoSessao && !vencimentoSessao.concluido ? pintarVencimento() : telaVencimentos()),
    outbox: () => (outboxSessao && !outboxSessao.concluido ? pintarOutbox() : telaOutboxes()),
    inbox: () => (inboxSessao && !inboxSessao.concluido ? pintarInbox() : telaInboxes()),
    relay: () => (relaySessao && !relaySessao.concluido ? pintarRelay() : telaRelays()),
    offset: () => (offsetSessao && !offsetSessao.concluido ? pintarOffset() : telaOffsets()),
    lag: () => (lagSessao && !lagSessao.concluido ? pintarLag() : telaLags()),
    ack: () => (ackSessao && !ackSessao.concluido ? pintarAck() : telaAcks()),
    snapshot: () => (snapshotSessao && !snapshotSessao.concluido ? pintarSnapshot() : telaSnapshots()),
    restore: () => (restoreSessao && !restoreSessao.concluido ? pintarRestore() : telaRestores()),
    promote: () => (promoteSessao && !promoteSessao.concluido ? pintarPromote() : telaPromotes()),
    bloom: () => (bloomSessao && !bloomSessao.concluido ? pintarBloom() : telaBlooms()),
    cuco: () => (cucoSessao && !cucoSessao.concluido ? pintarCuco() : telaCucos()),
    esboco: () => (esbocoSessao && !esbocoSessao.concluido ? pintarEsboco() : telaEsbocos()),
    merkle: () => (merkleSessao && !merkleSessao.concluido ? pintarMerkle() : telaMerkles()),
    radix: () => (radixSessao && !radixSessao.concluido ? pintarRadix() : telaRadixes()),
    trie: () => (trieSessao && !trieSessao.concluido ? pintarTrie() : telaTries()),
    gossip: () => (gossipSessao && !gossipSessao.concluido ? pintarGossip() : telaGossips()),
    phi: () => (phiSessao && !phiSessao.concluido ? pintarPhi() : telaPhis()),
    accrual: () => (accrualSessao && !accrualSessao.concluido ? pintarAccrual() : telaAccruals()),
    hint: () => (hintSessao && !hintSessao.concluido ? pintarHint() : telaHints()),
    vacuum: () => (vacuumSessao && !vacuumSessao.concluido ? pintarVacuum() : telaVacuums()),
    freeze: () => (freezeSessao && !freezeSessao.concluido ? pintarFreeze() : telaFreezes()),
    bitmap: () => (bitmapSessao && !bitmapSessao.concluido ? pintarBitmap() : telaBitmaps()),
    roaring: () => (roaringSessao && !roaringSessao.concluido ? pintarRoaring() : telaRoarings()),
    hyper: () => (hyperSessao && !hyperSessao.concluido ? pintarHyper() : telaHypers()),
    crdt: () => (crdtSessao && !crdtSessao.concluido ? pintarCrdt() : telaCrdts()),
    lww: () => (lwwSessao && !lwwSessao.concluido ? pintarLww() : telaLwws()),
    orset: () => (orsetSessao && !orsetSessao.concluido ? pintarOrset() : telaOrsets()),
    vector: () => (vectorSessao && !vectorSessao.concluido ? pintarVector() : telaVectors()),
    dot: () => (dotSessao && !dotSessao.concluido ? pintarDot() : telaDots()),
    causal: () => (causalSessao && !causalSessao.concluido ? pintarCausal() : telaCausals()),
    shard: () => (shardSessao && !shardSessao.concluido ? pintarShard() : telaShards()),
    rebalance: () => (rebalanceSessao && !rebalanceSessao.concluido ? pintarRebalance() : telaRebalances()),
    split: () => (splitSessao && !splitSessao.concluido ? pintarSplit() : telaSplits()),
    watermark: () => (watermarkSessao && !watermarkSessao.concluido ? pintarWatermark() : telaWatermarks()),
    barrier: () => (barrierSessao && !barrierSessao.concluido ? pintarBarrier() : telaBarriers()),
    align: () => (alignSessao && !alignSessao.concluido ? pintarAlign() : telaAligns()),
    witness: () => (witnessSessao && !witnessSessao.concluido ? pintarWitness() : telaWitnesses()),
    voter: () => (voterSessao && !voterSessao.concluido ? pintarVoter() : telaVoters()),
    learner: () => (learnerSessao && !learnerSessao.concluido ? pintarLearner() : telaLearners()),
    checksum: () => (checksumSessao && !checksumSessao.concluido ? pintarChecksum() : telaChecksums()),
    bulkhead: () => (bulkheadSessao && !bulkheadSessao.concluido ? pintarBulkhead() : telaBulkheads()),
    fallback: () => (fallbackSessao && !fallbackSessao.concluido ? pintarFallback() : telaFallbacks()),
    tombstone: () => (tombstoneSessao && !tombstoneSessao.concluido ? pintarTombstone() : telaTombstones()),
    purge: () => (purgeSessao && !purgeSessao.concluido ? pintarPurge() : telaPurges()),
    reclaim: () => (reclaimSessao && !reclaimSessao.concluido ? pintarReclaim() : telaReclaims()),
    journal: () => (journalSessao && !journalSessao.concluido ? pintarJournal() : telaJournals()),
    segment: () => (segmentSessao && !segmentSessao.concluido ? pintarSegment() : telaSegments()),
    spill: () => (spillSessao && !spillSessao.concluido ? pintarSpill() : telaSpills()),
    stripe: () => (stripeSessao && !stripeSessao.concluido ? pintarStripe() : telaStripes()),
    parity: () => (paritySessao && !paritySessao.concluido ? pintarParity() : telaParities()),
    rebuild: () => (rebuildSessao && !rebuildSessao.concluido ? pintarRebuild() : telaRebuilds()),
    epoch: () => (epochSessao && !epochSessao.concluido ? pintarEpoch() : telaEpochs()),
    ballot: () => (ballotSessao && !ballotSessao.concluido ? pintarBallot() : telaBallots()),
    fence: () => (fenceSessao && !fenceSessao.concluido ? pintarFence() : telaFences()),
    flush: () => (flushSessao && !flushSessao.concluido ? pintarFlush() : telaFlushes()),
    memtable: () => (memtableSessao && !memtableSessao.concluido ? pintarMemtable() : telaMemtables()),
    extent: () => (extentSessao && !extentSessao.concluido ? pintarExtent() : telaExtents()),
    manifest: () => (manifestSessao && !manifestSessao.concluido ? pintarManifest() : telaManifests()),
    hedge: () => (hedgeSessao && !hedgeSessao.concluido ? pintarHedge() : telaHedges()),
    debounce: () => (debounceSessao && !debounceSessao.concluido ? pintarDebounce() : telaDebounces()),
    sstable: () => (sstableSessao && !sstableSessao.concluido ? pintarSstable() : telaSstables()),
    latch: () => (latchSessao && !latchSessao.concluido ? pintarLatch() : telaLatches()),
    throttle: () => (throttleSessao && !throttleSessao.concluido ? pintarThrottle() : telaThrottles()),
    iterator: () => (iteratorSessao && !iteratorSessao.concluido ? pintarIterator() : telaIterators()),
    pager: () => (pagerSessao && !pagerSessao.concluido ? pintarPager() : telaPagers()),
    evict: () => (evictSessao && !evictSessao.concluido ? pintarEvict() : telaEvicts()),
    histogram: () => (histogramSessao && !histogramSessao.concluido ? pintarHistogram() : telaHistograms()),
    gauge: () => (gaugeSessao && !gaugeSessao.concluido ? pintarGauge() : telaGauges()),
    backfill: () => (backfillSessao && !backfillSessao.concluido ? pintarBackfill() : telaBackfills()),
    skew: () => (skewSessao && !skewSessao.concluido ? pintarSkew() : telaSkews()),
    hotspot: () => (hotspotSessao && !hotspotSessao.concluido ? pintarHotspot() : telaHotspots()),
    tail: () => (tailSessao && !tailSessao.concluido ? pintarTail() : telaTails()),
    slo: () => (sloSessao && !sloSessao.concluido ? pintarSlo() : telaSlos()),
    sli: () => (sliSessao && !sliSessao.concluido ? pintarSli() : telaSlis()),
    probe: () => (probeSessao && !probeSessao.concluido ? pintarProbe() : telaProbes()),
    trace: () => (traceSessao && !traceSessao.concluido ? pintarTrace() : telaTraces()),
    scrape: () => (scrapeSessao && !scrapeSessao.concluido ? pintarScrape() : telaScrapes()),
    rollup: () => (rollupSessao && !rollupSessao.concluido ? pintarRollup() : telaRollups()),
    webhook: () => (webhookSessao && !webhookSessao.concluido ? pintarWebhook() : telaWebhooks()),
    fanout: () => (fanoutSessao && !fanoutSessao.concluido ? pintarFanout() : telaFanouts()),
    ingest: () => (ingestSessao && !ingestSessao.concluido ? pintarIngest() : telaIngests()),
    otel: () => (otelSessao && !otelSessao.concluido ? pintarOtel() : telaOtels()),
    sampler: () => (samplerSessao && !samplerSessao.concluido ? pintarSampler() : telaSamplers()),
    exemplar: () => (exemplarSessao && !exemplarSessao.concluido ? pintarExemplar() : telaExemplars()),
    egress: () => (egressSessao && !egressSessao.concluido ? pintarEgress() : telaEgresses()),
    gateway: () => (gatewaySessao && !gatewaySessao.concluido ? pintarGateway() : telaGateways()),
    failover: () => (failoverSessao && !failoverSessao.concluido ? pintarFailover() : telaFailovers()),
    oncall: () => (oncallSessao && !oncallSessao.concluido ? pintarOncall() : telaOncalls()),
    severity: () => (severitySessao && !severitySessao.concluido ? pintarSeverity() : telaSeverities()),
    incident: () => (incidentSessao && !incidentSessao.concluido ? pintarIncident() : telaIncidents()),
    fracos: telaPontosFracos,
    nivel: () => (nivelSessao && !nivelSessao.concluido ? pintarNivel() : telaNivel()),
    pergunta: () => (perguntaSessao && !perguntaSessao.concluido ? pintarPergunta() : telaPerguntas()),
    reducao: () => (reducaoSessao && !reducaoSessao.concluido ? pintarReducao() : telaReducoes()),
    verbo: () => (frasalSessao && !frasalSessao.concluido ? pintarFrasal() : telaFrasais()),
    livre: () => (livreSessao && !livreSessao.concluido ? pintarLivre() : telaLivres()),
    resumo: telaResumo,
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
