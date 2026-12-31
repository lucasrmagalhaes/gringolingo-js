// Liga cada treino do hub à tela que ele abre. As partes que o hub não usa chegam quando são pedidas.

import { marcarTreinoAberto } from './game.js';
import { precisaDoCatalogo, temParte, carregarParte } from './partes.js';
import { carregarTreinos, abrirDepois } from './nucleo.js';
import { telaClaros, telaRemoto, telaContos, telaEnfases, telaNumeros, remotoSessao, pintarRemoto, contoSessao, pintarConto, numeroSessao, pintarNumero, claroSessao, pintarClaro, enfaseSessao, pintarEnfase } from './treinos-escuta.js';
import { telaOpinioes, telaDescricoes, telaRapidos, opiniaoSessao, pintarOpiniao, descreverSessao, pintarDescrever, rapidoSessao, pintarRapido } from './treinos-opiniao.js';
import { telaTecnicos, telaIdiomas, telaDeslizes, telaPerguntaDia, telaEspacos, tecnicoSessao, pintarTecnico, idiomaSessao, pintarIdioma, diaSessao, pintarPerguntaDia, deslizeSessao, pintarDeslize, espacoSessao, pintarEspaco } from './treinos-tecnico.js';
import { telaFrasais, telaLivres, telaPerguntas, telaReducoes, telaNivel, nivelSessao, pintarNivel, perguntaSessao, pintarPergunta, reducaoSessao, pintarReducao, frasalSessao, pintarFrasal, livreSessao, pintarLivre } from './treinos-fluencia.js';
import { telaResumo, telaPainel } from './telas-painel.js';
import { telaConversa, dialogo, pintarRamo, pintarDialogo, telaParceiro } from './telas-conversa.js';
import { sombraSessao, pintarSombra, telaFrases, categoriaAtual, telaCategoria, pratica, pintarPratica, falaSessao, pintarFala } from './telas-frases.js';
import { telaInicial } from './telas-inicio.js';
import { pronunciaSessao, pintarPronuncia, telaPronuncia, ouvidoSessao, pintarOuvido, telaOuvido } from './telas-ouvir.js';

function telasDoHub() {
  return {
    claro: telaClaros,
    opiniao: telaOpinioes,
    tecnico: telaTecnicos,
    idioma: telaIdiomas,
    frasal: telaFrasais,
    remoto: telaRemoto,
    conto: telaContos,
    livre: telaLivres,
    cena: telaDescricoes,
    pergunta: telaPerguntas,
    enfase: telaEnfases,
    reducao: telaReducoes,
    numero: telaNumeros,
    deslize: telaDeslizes,
    dia: telaPerguntaDia,
    nivel: telaNivel,
    resumo: telaResumo,
    rapido: telaRapidos,
    espaco: telaEspacos,
    semana: telaPainel
  };
}

function rotasDaFala() {
  return {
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
    claro: () => (claroSessao && !claroSessao.concluido ? pintarClaro() : telaClaros()),
    enfase: () => (enfaseSessao && !enfaseSessao.concluido ? pintarEnfase() : telaEnfases()),
    espaco: () => (espacoSessao && !espacoSessao.concluido ? pintarEspaco() : telaEspacos()),
    semana: telaPainel,
    nivel: () => (nivelSessao && !nivelSessao.concluido ? pintarNivel() : telaNivel()),
    pergunta: () => (perguntaSessao && !perguntaSessao.concluido ? pintarPergunta() : telaPerguntas()),
    reducao: () => (reducaoSessao && !reducaoSessao.concluido ? pintarReducao() : telaReducoes()),
    verbo: () => (frasalSessao && !frasalSessao.concluido ? pintarFrasal() : telaFrasais()),
    livre: () => (livreSessao && !livreSessao.concluido ? pintarLivre() : telaLivres()),
    resumo: telaResumo
  };
}

async function buscarParte(id) {
  const [parte] = await Promise.all([carregarParte(id), precisaDoCatalogo(id) ? carregarTreinos() : null]);
  return parte;
}

export function abrirTreino(id) {
  marcarTreinoAberto(id);
  return abrirDepois(async () => (temParte(id) ? (await buscarParte(id)).telas[id] : telasDoHub()[id]));
}

// Para o botão voltar do navegador: retoma a tela aberta ou mostra a lista do treino.
export async function rotaDoTreino(nome) {
  return rotasDaFala()[nome] ?? (temParte(nome) ? (await buscarParte(nome)).rotas[nome] : null);
}
