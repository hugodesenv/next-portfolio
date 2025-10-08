import '../css/titulo.css';

interface IProps {
  titulo: string;
}

export const Titulo = (props: IProps) => {
  return <div className='titulo'>{props.titulo}</div>
}