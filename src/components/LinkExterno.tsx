import type { AnchorHTMLAttributes } from 'react';

/**
 * Link que abre em nova aba com segurança: `noopener` impede a página aberta de
 * controlar esta (window.opener) e `noreferrer` não envia o endereço de origem.
 */
export function LinkExterno({ children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a {...props} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}
