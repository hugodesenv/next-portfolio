import { ReactNode } from 'react';
import '../css/projetos.css';
import { Titulo } from './Titulo';

interface IProps {
  data: {
    id: string;
    children: ReactNode;
  }[]
}

export const Slide = (props: IProps) => {
  return (
    <>
      <Titulo titulo='Projetos pessoais' />
      <div className='scroll-container'>
        {
          props.data.map(({ id, children }) => (
            <div className='scroll-page' key={id} id={id}>
              {children}
            </div>
          ))
        }
      </div>
    </>
  )
}