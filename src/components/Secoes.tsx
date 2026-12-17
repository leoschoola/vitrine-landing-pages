import { WHATSAPP_LINK } from '../data/contato';
import { LinkExterno } from './LinkExterno';

export function Hero({ totalProjetos }: { totalProjetos: number }) {
  return (
    <section className="hero">
      <div className="wrap">
        <div className="hero-inner">
          <div className="hero-main">
            <h1>Landing pages para<br /><em>negócio de verdade.</em></h1>
            <LinkExterno className="btn-primary" href={WHATSAPP_LINK}>Chamar no WhatsApp →</LinkExterno>
          </div>
          <p className="hero-desc">
            {totalProjetos} páginas construídas do zero para negócios reais — comércio de bairro, autônomos e ferramentas
            que trazem contato. Nada de template.
          </p>
        </div>
      </div>
    </section>
  );
}

const NUMEROS = (totalProjetos: number) => [
  { valor: String(totalProjetos), legenda: 'projetos' },
  { valor: '6', legenda: 'segmentos' },
  { valor: '100%', legenda: 'do zero' },
  { valor: '<24h', legenda: 'resposta' },
];

export function Sobre({ totalProjetos }: { totalProjetos: number }) {
  return (
    <section className="about-section">
      <div className="wrap">
        <div className="about-inner">
          <div className="about-text">
            <span className="about-label">Quem faz</span>
            <h2>Leonardo Schoola</h2>
            <p>
              Dev front-end especializado em landing pages de alta conversão para negócios locais e autônomos. Cada projeto
              começa com a pergunta certa: o que esse negócio precisa provar pro cliente em 5 segundos?
            </p>
            <div className="about-links">
              <LinkExterno className="btn-outline" href={WHATSAPP_LINK}>WhatsApp →</LinkExterno>
            </div>
          </div>
          <div className="about-nums">
            {NUMEROS(totalProjetos).map(n => (
              <div className="about-num" key={n.legenda}>
                <b>{n.valor}</b>
                <span>{n.legenda}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ChamadaFinal() {
  return (
    <section className="cta-section">
      <div className="wrap">
        <p className="cta-eyebrow">Próxima vitrine: a sua</p>
        <h2>Quer ver como ficaria <em>o seu</em>?</h2>
        <p className="cta-sub">Manda o nome do negócio — eu mostro uma prévia real, sem compromisso.</p>
        <div className="cta-actions">
          <LinkExterno className="btn-primary" href={WHATSAPP_LINK}>Chamar no WhatsApp →</LinkExterno>
        </div>
        <p className="cta-fine">Respondo em menos de 24h · sem custo pra ver a prévia</p>
      </div>
    </section>
  );
}

export function NaoEncontrado() {
  return (
    <section className="nao-encontrado">
      <div className="wrap">
        <h1>Essa vitrine <em>não existe.</em></h1>
        <p>O endereço pode ter mudado ou sido digitado errado. Os projetos estão todos na página inicial.</p>
        <a className="btn-primary" href="/">Ver todos os projetos →</a>
      </div>
    </section>
  );
}
