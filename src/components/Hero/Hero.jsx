import heroDev from '../../assets/hero-dev.png'
import { PixelIcon } from '../Icons/Icons'
import './Hero.css'

function Hero() {
  const goToContact = () => {
    const target = document.getElementById('contacto')
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="inicio" className="hero">
      <div className="shell hero__main">
        <div className="hero__copy">
          <span className="hero__badge" aria-hidden="true">
            <PixelIcon name="play" size={18} />
          </span>
          <h1 className="hero__title">Desarrolladora de Software Junior</h1>
          <button type="button" className="btn hero__cta" onClick={goToContact}>
            Contáctame
            <span aria-hidden="true">▶</span>
          </button>
        </div>

        <div className="hero__visual">
          <figure className="hero__figure">
            <img
              src={heroDev}
              alt="Ilustración pixel art de una desarrolladora frente a su computadora"
              width="740"
              height="422"
              loading="eager"
            />
          </figure>
        </div>
      </div>
    </section>
  )
}

export default Hero
