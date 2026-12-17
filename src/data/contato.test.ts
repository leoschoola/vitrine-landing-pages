import { describe, expect, it } from 'vitest';
import { WHATSAPP_LINK, WHATSAPP_MENSAGEM, linkWhatsApp } from './contato';

describe('linkWhatsApp', () => {
  it('monta o link wa.me com a mensagem codificada', () => {
    expect(linkWhatsApp('5511999990000', 'Olá, tudo bem?')).toBe(
      'https://wa.me/5511999990000?text=Ol%C3%A1%2C%20tudo%20bem%3F',
    );
  });

  it('a mensagem padrão volta intacta ao decodificar (acentos, vírgulas e exclamação)', () => {
    const url = new URL(WHATSAPP_LINK);
    expect(url.origin).toBe('https://wa.me');
    expect(url.pathname).toBe('/5511997978901');
    expect(url.searchParams.get('text')).toBe(WHATSAPP_MENSAGEM);
  });

  it('caracteres especiais não quebram a URL', () => {
    const url = new URL(linkWhatsApp('5511999990000', 'a&b=c #1 ?'));
    expect(url.searchParams.get('text')).toBe('a&b=c #1 ?');
  });
});
