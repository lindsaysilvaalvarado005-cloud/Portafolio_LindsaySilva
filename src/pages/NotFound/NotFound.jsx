import { Link } from 'react-router-dom'
import { PixelIcon, WindowDots } from '../../components/Icons/Icons'
import PageTransition from '../../components/PageTransition/PageTransition'
import './NotFound.css'

function NotFound() {
  return (
    <PageTransition className="notfound-page">
      <section className="section notfound">
        <div className="shell notfound__shell">
          <div className="window notfound__window">
            <div className="window__bar window__bar--lavender">
              <PixelIcon name="close" size={12} />
              <span className="window__bar-title">ERROR_404.EXE</span>
              <WindowDots />
            </div>
            <div className="window__body notfound__body">
              <span className="notfound__code">404</span>
              <h1 className="notfound__title">Archivo no encontrado</h1>
              <p className="notfound__text">
                La ruta que buscas no existe o fue movida a otra carpeta.
              </p>
              <Link to="/" className="btn btn--solid">
                ← Volver al Inicio
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  )
}

export default NotFound
