export interface IGithub {
  titulo: string;
  subtitulo: string;
  link: string;
}

export const ProjetoGithub = ({ titulo, subtitulo, link }: IGithub) => {
  return (
    <div key={link}>
      <p>Titulo: ${titulo}</p>
      <p>Subtitulo: ${subtitulo}</p>
      <p>Link: ${link}</p>
    </div>
  )
}