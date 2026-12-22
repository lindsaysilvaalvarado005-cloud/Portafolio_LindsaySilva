import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { PixelIcon } from '../../components/Icons/Icons'
import PageTransition from '../../components/PageTransition/PageTransition'
import ilustracion1 from '../../images/ilustracion1.jpeg'
import ilustracion2 from '../../images/ilustracion2.jpeg'
import ilustracion3 from '../../images/ilustracion3.jpeg'
import { PROJECTS } from './projectsData'
import './Projects.css'

const pad = (value) => String(value).padStart(2, '0')

const PROJECT_IMAGES = {
  'proyecto-1': ilustracion1,
  'proyecto-2': ilustracion2,
  'proyecto-3': ilustracion3,
}

const SLIDES = PROJECTS.map((project) => ({
  ...project,
  image: PROJECT_IMAGES[project.id],
}))

const SLIDE_VARIANTS = {
  enter: (direction) => ({ x: direction > 0 ? 90 : -90, opacity: 0 }),
  center: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
  },
  exit: (direction) => ({
    x: direction > 0 ? -90 : 90,
    opacity: 0,
    transition: { duration: 0.2, ease: [0.4, 0, 1, 1] },
  }),
}

function Projects() {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const active = SLIDES[index]

  const goTo = (next) => {
    if (next === index) return
    setDirection(next > index ? 1 : -1)
    setIndex(next)
  }

  const step = (delta) => {
    setDirection(delta)
    setIndex((current) => (current + delta + SLIDES.length) % SLIDES.length)
  }

  return (
    <PageTransition className="projects-page">
      <section className="section projects">
        <div className="shell">
          <header className="section-head">
            <h2 className="section-title">
              <PixelIcon name="folder" size={22} />
              Proyectos
            </h2>
            <span className="projects__prompt">lin@dev:~/proyectos# ls</span>
          </header>

          <div
            className="carousel"
            role="region"
            aria-roledescription="carrusel"
            aria-label="Proyectos destacados"
          >
            <button
              type="button"
              className="carousel__arrow carousel__arrow--prev"
              onClick={() => step(-1)}
              aria-label="Proyecto anterior"
            >
              ◄
            </button>

            <div className="carousel__stage">
              <AnimatePresence mode="popLayout" custom={direction} initial={false}>
                <motion.article
                  key={active.id}
                  className="carousel__slide"
                  custom={direction}
                  variants={SLIDE_VARIANTS}
                  initial="enter"
                  animate="center"
                  exit="exit"
                >
                  <div className="carousel__info">
                    <div className="carousel__frame-wrap">
                      <AnimatePresence mode="popLayout">
                        <motion.div
                          key={active.id}
                          className="carousel__frame"
                          initial={{ opacity: 0, scale: 0.9, y: 8 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.95, y: -8 }}
                          transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
                          whileHover={{
                            x: -2,
                            y: -2,
                            borderColor: '#AE76A6',
                            boxShadow: '6px 6px 0px #AE76A6',
                          }}
                        >
                          <img
                            className="carousel__image"
                            src={active.image}
                            alt={`Ilustración del proyecto ${active.name}`}
                          />
                        </motion.div>
                      </AnimatePresence>
                    </div>
                    <span className="carousel__file">{active.file}</span>
                    <h3 className="carousel__title">{active.name}</h3>
                  </div>

                  <div className="carousel__body">
                    <p className="carousel__desc">{active.short}</p>
                    <div className="carousel__tags">
                      {active.tech.map((tech) => (
                        <span key={tech} className="carousel__tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <Link to={`/proyectos/${active.id}`} className="carousel__details">
                      Detalles ▶
                    </Link>
                  </div>
                </motion.article>
              </AnimatePresence>
            </div>

            <button
              type="button"
              className="carousel__arrow carousel__arrow--next"
              onClick={() => step(1)}
              aria-label="Proyecto siguiente"
            >
              ►
            </button>
          </div>

          <div className="carousel__indicators">
            <span className="carousel__count" aria-live="polite">
              {pad(index + 1)} / {pad(SLIDES.length)}
            </span>
            <div className="carousel__dots">
              {SLIDES.map((project, dotIndex) => (
                <button
                  key={project.id}
                  type="button"
                  className={`carousel__dot${dotIndex === index ? ' is-active' : ''}`}
                  onClick={() => goTo(dotIndex)}
                  aria-label={`Ir al proyecto ${pad(dotIndex + 1)}: ${project.name}`}
                  aria-current={dotIndex === index ? 'true' : undefined}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  )
}

export default Projects
