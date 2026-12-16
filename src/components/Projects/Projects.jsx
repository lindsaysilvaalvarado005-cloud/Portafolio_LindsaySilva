import { useEffect, useState } from 'react'
import { PixelIcon, WindowDots } from '../Icons/Icons'
import './Projects.css'

const PROJECTS = [
  {
    id: 'p1',
    file: 'proyecto_01.exe',
    name: 'Portafolio Retro',
    desc: 'Portafolio personal de una sola página con estética 16-bit, diseño responsive y cambio de idioma ES / EN.',
    tags: ['HTML', 'CSS'],
    buttons: [
      { kind: 'code', label: 'Ver Código ▶' },
      { kind: 'demo', label: 'Demo' },
    ],
  },
  {
    id: 'p2',
    file: 'proyecto_02.exe',
    name: 'Gestor de Tareas POO',
    desc: 'Aplicación de consola para organizar tareas usando clases, herencia y colecciones en Java.',
    tags: ['Java', 'POO'],
    buttons: [
      { kind: 'code', label: 'Ver Código ▶' },
      { kind: 'details', label: 'Detalles' },
    ],
  },
  {
    id: 'p3',
    file: 'proyecto_03.exe',
    name: 'Bot de Terminal Linux',
    desc: 'Script en Python y C++ que automatiza tareas del sistema mediante comandos personalizados.',
    tags: ['Python', 'C++'],
    buttons: [
      { kind: 'code', label: 'Ver Código ▶' },
      { kind: 'details', label: 'Detalles' },
    ],
  },
]

const MODAL_KINDS = {
  code: 'CÓDIGO',
  demo: 'DEMO',
  details: 'DETALLES',
}

const MODAL_NOTES = {
  code: 'Repositorio local · sin enlaces externos.',
  demo: 'Demo interactiva disponible próximamente en este portafolio.',
  details: 'Proyecto académico y personal documentado en su README.',
}

function ProjectArt({ id }) {
  if (id === 'p1') {
    return (
      <div className="art-wire" aria-hidden="true">
        <div className="art-wire__window">
          <div className="art-wire__top">
            <span className="art-wire__dot" />
            <span className="art-wire__dot" />
            <span className="art-wire__dot" />
          </div>
          <div className="art-wire__body">
            <div className="art-wire__side">
              <span />
              <span />
              <span />
              <span />
            </div>
            <div className="art-wire__main">
              <div className="art-wire__hero">
                <span className="art-wire__hero-title" />
                <span className="art-wire__hero-line" />
                <span className="art-wire__hero-btn" />
              </div>
              <div className="art-wire__cards">
                <span />
                <span />
                <span />
              </div>
              <div className="art-wire__lines">
                <span />
                <span />
                <span />
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (id === 'p2') {
    return (
      <div className="art-code" aria-hidden="true">
        <div className="art-code__bar">
          <span />
          <span />
          <span />
        </div>
        <div className="art-code__lines">
          <p>
            <span className="art-code__ln">01</span>
            <span className="art-code__kw">class</span> Lin {'{'}
          </p>
          <p>
            <span className="art-code__ln">02</span>
            {'  '}
            <span className="art-code__kw">void</span> build() {'{'}
          </p>
          <p>
            <span className="art-code__ln">03</span>
            {'    '}print(<span className="art-code__str">&quot;hello&quot;</span>);
          </p>
          <p>
            <span className="art-code__ln">04</span>
            {'  }'}
          </p>
          <p>
            <span className="art-code__ln">05</span>
            {'}'}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="art-term" aria-hidden="true">
      <div className="art-term__bar">
        <span>lin@dev</span>
        <span>bash</span>
      </div>
      <div className="art-term__body">
        <p>
          <span className="art-term__prompt">$</span> ./run.sh
        </p>
        <p className="art-term__ok">[ OK ] 0x1A</p>
        <p className="art-term__ok">[ OK ] 0x2F</p>
        <PixelIcon name="penguin" size={34} className="art-term__penguin" />
      </div>
    </div>
  )
}

function Projects() {
  const [modal, setModal] = useState(null)

  useEffect(() => {
    if (!modal) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setModal(null)
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKey)
    }
  }, [modal])

  return (
    <section id="proyectos" className="section projects">
      <div className="shell">
        <header className="section-head">
          <h2 className="section-title">
            <PixelIcon name="folder" size={22} />
            Proyectos
          </h2>
          <div className="section-head__right">
            <span className="shell-prompt">lin@dev:~/proyectos# ls</span>
            <span className="count-badge">3/3 COMPLETADOS</span>
          </div>
        </header>

        <div className="projects__grid">
          {PROJECTS.map((item) => (
            <article key={item.id} className="window project-card">
              <div className="window__bar window__bar--lavender">
                <span className="window__bar-title">{item.file}</span>
                <WindowDots />
              </div>
              <div className="project-card__art">
                <ProjectArt id={item.id} />
              </div>
              <div className="project-card__body">
                <h3 className="project-card__name">{item.name}</h3>
                <div className="tag-row">
                  {item.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="project-card__actions">
                  {item.buttons.map((button) => (
                    <button
                      key={button.kind}
                      type="button"
                      className={`card-btn ${
                        button.kind === 'code' ? 'card-btn--outline' : 'card-btn--solid'
                      }`}
                      onClick={() => setModal({ item, kind: button.kind })}
                    >
                      {button.label}
                    </button>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {modal ? (
        <div
          className="modal"
          onClick={(event) => {
            if (event.target === event.currentTarget) setModal(null)
          }}
        >
          <div
            className="window modal__window"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <div className="window__bar window__bar--lavender">
              <span className="window__bar-title">{modal.item.file}</span>
              <WindowDots />
              <button
                type="button"
                className="window__close"
                onClick={() => setModal(null)}
                aria-label="Cerrar"
                autoFocus
              >
                <PixelIcon name="close" size={12} />
              </button>
            </div>
            <div className="window__body modal__body">
              <span className="modal__tag">{MODAL_KINDS[modal.kind]}</span>
              <h3 id="project-modal-title" className="modal__title">
                {modal.item.name}
              </h3>
              <p className="modal__desc">{modal.item.desc}</p>
              <div className="modal__meta">
                <div className="modal__meta-block">
                  <span className="modal__meta-label">STACK</span>
                  <div className="tag-row">
                    {modal.item.tags.map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="modal__meta-block">
                  <span className="modal__meta-label">ESTADO</span>
                  <span className="modal__status">COMPLETADO</span>
                </div>
              </div>
              <p className="modal__note">
                <span aria-hidden="true">&gt;</span> {MODAL_NOTES[modal.kind]}
              </p>
              <div className="modal__footer">
                <button type="button" className="btn btn--solid" onClick={() => setModal(null)}>
                  Cerrar
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  )
}

export default Projects
