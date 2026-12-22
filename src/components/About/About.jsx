import { PixelIcon, WindowDots } from '../Icons/Icons'
import './About.css'

function About() {
  return (
    <section id="sobre-mi" className="section about">
      <div className="shell">
        <header className="section-head">
          <h2 className="section-title">Sobre mí</h2>
        </header>

        <article className="window about__bio">
          <div className="window__bar window__bar--lavender">
            <PixelIcon name="terminal" size={12} />
            <span className="window__bar-title">perfil.txt</span>
            <WindowDots />
          </div>
          <div className="window__body about__bio-body">
            <p className="about__paragraph">
              Soy una desarrolladora junior curiosa iniciando mi camino en el desarrollo de
              software. Me encanta resolver problemas de lógica, escribir código limpio y
              convertir ideas pequeñas en experiencias web funcionales.
            </p>
            <p className="about__paragraph">
              Actualmente fortalezco mis fundamentos en programación orientada a objetos con
              Java y C++, creación de scripts en Python y maquetación con HTML y CSS.
            </p>

            <div className="about__meta">
              <div className="about__meta-box">
                <span className="about__meta-label">CLASE</span>
                <span className="about__meta-value">Desarrolladora Jr</span>
              </div>
              <div className="about__meta-box">
                <span className="about__meta-label">ENFOQUE</span>
                <span className="about__meta-value">Web &amp; Backend</span>
              </div>
              <div className="about__meta-box">
                <span className="about__meta-label">ESTADO</span>
                <span className="about__meta-value">Disponible</span>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}

export default About
