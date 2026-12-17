import { WHATSAPP_LINK } from '../data/contato';
import { LinkExterno } from './LinkExterno';

export function Cabecalho() {
  return (
    <header>
      <div className="wrap">
        <div className="header-inner">
          <a className="logo" href="/">Rua das <em>Vitrines</em></a>
          <LinkExterno className="btn-hire" href={WHATSAPP_LINK}>Contratar →</LinkExterno>
        </div>
      </div>
    </header>
  );
}
