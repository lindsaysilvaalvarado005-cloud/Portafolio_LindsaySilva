import heroDev from '../../assets/hero-dev.png'
import { PixelIcon } from '../Icons/Icons'
import './Hero.css'

const STACK = [
  { name: 'Java', icon: 'cup' },
  { name: 'C++', icon: 'braces' },
  { name: 'Python', icon: 'snake' },
  { name: 'HTML / CSS', icon: 'globe' },
]

function Hero() {
  const goToSkills = () => {
    const target = document.getElementById('sobre-mi')
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="inicio" className="hero">
      <div className="hero__grid" aria-hidden="true" />
      <span className="sparkle sparkle--1" aria-hidden="true" />
      <span className="sparkle sparkle--2" aria-hidden="true" />
      <span className="sparkle sparkle--3" aria-hidden="true" />
      <span className="pixel-cloud pixel-cloud--1" aria-hidden="true" />
      <span className="pixel-cloud pixel-cloud--2" aria-hidden="true" />

      <div className="shell hero__main">
        <div className="hero__copy">
          <span className="hero__badge" aria-hidden="true">
            <PixelIcon name="play" size={18} />
          </span>
          <h1 className="hero__title">Desarrolladora de Software Junior</h1>
          <button type="button" className="btn hero__cta" onClick={goToSkills}>
            Ver Habilidades
            <span aria-hidden="true">▶</span>
          </button>
        </div>

        <div className="hero__visual">
          <div className="terminal-window hero__terminal">
            <div className="terminal-window__bar">
              <span>bash - lin@dev</span>
              <span className="terminal-window__dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </div>
            <div className="terminal-window__body">
              <span className="terminal-window__line">$ sudo apt update</span>
              <span className="terminal-window__cursor" aria-hidden="true">
                ▮
              </span>
            </div>
          </div>

          <figure className="hero__figure">
            <img
              src={heroDev}
              alt="Ilustración pixel art de una desarrolladora frente a su computadora"
              width="740"
              height="422"
              loading="eager"
            />
          </figure>

          <span className="hero__linux" title="Usuario de Linux">
            <PixelIcon name="penguin" size={30} />
            <span className="visually-hidden">Usuario de Linux</span>
          </span>
        </div>
      </div>

      <div className="shell inventory">
        <header className="inventory__header">
          <h2 className="inventory__title">
            <span className="inventory__prompt" aria-hidden="true">
              &gt;_
            </span>{' '}
            [ INVENTARIO // STACK ]
          </h2>
          <p className="inventory__sub">TECNOLOGÍAS ACTUALES Y NIVEL</p>
        </header>
        <ul className="inventory__grid">
          {STACK.map((item) => (
            <li key={item.name} className="inventory-card">
              <span className="inventory-card__icon" aria-hidden="true">
                <PixelIcon name={item.icon} size={22} />
              </span>
              <span>{item.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Hero
