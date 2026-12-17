import { Cabecalho } from './components/Cabecalho';
import { Rodape } from './components/Rodape';
import { Vitrine } from './components/Vitrine';
import { ChamadaFinal, Hero, NaoEncontrado, Sobre } from './components/Secoes';
import { projects } from './data/projects';

export type Pagina = 'inicio' | '404';

interface AppProps {
  pagina?: Pagina;
}

export function App({ pagina = 'inicio' }: AppProps) {
  return (
    <>
      <Cabecalho />
      <main>
        {pagina === '404' ? (
          <NaoEncontrado />
        ) : (
          <>
            <Hero totalProjetos={projects.length} />
            <Vitrine projects={projects} />
            <Sobre totalProjetos={projects.length} />
            <ChamadaFinal />
          </>
        )}
      </main>
      <Rodape />
    </>
  );
}
