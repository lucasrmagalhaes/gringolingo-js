// Trilha de 30 dias. O dia vem da data, sem sorteio.
// O treino do dia continua sendo o recomendado.
// Aqui também fica a regra do passo atual no caminho do hub.

export const DIAS_TRILHA = 30;

function instante(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || ''));
  if (!m) return null;
  const ano = Number(m[1]);
  const mes = Number(m[2]);
  const dia = Number(m[3]);
  const utc = Date.UTC(ano, mes - 1, dia);
  const checa = new Date(utc);
  if (checa.getUTCFullYear() !== ano || checa.getUTCMonth() !== mes - 1 || checa.getUTCDate() !== dia) return null;
  return utc;
}

export function diaDaTrilha(inicio, hoje) {
  const fim = instante(hoje);
  const comeco = instante(inicio);
  if (fim == null) return { dia: 1, total: DIAS_TRILHA, inicio: '', concluida: false };
  if (comeco == null) return { dia: 1, total: DIAS_TRILHA, inicio: String(hoje), concluida: false };
  const diff = Math.round((fim - comeco) / 86400000);
  if (diff < 0) return { dia: 1, total: DIAS_TRILHA, inicio: String(inicio), concluida: false };
  const bruto = diff + 1;
  return {
    dia: Math.min(DIAS_TRILHA, bruto),
    total: DIAS_TRILHA,
    inicio: String(inicio),
    concluida: bruto > DIAS_TRILHA
  };
}

export function textoDoDia(info) {
  const dia = Number(info?.dia) || 1;
  const total = Number(info?.total) || DIAS_TRILHA;
  if (info?.concluida) return `Dia ${dia} de ${total}. Trilha completa.`;
  return `Dia ${dia} de ${total}.`;
}

// Resumo e semana só mostram números. Não há o que concluir, então não seguram o passo.
const SO_CONSULTA = new Set(['resumo', 'semana']);

export function contaNaTrilha(treino) {
  return !!treino && !SO_CONSULTA.has(treino.id);
}

// O teste de nível não tem contador: ele está feito quando existe um nível.
export function treinoFeito(treino, stats, nivel) {
  if (treino?.id === 'nivel') return !!nivel;
  return (Number(stats?.[treino?.stat]) || 0) > 0;
}

// Primeiro a unidade, depois o passo. Unidade com treino por fazer sempre tem um passo atual.
export function passoDaTrilha(unidades, { escolhida, aberto, recomendado, stats, nivel } = {}) {
  const lista = Array.isArray(unidades) ? unidades : [];
  const porFazer = u => (u?.ts || []).filter(t => contaNaTrilha(t) && !treinoFeito(t, stats, nivel));
  const comPasso = id => lista.find(u => porFazer(u).some(t => t.id === id));
  const doAberto = lista.find(u => u.ts.some(t => t.id === aberto && contaNaTrilha(t)));
  const unidade = escolhida
    || (porFazer(doAberto).length ? doAberto : null)
    || comPasso(recomendado)
    || lista.find(u => porFazer(u).length)
    || doAberto || lista[0] || null;
  const faltam = porFazer(unidade);
  const atual = faltam.find(t => t.id === aberto) || faltam.find(t => t.id === recomendado) || faltam[0] || null;
  return { unidade, atual };
}
