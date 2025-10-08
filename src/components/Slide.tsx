import '../css/projetos.css';
import { Titulo } from './Titulo';

export const Slide = () => {
  return (
    <>
      <Titulo titulo='Projetos pessoais' />
      <div className='scroll-container'>
        <div className='scroll-page' id='scroll-page-1'>Página 1</div>
        <div className='scroll-page' id='scroll-page-2'>Página 2</div>
        <div className='scroll-page' id='scroll-page-3'>Página 3</div>
      </div>
    </>
  )
}