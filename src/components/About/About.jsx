import { PixelIcon, WindowDots } from '../Icons/Icons'
import './About.css'

const HP_BLOCKS = 10
const XP_BLOCKS = 20

const META = [
  { label: 'CLASE', value: 'Desarrolladora Jr' },
  { label: 'ENFOQUE', value: 'Web & Backend' },
  { label: 'ESTADO', value: 'Disponible' },
]

const SKILLS = [
  { name: 'HTML y CSS', level: 'Nv. 2 - Fundamentos', pct: 75 },
  { name: 'Python', level: 'Nv. 2 - Lógica y Scripts', pct: 65 },
  { name: 'Java', level: 'Nv. 1 - Bases de POO', pct: 50 },
  { name: 'C++', level: 'Nv. 1 - Fundamentos', pct: 40 },
]

function About() {
  return (
    <section id="sobre-mi" className="section about">
      <div className="shell">
        <header className="section-head">
          <h2 className="section-title">Sobre mí</h2>
          <div className="hp-meter" aria-hidden="true">
            <PixelIcon name="penguin" size={20} className="hp-meter__mascot" />
            <div className="hp-meter__bar">
              {Array.from({ length: HP_BLOCKS }, (_, index) => (
                <span key={index} className="hp-meter__block" />
              ))}
            </div>
            <span className="hp-meter__badge">HP 100/100</span>
          </div>
        </header>

        <div className="about__grid">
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
              <ul className="about__meta">
                {META.map((item) => (
                  <li key={item.label} className="meta-box">
                    <span className="meta-box__label">{item.label}</span>
                    <span className="meta-box__value">{item.value}</span>
                  </li>
                ))}
              </ul>
              <span className="about__disk" title="Guardar perfil" aria-hidden="true">
                <PixelIcon name="disk" size={22} />
              </span>
            </div>
          </article>

          <article className="window about__skills">
            <div className="window__bar window__bar--powder">
              <span className="window__bar-title">Árbol de Habilidades y XP</span>
              <span className="window__badge">XP TOTAL: 640</span>
              <WindowDots />
            </div>
            <div className="window__body">
              <ul className="skill-list">
                {SKILLS.map((skill) => {
                  const filled = Math.round((skill.pct / 100) * XP_BLOCKS)
                  return (
                    <li key={skill.name} className="skill">
                      <div className="skill__head">
                        <span className="skill__name">{skill.name}</span>
                        <span className="skill__level">{skill.level}</span>
                      </div>
                      <div
                        className="xp-bar"
                        role="progressbar"
                        aria-label={`${skill.name}: ${skill.pct}%`}
                        aria-valuenow={skill.pct}
                        aria-valuemin="0"
                        aria-valuemax="100"
                      >
                        {Array.from({ length: XP_BLOCKS }, (_, index) => (
                          <span
                            key={index}
                            className={
                              index < filled
                                ? 'xp-bar__block xp-bar__block--filled'
                                : 'xp-bar__block'
                            }
                          />
                        ))}
                      </div>
                    </li>
                  )
                })}
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}

export default About
