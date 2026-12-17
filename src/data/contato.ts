export const SITE_URL = 'https://vitrine-landing-pages-six.vercel.app';

export const WHATSAPP_NUMERO = '5511997978901';

export const WHATSAPP_MENSAGEM =
  'Olá, Leonardo! Vi seu portfólio no Rua das Vitrines. Gostaria de ver uma prévia sem compromisso para o meu negócio';

/** Link do WhatsApp com a mensagem já preenchida (codificada para URL). */
export function linkWhatsApp(numero = WHATSAPP_NUMERO, mensagem = WHATSAPP_MENSAGEM): string {
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
}

export const WHATSAPP_LINK = linkWhatsApp();
