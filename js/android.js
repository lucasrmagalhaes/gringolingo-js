// O app da Play Store é o mesmo site aberto pelo Chrome (TWA). A abertura chega
// com o referrer android-app://<pacote>, que some ao navegar ou voltar do login:
// por isso fica anotado na sessão. Não vai para o localStorage porque o Chrome e
// o app dividem o mesmo, e o site também passaria a se achar app.

const PACOTE = 'com.lucasrmagalhaes.gringolingo';
const HOST = 'gringolingo.vercel.app';
const CHAVE = 'gringolingo:app-android';

export function abertoNoAppAndroid(janela) {
  if (String(janela.document?.referrer ?? '').startsWith(`android-app://${PACOTE}`)) {
    try {
      janela.sessionStorage.setItem(CHAVE, '1');
    } catch {}
    return true;
  }
  try {
    if (janela.sessionStorage.getItem(CHAVE) === '1') return true;
  } catch {}
  // Reserva para quando o referrer não chega: em tela cheia, no Android e no
  // endereço que o app abre.
  return janela.location?.hostname === HOST
    && /Android/.test(janela.navigator?.userAgent ?? '')
    && janela.matchMedia?.('(display-mode: standalone)').matches === true;
}

export const noAppAndroid = abertoNoAppAndroid(window);
