import '../css/projetogithub.css';

export interface IGithub {
  titulo: string;
  subtitulo: string;
  link: string;
  linguagem: string;
}

export const ProjetoGithub = ({ titulo, subtitulo, link, linguagem }: IGithub) => {

  return (
    <a onClickCapture={(e) => { }} href={link}>
      <div className='projeto-github-fundo' key={link}>
        <p className='projeto-github-titulo'>
          <i>{linguagem}</i> / {titulo}
        </p>
        <p className='projeto-github-subtitulo'>{subtitulo ?? "Clique aqui para ver mais"}</p>
      </div>
    </a>
  )
}