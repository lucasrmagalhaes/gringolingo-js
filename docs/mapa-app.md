# Mapa do js/app.js e plano de divisão

Medido em 23/12/2026, no commit d4a6630. Os números de linha são desse commit.
Este documento é o plano da fase 1. A divisão foi feita depois, com o ok do Lucão. O texto abaixo fica como estava no plano, e esta parte diz o que mudou.

## Como ficou

- Os 46 módulos saíram na ordem do plano, um por commit. O maior tem 712 linhas. O `app.js` tem 546: a abertura e o mapa de rotas do botão voltar.
- A base foi a `main` depois dos PRs 133 e 134, então os números de linha abaixo já não batem.
- Os problemas listados em "Problemas que já existem hoje" foram corrigidos antes, no PR 133.
- `TETO_JS` subiu para 2.520.000, em commit próprio.
- A `VERSAO` subiu uma vez só, de v160 para v161, e não a cada extração. Quarenta e seis números passariam de v199, e nove testes exigem `gringolingo-v1` seguido de dois dígitos. As versões do meio nunca vão ao ar.
- Uma asserção mudou de forma: `mostrarResultado = () =>` virou `definirMostrarResultado(() =>`, porque o estado mora em outro módulo.

- Em 31/12/2026, as cenas deixaram de ser baixadas na abertura. Cada módulo de cenas guarda as próprias rotas, e o `js/partes.js` diz qual arquivo cada treino pede.

## Resumo

- O `js/app.js` tem 21.260 linhas, 1.487 funções e 439 variáveis e constantes de topo (429 com `let`). São 405 telas, mais o mapa `telasDoHub`.
- A proposta tem 46 módulos novos em `js/`, o maior com 710 linhas. O `app.js` fica com 544.
- 349 cenas usam o mesmo motor de lista. Elas saem fácil. O difícil é o núcleo de navegação e o estado que muitas telas escrevem.
- **Decisão pendente:** a divisão acrescenta cerca de 58 KB de `import` e `export`. O teste do pacote só tem 9 KB de folga. O teto `TETO_JS` precisa subir (veja "O teto de tamanho").

### O que já foi ensaiado

A divisão completa foi gerada por script numa cópia descartável, fora do repositório:

| Verificação | Resultado |
|---|---|
| `node --test` com os 46 módulos e o auxiliar de testes proposto | 795 de 796 passam. A única falha é o teto de tamanho |
| `node --test` só com o `nucleo.js` extraído | 796 de 796 passam |
| 408 rotas abertas no Chromium, antes e depois, mais o primeiro botão de cada tela | HTML igual nas 797 comparações, sem erro de JavaScript |
| Service worker ativo, servidor desligado e página recarregada | A tela inicial abre |

O ensaio não respondeu exercícios, não usou microfone nem voz e não entrou em conta. Esses fluxos ficam para a conferência de cada extração.
Nas primeiras rodadas, dicionário, parceiro e pergunta do dia deram diferença por carregamento assíncrono. Com espera maior nessas telas, sumiu.

## Como o app funciona hoje

### Navegação

- Toda tela segue a mesma ordem: `limparTela()`, `telaAtiva = 'x'`, `registrarRota('x')`, limpar `#app` e desenhar.
- `registrarRota` compara com `history.state.tela`, não com `telaAtiva`. Mesmo nome não faz nada. Saindo de `licao` ou `resultado`, troca a entrada. No resto, empilha.
- `voltarTela` só desenha direto com profundidade zero. Nos outros casos chama `history.back()` e a tela muda no `popstate`.
- Só `telaInicial` chama `normalizarHistorico`. Ela liga `suprimirPop` e zera `profundidade` antes do `history.go(-n)`. Essa ordem não pode mudar.
- `limparTela` para o microfone, tira o teclado, limpa os timers e zera seis intervalos e quatro travas. Não para a fala (`calar`) nem apaga a gravação (`descartarVoz`).
- Há dois mapas de rotas. `telasDoHub` (383 entradas) abre a lista. `TELAS_POR_NOME` (403 entradas) retoma a sessão aberta. Rota esquecida no segundo cai na tela inicial, sem erro.

### Cenas

- O trio `telaX`, `abrirX`, `pintarX` chama `listarCena`, `abrirCenaLista` e `pintarCenaLista`.
- Cada trio tem a sua `let xSessao`. Só o trio escreve. `iniciar` só lê.
- Os 267 trios das linhas 3930 a 10615 foram comparados por script: nenhuma divergência de comportamento. `telaSessoes` só muda o nome da variável (`sessaoFala`).
- `T` é `null` até `carregarTreinos()` terminar. Os módulos novos leem `T.X` na hora da chamada, nunca no topo.

### Abertura, em ordem

1. Fonte, contexto do log, mapa de rotas e `popstate`.
2. Lê o desafio do link, depois o erro de login da URL, e liga `authCarregando`.
3. Com `?debug`, abre o diagnóstico e para.
4. Desenha a tela inicial.
5. Registra o service worker, métricas, lembrete, vozes e eventos de rede.
6. Com nuvem configurada, confere o Google e a sessão.

### Funções mais chamadas

| Função (linha) | Chamada por | Módulo novo |
|---|---|---|
| `pintarCenaLista` (17406) | 353 | motor-cenas |
| `abrirCenaLista` (17398) | 349 | motor-cenas |
| `listarCena` (17393) | 346 | motor-cenas |
| `subCena` (17389) | 330 | motor-cenas |
| `diaLocalAgora` (479) | 109 | nucleo |
| `limparTela` (114) | 80 | nucleo |
| `registrarRota` (142) | 78 | nucleo |
| `focarTela` (2326) | 71 | nucleo |
| `abrirTreino` (14031) | 70 | mapa-treinos |
| `descartarVoz` (17127) | 68 | fala-comum |
| `calar` (11526) | 66 | nucleo |
| `topoVoltar` (11703) | 63 | fala-comum |
| `voltarTela` (164) | 62 | nucleo |
| `telaConversa` (11712) | 51 | telas-conversa |
| `pintarFim` (12202) | 30 | fala-comum |
| `timerDeTela` (92) | 23 | nucleo |
| `campoResposta` (11802) | 19 | fala-comum |
| `cartaoComNivel` (16157) | 17 | fala-comum |
| `telaInicial` (266) | 16 | telas-inicio |
| `cartaoTutor` (11822) | 16 | fala-comum |

## Estado compartilhado

Módulo que importa uma variável só pode ler. Escrever dá `TypeError` na hora do clique, e nem `node --check` nem os testes de hoje pegam.
A solução é `export let` no dono e uma função `definirX(valor)` para quem escreve de fora. A leitura não muda.
São 25 variáveis nessa situação. Todas ficam em `nucleo.js`, menos `filtroHub` (hub-treinos) e `sombraSessao` (telas-frases). O resto do estado vai junto com quem escreve.

| Variável | Escrita por, fora do dono | Leitores no total |
|---|---|---|
| `telaAtiva` (64) | 80 funções | 16 |
| `sessao` (62) | 14 funções | 12 |
| `geracaoAuth` (69) | aposLogin, cartaoConta, linhaApagarConta, iniciar | 4 |
| `usuarioEmail` (63) | aposLogin, cartaoConta, linhaApagarConta, iniciar | 7 |
| `syncPendente` (65) | aposLogin, cartaoConta, linhaApagarConta, iniciar | 3 |
| `avisoPerfil` (75) | telaInicial, telaLogin, finalizarAuth | 1 |
| `authCarregando` (68) | aposLogin, cartaoConta, iniciar | 1 |
| `provedores` (71) | aposLogin, telaPerfil, linhaGoogle | 2 |
| `filtroHub` (13559) | cartaoGrupo, cartaoEstrela, cartaoAusencia | 8 |
| `recAtivo` (98) | reconhecerFala, escutarPasseio | 3 |
| `atalhosAtivos` (72) | ligarAtalhos, ligarTeclasDaFala | 3 |
| `intervaloLivre` (80) | ligarCronometroLivre, enviarLivre | 3 |
| `intervaloRapido` (81) | ligarCronometroRapido, pintarRapido | 3 |
| `intervaloRevisao` (83) | fecharRevisao, ligarCronometroRevisao | 3 |
| `pedidoInstalar` (67) | cartaoInstalar, iniciar | 1 |
| `desafioAtivo` (76) | esquecerDesafio, iniciar | 1 |
| `avisoPendente` (74) | finalizarAuth, iniciar | 1 |
| `intervaloRelampago` (78) | telaRelampago | 2 |
| `intervaloFala` (79) | ligarRelogio | 1 |
| `intervaloDemo` (82) | ligarCronometroDemo | 2 |
| `avancando` (1877) | continuar | 1 |
| `temGoogle` (70) | checarGoogle | 4 |
| `timerLembrete` (73) | agendarLembrete | 1 |
| `sombraSessao` (11524) | cartaoSombra | 3 |
| `semRede` (66) | iniciar | 3 |

Um objeto de estado (`E.sessao`) foi testado e descartado: quebraria 31 asserções. Os setters quebram zero.

### Ligações que não aparecem nas chamadas

- `pedirSaidaDaLicao` busca `.licao-topo .fechar`, criado na lição, na história e no relâmpago.
- `telaConversa` anexa `#lista-hub` e só depois chama `pintarListaHub`.
- `ligarTeclasDaFala` clica no primeiro `.btn-verde` habilitado da tela.
- As folhas do hub e o aviso de nível ficam em `document.body`. `limparTela` não as remove.
- `pintarFim` grava o histórico direto e lê `profundidade`.
- `iniciar()` continua na última linha do `app.js`. Nenhum módulo novo executa tela ao carregar.
- Há parâmetros locais chamados `sessao`. Não renomear por busca e troca.

## Módulos e ordem de extração

As três primeiras são a base: quase toda tela depende delas, então saem antes. Daí em diante, a ordem vai em geral do menos para o mais acoplado, com áreas próximas juntas.
"Depende de" conta módulos do app, sem contar `game.js`, `audio.js` e outros que já existem.

| Nº | Módulo | O que leva | Linhas | Telas | Depende de |
|---|---|---|---|---|---|
| 1 | `nucleo.js` | Estado da navegação, histórico, `limparTela`, timers, tema, foco, carga dos treinos e estado de conta | 329 | 1 | 2 |
| 2 | `fala-comum.js` | Topo, campo de resposta, microfone, gravação, teclado, cartão do tutor e fim de treino | 360 | 0 | 3 |
| 3 | `motor-cenas.js` | Lista, abertura e pintura das cenas padrão | 216 | 1 | 3 |
| 4 | `cenas-operacao.js` | Sonda a estouro | 328 | 12 | 2 |
| 5 | `cenas-lsm.js` | Flush a evict | 328 | 12 | 2 |
| 6 | `cenas-observabilidade.js` | Histogram a incident | 388 | 24 | 2 |
| 7 | `cenas-entrega.js` | Manual a tanque | 409 | 15 | 2 |
| 8 | `cenas-integridade.js` | Segredo a leque | 409 | 15 | 2 |
| 9 | `cenas-isolamento.js` | Floco a general | 409 | 15 | 2 |
| 10 | `cenas-processos.js` | Impasse a cadeado | 490 | 18 | 2 |
| 11 | `cenas-limites.js` | Cota a percentil | 490 | 18 | 2 |
| 12 | `cenas-filas.js` | Saga a cronômetro | 490 | 18 | 2 |
| 13 | `cenas-acesso.js` | Amostra a revogação | 490 | 18 | 2 |
| 14 | `cenas-consenso.js` | Quórum a deixa | 490 | 18 | 2 |
| 15 | `cenas-registro.js` | WAL a promote | 490 | 18 | 2 |
| 16 | `cenas-combinados.js` | Brecha a dono | 571 | 21 | 2 |
| 17 | `cenas-estruturas.js` | Bloom a causal | 571 | 21 | 2 |
| 18 | `cenas-shards.js` | Shard a fence | 652 | 24 | 2 |
| 19 | `cenas-vida.js` | Pista a sábado | 331 | 12 | 2 |
| 20 | `cenas-carreira.js` | Cultura, aumento, produto, proposta, futuro e afins | 355 | 13 | 2 |
| 21 | `cenas-equipe.js` | Sprint a elevador | 492 | 18 | 2 |
| 22 | `cenas-cotidiano.js` | Sistema, rotina, salário, slack, viagem e afins | 571 | 21 | 2 |
| 23 | `cenas-reuniao.js` | Relato, decisão, plantão, retro, STAR e afins | 515 | 18 | 4 |
| 24 | `treinos-fluencia.js` | Nível, perguntas, fala rápida, phrasal verbs, fala livre | 700 | 5 | 3 |
| 25 | `telas-ouvir.js` | Pronúncia e ouvir uma cena | 313 | 2 | 4 |
| 26 | `treinos-opiniao.js` | Opinião, descrever, pensa em inglês | 277 | 3 | 4 |
| 27 | `treinos-escuta.js` | Remoto, contos, números, esclarecer, ênfase | 545 | 5 | 4 |
| 28 | `treinos-tecnico.js` | Técnico, idioms, pergunta do dia, deslizes, mais erradas | 542 | 5 | 5 |
| 29 | `treinos-passeio.js` | Só áudio, sotaques, desafio do dia, três minutos | 556 | 4 | 4 |
| 30 | `telas-frases.js` | Sombra, frases de sobrevivência, desafio de 5 minutos | 542 | 2 | 5 |
| 31 | `treinos-montados.js` | Papo, simulado, completa, foco, caderno, junta, mês, surpresa, abertas | 710 | 10 | 7 |
| 32 | `telas-sistema.js` | Sobre, privacidade, novidades, service worker, diagnóstico | 205 | 3 | 2 |
| 33 | `telas-dicionario.js` | Vocabulário e dicionário | 302 | 2 | 2 |
| 34 | `telas-licao.js` | Dica, exercício, diálogo da unidade, chefão | 624 | 3 | 2 |
| 35 | `telas-resultado.js` | Resultado, chefão perdido, nível, confete e desafio por link | 348 | 2 | 4 |
| 36 | `telas-revisao.js` | Pontos fracos, minha lista, escuta, caixa, verbos e relâmpago | 323 | 1 | 5 |
| 37 | `hub-cartoes-ritmo.js` | Cartões do hub: saldo até fecho | 582 | 0 | 2 |
| 38 | `hub-cartoes-semana.js` | Cartões do hub: balanço até lote | 593 | 0 | 3 |
| 39 | `hub-cartoes-memoria.js` | Cartões do hub: ausência até idioma | 403 | 0 | 10 |
| 40 | `telas-painel.js` | Painel da fala, resumo, plano, histórico | 382 | 2 | 7 |
| 41 | `telas-conta.js` | Login, Google, sincronização, cartão da conta | 349 | 1 | 5 |
| 42 | `telas-perfil.js` | Perfil, pontos fracos, voz, jornada, backup, lembrete, fonte | 614 | 2 | 9 |
| 43 | `hub-treinos.js` | Lista do hub, trilha de 30 dias, banner, busca, guia, unidades | 641 | 0 | 8 |
| 44 | `mapa-treinos.js` | `telasDoHub` e `abrirTreino` | 425 | 1 | 28 |
| 45 | `telas-conversa.js` | Conversa, diálogos, parceiro de IA | 556 | 2 | 8 |
| 46 | `telas-inicio.js` | Tela inicial, metas, missões, instalar, unidades | 466 | 1 | 14 |
| | `app.js` | `iniciar()` e o mapa de rotas do botão voltar | 544 | 0 | 38 |

`telasDoHub` conta como tela em `mapa-treinos.js` só pelo nome. Cada linha é um commit.

### Regras da mudança

- Mover o texto sem reescrever. Permitido: `export`, `import` e os setters. No ensaio, 119 das 1.487 funções mudaram, só por causa de setter.
- Módulos direto em `js/`, não em subpasta. O teste do offline, o do tamanho e o de ids repetidos só olham o primeiro nível. Numa subpasta eles deixariam de vigiar o código novo, em silêncio.
- Ciclo entre módulos é aceito, porque as telas chamam umas às outras. Só pode haver `function` nas chamadas cruzadas, nunca valor lido no topo.
- Durante a fase 2, um módulo pode importar do `app.js` o que ainda não saiu. O ensaio com só o `nucleo.js` extraído funcionou assim.
- Bugs encontrados não são corrigidos nesta tarefa.

### A cada extração

1. Mover a área e conferir, declaração por declaração, que o texto é igual ao da `main`, fora `export` e setters.
2. Incluir o arquivo em `ESSENCIAIS` no `sw.js`.
3. Rodar `node --test`.
4. Subir com `npm start` e abrir as telas movidas ao lado da versão anterior, com resposta certa, resposta errada, voltar e sair.
5. Abrir com o servidor desligado.
6. A cada cinco extrações, um subagente que não escreveu o código procura mudança de comportamento no diff.

A `VERSAO` sobe a cada extração, como pedido. Dez testes exigem o texto `gringolingo-v158`. O número é trocado neles junto, sem virar padrão mais solto.

## Testes que leem o fonte

115 arquivos fazem 1.582 asserções sobre o texto do `app.js`:

| Tipo | Quantas | Exemplo |
|---|---|---|
| Texto presente num trecho entre duas funções | 654 | `witness: telaWitnesses` dentro de `telasDoHub` |
| Texto ausente num trecho | 401 | `VERIFICAR` não aparece entre `telaWitnesses` e `telaAbertas` |
| Ordem entre duas funções no arquivo | 211 | `pintarWitness` antes de `telaAbertas` |
| Contagem no arquivo todo | 164 | `function cartaoMeta(` aparece uma vez |
| Texto presente ou ausente no arquivo todo | 147 | |
| Outras | 5 | |

### O perigo: teste verde sem testar nada

Quando uma função some do arquivo, `indexOf` devolve -1 e o trecho fica vazio. "Não contém VERIFICAR" passa num texto vazio.
Com o `app.js` vazio, 405 asserções continuam verdes. Apontar cada teste só para o módulo novo também afrouxa, porque muitos trechos cobrem milhares de linhas vizinhas.

### Proposta

**Commit zero, antes de mover qualquer código:**

1. Criar `tests/fonte-app.js`. Ele lê todos os módulos do app, tira o `export` e remonta o texto na ordem original, guardada em `tests/ordem-app.json`.
2. Ele lança erro se uma declaração faltar, sobrar, repetir ou estiver fora de ordem dentro do módulo.
3. Nos 115 arquivos, trocar só a leitura do `app.js` por `fonteDoApp()`. O texto esperado de cada asserção não muda.
4. Trocar os `slice(indexOf(A), indexOf(B))` por `fatia(app, A, B)`, que lança erro se A ou B não existir. Isso aperta os testes.
5. Exigir que as duas funções existam nas 211 comparações de ordem.
6. Criar `tests/modulos.test.js`: nenhum módulo novo acima de 800 linhas, todo `import` aponta para um `export` que existe e ninguém atribui a nome importado.

**O que muda de sentido:** nas 211 asserções de ordem, a posição entre módulos diferentes passa a valer pelo manifesto. Dentro de um módulo, ela continua conferida no código. A ordem no arquivo não afeta o que o usuário vê.

Trocar asserção de texto por teste de comportamento fica para depois. Fazer isso junto com a mudança tiraria a rede de proteção no momento em que ela mais importa.

## O teto de tamanho

- `TETO_JS`, em `js/hub.js:546`, limita a soma dos arquivos de `js/` a 2.460.000 bytes. Hoje são 2.450.666.
- A divisão ensaiada soma 57.991 bytes e vai a cerca de 2.508.700.
- Só a palavra `export` em 1.377 declarações já passa da folga.
- **Recomendação:** subir o teto para 2.520.000, num commit próprio que explique a conta. É a única asserção cujo limite mudaria.
- Pôr os módulos em subpasta faria o teste passar, mas porque ele deixaria de medir 600 KB. Não recomendo.

## Riscos

| Risco | Como tratar |
|---|---|
| `avancando` fica longe de `limparTela` e o segundo CONTINUAR trava | As duas ficam em `nucleo.js` |
| Dois contadores `geracaoAuth` deixam um login antigo valer | Um só, no `nucleo.js`, lido depois do `await` |
| Rota esquecida abre a tela inicial sem erro | Abrir as rotas por script a cada extração |
| Quem está no service worker antigo recebe o `app.js` novo sem os módulos novos e fica offline antes de atualizar | Lido no `sw.js`, não reproduzido. A janela é curta e já existe hoje quando um arquivo novo entra. O PR não consegue mudar o service worker que já está instalado |
| Mais 46 arquivos na primeira visita | Não medi o efeito em rede lenta. Depois da primeira visita, tudo vem do cache |

## Problemas que já existem hoje

Anotados para depois. A comparação antes e depois precisa contar com eles.

- Reproduzido: num exercício de digitar, Enter corrige e já avança, sem mostrar o retorno (exercises.js:410 e app.js:1695).
- Só lidos no código:
  - TENTAR DE NOVO depois do chefão ou da história com menos de três estrelas dá erro (1988).
  - DESAFIAR depois da história gera um link sem efeito.
  - Voltar para a rota `resultado` abre o último resultado de fala, não o da lição.
  - No Parceiro, LIMPAR durante um pedido é desfeito pela resposta.
  - O lembrete desligado ainda pode avisar uma vez.
  - Com o armazenamento bloqueado, `iniciar` pode falhar antes da primeira tela (20762).
- Código sem uso: `botaoFluencia`, `blocoAgora`, `heroDoHub` e `saudacaoDaHora`. `treinosProntos` nunca é lida. `heroDoHub` é exigida por um teste, então fica.

## Telas por módulo

O número entre parênteses é a linha no `app.js` atual. "Usa" e "Usado por" saem da árvore do código.

### nucleo.js

- Origem no app.js: 32 a 242, 2298 a 2358
- Funções: 20
- Telas: telaAtiva (64)
- Usa: telas-inicio, telas-conta
- Usado por: 46 módulos

### fala-comum.js

- Origem no app.js: 11562 a 11607, 11684 a 11710, 11802 a 11837, 12202 a 12239, 16157 a 16178, 17092 a 17261
- Funções: 17
- Telas: nenhuma
- Usa: nucleo, telas-conversa, telas-painel
- Usado por: 15 módulos

### motor-cenas.js

- Origem no app.js: 17263 a 17421, 18427 a 18441, 20591 a 20615
- Funções: 11
- Telas: telaListaFala (18427)
- Usa: fala-comum, nucleo, telas-conversa
- Usado por: 25 módulos

### cenas-operacao.js

- Origem no app.js: 4865 a 5177
- Funções: 36
- Telas: telaSondas (4866), telaSementes (4892), telaRegistros (4918), telaRastros (4944), telaParadas (4970), telaPods (4996), telaLints (5022), telaOrigens (5048), telaLinks (5074), telaCpus (5100), telaCopias (5126), telaEstouros (5152)
- Usa: motor-cenas, nucleo
- Usado por: mapa-treinos, app

### cenas-lsm.js

- Origem no app.js: 9944 a 10255
- Funções: 36
- Telas: telaFlushes (9944), telaMemtables (9970), telaExtents (9996), telaManifests (10022), telaHedges (10048), telaDebounces (10074), telaSstables (10100), telaLatches (10126), telaThrottles (10152), telaIterators (10178), telaPagers (10204), telaEvicts (10230)
- Usa: motor-cenas, nucleo
- Usado por: mapa-treinos, app

### cenas-observabilidade.js

- Origem no app.js: 10256 a 10615
- Funções: 72
- Telas: telaHistograms (10256), telaGauges (10271), telaBackfills (10286), telaSkews (10301), telaHotspots (10316), telaTails (10331), telaSlos (10346), telaSlis (10361), telaProbes (10376), telaTraces (10391), telaScrapes (10406), telaRollups (10421), telaWebhooks (10436), telaFanouts (10451), telaIngests (10466), telaOtels (10481), telaSamplers (10496), telaExemplars (10511), telaEgresses (10526), telaGateways (10541), telaFailovers (10556), telaOncalls (10571), telaSeverities (10586), telaIncidents (10601)
- Usa: motor-cenas, nucleo
- Usado por: mapa-treinos, app

### cenas-entrega.js

- Origem no app.js: 4475 a 4864
- Funções: 45
- Telas: telaManuais (4476), telaVerdes (4502), telaCertificados (4528), telaRebases (4554), telaConsultas (4580), telaReplicas (4606), telaEnsaios (4632), telaDiscos (4658), telaPaginas (4684), telaSquashes (4710), telaCircuitos (4736), telaJobs (4762), telaColheitas (4788), telaSessoes (4814), telaTanques (4840)
- Usa: motor-cenas, nucleo
- Usado por: mapa-treinos, app

### cenas-integridade.js

- Origem no app.js: 6114 a 6503
- Funções: 45
- Telas: telaSegredos (6114), telaFantasmas (6140), telaInteiros (6166), telaFiltros (6192), telaOrdens (6218), telaProvas (6244), telaOrfaos (6270), telaAcenos (6296), telaGastos (6322), telaInstaveis (6348), telaDuplicados (6374), telaApagoes (6400), telaReplays (6426), telaEcos (6452), telaLeques (6478)
- Usa: motor-cenas, nucleo
- Usado por: mapa-treinos, app

### cenas-isolamento.js

- Origem no app.js: 7908 a 8299
- Funções: 45
- Telas: telaFlocos (7908), telaEpocas (7934), telaVetores (7960), telaSujeiras (7986), telaInstantaneos (8012), telaSeriais (8038), telaFomes (8064), telaInversoes (8090), telaIdades (8116), telaSidecars (8142), telaEmbaixadores (8168), telaAdaptadores (8194), telaBizantinos (8221), telaParticoes (8247), telaGenerais (8273)
- Usa: motor-cenas, nucleo
- Usado por: mapa-treinos, app

### cenas-processos.js

- Origem no app.js: 5178 a 5645
- Funções: 54
- Telas: telaImpasses (5178), telaDominios (5204), telaMortas (5230), telaPonteiros (5256), telaEleicoes (5282), telaFreios (5308), telaPausas (5334), telaDerivas (5360), telaDescritores (5386), telaReservas (5412), telaVarreduras (5438), telaPortas (5464), telaInodos (5490), telaSaidas (5516), telaManadas (5542), telaGotejos (5568), telaFrios (5594), telaCadeados (5620)
- Usa: motor-cenas, nucleo
- Usado por: mapa-treinos, app

### cenas-limites.js

- Origem no app.js: 5646 a 6113
- Funções: 54
- Telas: telaCotas (5646), telaCiclos (5672), telaZumbis (5698), telaCisoes (5724), telaRajadas (5750), telaBrasas (5776), telaDatagramas (5802), telaPasses (5828), telaCarimbos (5854), telaPilhas (5880), telaCanos (5906), telaGiros (5932), telaCompactas (5958), telaDiarios (5984), telaVagoes (6010), telaCorridas (6036), telaIndices (6062), telaPercentis (6088)
- Usa: motor-cenas, nucleo
- Usado por: mapa-treinos, app

### cenas-filas.js

- Origem no app.js: 6504 a 6971
- Funções: 54
- Telas: telaSagas (6504), telaCaixas (6530), telaApagados (6556), telaEsperas (6582), telaCursores (6608), telaFilas (6634), telaDisjuntores (6660), telaAlugueis (6686), telaPulsos (6712), telaPiscinas (6738), telaBaldes (6764), telaCercas (6790), telaTremores (6816), telaPortarias (6842), telaColas (6868), telaAnteparos (6894), telaDescartes (6920), telaCronometros (6946)
- Usa: motor-cenas, nucleo
- Usado por: mapa-treinos, app

### cenas-acesso.js

- Origem no app.js: 6972 a 7439
- Funções: 54
- Telas: telaAmostras (6972), telaNichos (6998), telaLacres (7024), telaSemaforos (7050), telaBarreiras (7076), telaTrincos (7102), telaRecuos (7128), telaVigias (7154), telaAmpulhetas (7180), telaCaronas (7206), telaVenenos (7232), telaFarois (7258), telaAncoras (7284), telaMalhas (7310), telaFendas (7336), telaCofres (7362), telaAudiencias (7388), telaRevogacoes (7414)
- Usa: motor-cenas, nucleo
- Usado por: mapa-treinos, app

### cenas-consenso.js

- Origem no app.js: 7440 a 7907
- Funções: 54
- Telas: telaQuoruns (7440), telaMaiorias (7466), telaArbitros (7492), telaLideres (7518), telaMandatos (7544), telaSeguidores (7570), telaOrquestradores (7596), telaCoreografias (7622), telaCompensacoes (7648), telaPrimarios (7674), telaEspelhos (7700), telaAscensoes (7726), telaTravessias (7752), telaRetaguardas (7778), telaContornos (7804), telaRumores (7830), telaReparos (7856), telaDeixas (7882)
- Usa: motor-cenas, nucleo
- Usado por: mapa-treinos, app

### cenas-registro.js

- Origem no app.js: 8300 a 8770
- Funções: 54
- Telas: telaWals (8300), telaLsns (8326), telaCheckpoints (8352), telaNonces (8379), telaHmacs (8405), telaEnvelopes (8431), telaLeases (8458), telaRenovacoes (8484), telaVencimentos (8510), telaOutboxes (8537), telaInboxes (8563), telaRelays (8589), telaOffsets (8615), telaLags (8641), telaAcks (8667), telaSnapshots (8693), telaRestores (8719), telaPromotes (8745)
- Usa: motor-cenas, nucleo
- Usado por: mapa-treinos, app

### cenas-combinados.js

- Origem no app.js: 3930 a 4474
- Funções: 63
- Telas: telaBrechas (3930), telaMudas (3956), telaGauchos (3982), telaRadares (4008), telaAplausos (4034), telaGripes (4060), telaPms (4086), telaLaudos (4112), telaRumos (4138), telaAcessos (4164), telaLicencas (4190), telaJargoes (4216), telaBandeiras (4242), telaGelos (4268), telaLimites (4294), telaCanarios (4320), telaDespedidas (4346), telaRepeticoes (4372), telaCargas (4398), telaBoletins (4424), telaDonos (4450)
- Usa: motor-cenas, nucleo
- Usado por: mapa-treinos, app

### cenas-estruturas.js

- Origem no app.js: 8771 a 9319
- Funções: 63
- Telas: telaBlooms (8771), telaCucos (8797), telaEsbocos (8823), telaMerkles (8849), telaRadixes (8875), telaTries (8901), telaGossips (8927), telaPhis (8953), telaAccruals (8979), telaHints (9006), telaVacuums (9032), telaFreezes (9058), telaBitmaps (9085), telaRoarings (9111), telaHypers (9137), telaCrdts (9164), telaLwws (9190), telaOrsets (9216), telaVectors (9242), telaDots (9268), telaCausals (9294)
- Usa: motor-cenas, nucleo
- Usado por: mapa-treinos, app

### cenas-shards.js

- Origem no app.js: 9320 a 9943
- Funções: 72
- Telas: telaShards (9320), telaRebalances (9346), telaSplits (9372), telaWatermarks (9398), telaBarriers (9424), telaAligns (9450), telaWitnesses (9476), telaVoters (9502), telaLearners (9528), telaChecksums (9554), telaBulkheads (9580), telaFallbacks (9606), telaTombstones (9632), telaPurges (9658), telaReclaims (9684), telaJournals (9710), telaSegments (9736), telaSpills (9762), telaStripes (9788), telaParities (9814), telaRebuilds (9840), telaEpochs (9866), telaBallots (9892), telaFences (9918)
- Usa: motor-cenas, nucleo
- Usado por: mapa-treinos, app

### cenas-vida.js

- Origem no app.js: 3555 a 3787, 3824 a 3900
- Funções: 36
- Telas: telaPistas (3555), telaCalmas (3581), telaFolgas (3607), telaRespeitos (3633), telaDebitos (3659), telaIndicacoes (3685), telaUx (3711), telaForum (3737), telaVisto (3763), telaFacils (3824), telaStacks (3850), telaSabados (3876)
- Usa: motor-cenas, nucleo
- Usado por: mapa-treinos, app

### cenas-carreira.js

- Origem no app.js: 18780 a 19116
- Funções: 39
- Telas: telaCulturas (18780), telaAumentos (18806), telaRotas (18832), telaVivos (18858), telaProdutos (18884), telaFechos (18910), telaNarras (18936), telaBancos (18962), telaRecusas (18988), telaMapas (19014), telaDuros (19040), telaPropostas (19066), telaFuturos (19092)
- Usa: motor-cenas, nucleo
- Usado por: mapa-treinos, app

### cenas-equipe.js

- Origem no app.js: 2711 a 2787, 2833 a 2909, 2980 a 3134, 3140 a 3216, 3329 a 3405
- Funções: 54
- Telas: telaSprints (2711), telaSeguros (2737), telaMeetups (2763), telaRodadas (2833), telaMigras (2859), telaEstreias (2885), telaPokers (2980), telaLeigos (3006), telaRecrutas (3032), telaCulpas (3058), telaRaios (3084), telaOfertas (3110), telaPedidos (3140), telaCoberturas (3166), telaLooms (3192), telaGraficos (3329), telaHandoffs (3355), telaElevadores (3381)
- Usa: motor-cenas, nucleo
- Usado por: mapa-treinos, app

### cenas-cotidiano.js

- Origem no app.js: 19335 a 19697, 19843 a 20023
- Funções: 63
- Telas: telaSistemas (19335), telaCodigos (19361), telaColegas (19387), telaModelos (19413), telaFuros (19439), telaRotinas (19465), telaPalestras (19491), telaDuvidas (19517), telaSinais (19543), telaFalhas (19569), telaMentorias (19595), telaSocorros (19621), telaSalarios (19647), telaProjetos (19673), telaLinhas (19843), telaSlacks (19869), telaSociais (19895), telaTermos (19921), telaGestores (19947), telaFinais (19973), telaViagens (19999)
- Usa: motor-cenas, nucleo
- Usado por: mapa-treinos, app

### cenas-reuniao.js

- Origem no app.js: 18186 a 18283, 18476 a 18552, 18579 a 18733, 20161 a 20315
- Funções: 54
- Telas: telaRelatos (18186), telaCortesias (18219), telaAquecer (18252), telaDecisoes (18476), telaPares (18502), telaPlantoes (18528), telaEstimativas (18579), telaConsensos (18605), telaAtendimentos (18631), telaRequisitos (18657), telaMetricas (18683), telaAprendizados (18709), telaRetros (20161), telaChegadas (20187), telaLigacoes (20213), telaDemos (20239), telaPrazos (20265), telaStars (20291)
- Usa: nucleo, fala-comum, telas-conversa, motor-cenas
- Usado por: mapa-treinos, app

### treinos-fluencia.js

- Origem no app.js: 16179 a 16863
- Funções: 22
- Telas: telaNivel (16180), telaPerguntas (16297), telaReducoes (16425), telaFrasais (16577), telaLivres (16700)
- Usa: nucleo, fala-comum, telas-conversa
- Usado por: telas-inicio, treinos-montados, telas-painel, hub-treinos, mapa-treinos, hub-cartoes-memoria, app

### telas-ouvir.js

- Origem no app.js: 12763 a 13063
- Funções: 8
- Telas: telaPronuncia (12763), telaOuvido (12905)
- Usa: nucleo, fala-comum, telas-conversa, telas-painel
- Usado por: telas-conversa, hub-cartoes-memoria, app

### treinos-opiniao.js

- Origem no app.js: 20471 a 20590, 20616 a 20759
- Funções: 11
- Telas: telaOpinioes (20471), telaDescricoes (20513), telaRapidos (20555)
- Usa: nucleo, fala-comum, telas-conversa, motor-cenas
- Usado por: telas-inicio, telas-painel, mapa-treinos, app

### treinos-escuta.js

- Origem no app.js: 17947 a 18178, 18285 a 18425, 20317 a 20469
- Funções: 19
- Telas: telaRemoto (17947), telaContos (17990), telaNumeros (18032), telaClaros (18285), telaEnfases (20317)
- Usa: nucleo, fala-comum, telas-conversa, motor-cenas
- Usado por: telas-painel, mapa-treinos, hub-cartoes-memoria, app

### treinos-tecnico.js

- Origem no app.js: 17423 a 17945
- Funções: 20
- Telas: telaTecnicos (17423), telaIdiomas (17465), telaPerguntaDia (17612), telaDeslizes (17650), telaEspacos (17800)
- Usa: nucleo, fala-comum, telas-conversa, motor-cenas, telas-inicio
- Usado por: telas-inicio, telas-painel, mapa-treinos, hub-cartoes-memoria, app

### treinos-passeio.js

- Origem no app.js: 18735 a 18778, 19118 a 19333, 19699 a 19841, 20025 a 20159
- Funções: 21
- Telas: telaPasseio (18735), telaSotaques (19699), telaDesafio (19800), telaMisturas (20025)
- Usa: nucleo, fala-comum, telas-conversa, motor-cenas
- Usado por: mapa-treinos, app

### telas-frases.js

- Origem no app.js: 12065 a 12200, 12364 a 12749
- Funções: 16
- Telas: telaFrases (12372), telaCategoria (12412)
- Usa: nucleo, telas-conversa, fala-comum, telas-licao, telas-inicio
- Usado por: treinos-montados, telas-conversa, hub-cartoes-memoria, app

### treinos-montados.js

- Origem no app.js: 2632 a 2709, 2789 a 2831, 2911 a 2978, 3218 a 3327, 3407 a 3553, 3789 a 3822 e outras
- Funções: 30
- Telas: telaPapo (2632), telaSimulado (2671), telaCompleta (2789), telaFoco (2916), telaSombra (3136), telaCaderno (3218), telaJunta (3418), telaMes (3789), telaSurpresa (3902), telaAbertas (10616)
- Usa: nucleo, fala-comum, telas-conversa, motor-cenas, telas-frases, mapa-treinos, treinos-fluencia
- Usado por: hub-treinos, mapa-treinos, app

### telas-sistema.js

- Origem no app.js: 10779 a 10881, 11429 a 11521
- Funções: 8
- Telas: telaPrivacidade (10816), telaNovidades (10859), telaDebug (11472)
- Usa: nucleo, telas-perfil
- Usado por: telas-perfil, app

### telas-dicionario.js

- Origem no app.js: 892 a 1183
- Funções: 9
- Telas: telaVocabulario (907), telaDicionario (1004)
- Usa: nucleo, telas-licao
- Usado por: telas-conta, telas-inicio, telas-resultado, telas-perfil, app

### telas-licao.js

- Origem no app.js: 1256 a 1370, 1390 a 1876, 1878 a 1889
- Funções: 25
- Telas: telaHistoria (1269), telaDica (1411), telaExercicio (1532)
- Usa: nucleo, telas-resultado
- Usado por: telas-inicio, telas-revisao, telas-dicionario, telas-resultado, telas-perfil, telas-frases, hub-cartoes-memoria

### telas-resultado.js

- Origem no app.js: 1891 a 2120, 2217 a 2283, 11392 a 11427
- Funções: 14
- Telas: telaResultado (1939), telaChefaoPerdido (2053)
- Usa: nucleo, telas-dicionario, telas-licao, telas-inicio
- Usado por: telas-inicio, telas-revisao, telas-licao, app

### telas-revisao.js

- Origem no app.js: 507 a 537, 571 a 600, 659 a 890, 1185 a 1198
- Funções: 14
- Telas: telaRelampago (766)
- Usa: telas-perfil, telas-licao, nucleo, telas-inicio, telas-resultado
- Usado por: telas-inicio, telas-perfil, hub-cartoes-memoria

### hub-cartoes-ritmo.js

- Origem no app.js: 14790 a 15369
- Funções: 32
- Telas: nenhuma
- Usa: nucleo, mapa-treinos
- Usado por: hub-treinos

### hub-cartoes-semana.js

- Origem no app.js: 14207 a 14789
- Funções: 30
- Telas: nenhuma
- Usa: nucleo, mapa-treinos, hub-treinos
- Usado por: hub-treinos

### hub-cartoes-memoria.js

- Origem no app.js: 15370 a 15755
- Funções: 18
- Telas: nenhuma
- Usa: nucleo, hub-treinos, mapa-treinos, telas-licao, telas-frases, treinos-tecnico, telas-ouvir, telas-revisao, treinos-escuta, treinos-fluencia
- Usado por: hub-treinos

### telas-painel.js

- Origem no app.js: 13065 a 13175, 16865 a 17053, 18443 a 18474, 18554 a 18577
- Funções: 8
- Telas: telaPainel (13112), telaResumo (16883)
- Usa: nucleo, fala-comum, telas-conversa, treinos-tecnico, treinos-fluencia, treinos-escuta, treinos-opiniao
- Usado por: telas-inicio, telas-conversa, fala-comum, telas-ouvir, mapa-treinos, app

### telas-conta.js

- Origem no app.js: 2122 a 2215, 2285 a 2296, 2360 a 2439, 11240 a 11380
- Funções: 11
- Telas: telaLogin (2122)
- Usa: nucleo, telas-perfil, telas-dicionario, telas-inicio, telas-conversa
- Usado por: nucleo, telas-inicio, telas-perfil, app

### telas-perfil.js

- Origem no app.js: 2441 a 2630, 10883 a 11238, 17055 a 17090
- Funções: 18
- Telas: telaPerfil (2441), telaPontosFracos (2569)
- Usa: nucleo, telas-conta, fala-comum, telas-inicio, telas-conversa, telas-sistema, telas-revisao, telas-licao, telas-dicionario
- Usado por: telas-conta, telas-inicio, telas-revisao, telas-sistema, telas-conversa, app

### hub-treinos.js

- Origem no app.js: 13568 a 13597, 13987 a 14029, 14038 a 14205, 15787 a 16155
- Funções: 22
- Telas: nenhuma
- Usa: treinos-fluencia, treinos-montados, nucleo, mapa-treinos, telas-conversa, hub-cartoes-semana, hub-cartoes-ritmo, hub-cartoes-memoria
- Usado por: telas-inicio, telas-conversa, hub-cartoes-semana, hub-cartoes-memoria

### mapa-treinos.js

- Origem no app.js: 13599 a 13985
- Funções: 2
- Telas: telasDoHub (13599)
- Usa: cenas-cotidiano, cenas-reuniao, treinos-escuta, treinos-opiniao, treinos-tecnico, treinos-fluencia, treinos-montados, cenas-carreira, treinos-passeio, telas-painel, cenas-equipe, cenas-vida, cenas-combinados, cenas-entrega, cenas-operacao, cenas-processos, cenas-limites, cenas-integridade, cenas-filas, cenas-acesso, cenas-consenso, cenas-isolamento, cenas-registro, cenas-estruturas, cenas-shards, cenas-lsm, cenas-observabilidade, nucleo
- Usado por: treinos-montados, hub-treinos, hub-cartoes-semana, hub-cartoes-ritmo, hub-cartoes-memoria

### telas-conversa.js

- Origem no app.js: 11530 a 11560, 11609 a 11682, 11712 a 11800, 11839 a 12063, 12241 a 12343, 12350 a 12362
- Funções: 11
- Telas: telaConversa (11712), telaParceiro (12241)
- Usa: telas-ouvir, nucleo, telas-perfil, fala-comum, telas-inicio, hub-treinos, telas-frases, telas-painel
- Usado por: 17 módulos

### telas-inicio.js

- Origem no app.js: 253 a 478, 483 a 505, 539 a 569, 602 a 657, 1200 a 1254, 1372 a 1388 e outras
- Funções: 22
- Telas: telaInicial (266)
- Usa: nucleo, fala-comum, telas-resultado, telas-conversa, treinos-tecnico, hub-treinos, telas-revisao, telas-dicionario, telas-perfil, telas-conta, treinos-opiniao, telas-painel, telas-licao, treinos-fluencia
- Usado por: nucleo, telas-conta, telas-revisao, telas-resultado, telas-perfil, telas-conversa, telas-frases, treinos-tecnico, app
