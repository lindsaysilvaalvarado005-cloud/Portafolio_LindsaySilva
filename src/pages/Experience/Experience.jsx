import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Link } from 'react-router-dom'
import { PixelIcon, WindowDots } from '../../components/Icons/Icons'
import PageTransition from '../../components/PageTransition/PageTransition'
import './Experience.css'

const ENTRIES = [
  {
    id: 'servicio-comunitario',
    file: 'servicio_comunitario.log',
    icon: 'globe',
    title: 'Servicio Comunitario',
    period: 'Lorem ipsum',
    org: 'Lorem ipsum dolor sit amet',
    items: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    ],
  },
  {
    id: 'formacion-academica',
    file: 'formacion_academica.txt',
    icon: 'braces',
    title: 'Formación Académica',
    period: 'Lorem ipsum',
    org: 'Lorem ipsum dolor sit amet',
    items: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    ],
  },
]

const WINDOW_VARIANTS = {
  hidden: { opacity: 0, y: 20 },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.25, delay: index * 0.05, ease: 'easeOut' },
  }),
}

function Experience() {
  const timelineRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 30%'],
  })
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <PageTransition className="experience-page">
      <section className="section experience">
        <div className="shell">
          <header className="section-head">
            <h2 className="section-title">
              <PixelIcon name="terminal" size={22} />
              Experiencia
            </h2>
            <span className="experience__prompt">lin@dev:~/experiencia# cat *.log</span>
          </header>

          <div className="timeline" ref={timelineRef}>
            <div className="timeline__rail" aria-hidden="true">
              <motion.span className="timeline__line" style={{ scaleY: lineScale }} />
            </div>

            <div className="timeline__entries">
              {ENTRIES.map((entry, index) => (
                <motion.article
                  key={entry.id}
                  className="window timeline__window"
                  custom={index}
                  variants={WINDOW_VARIANTS}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.25 }}
                >
                  <div className="window__bar window__bar--lavender">
                    <PixelIcon name={entry.icon} size={12} />
                    <span className="window__bar-title">{entry.file}</span>
                    <WindowDots />
                  </div>
                  <div className="window__body timeline__body">
                    <div className="timeline__meta">
                      <span className="timeline__period">{entry.period}</span>
                      <span className="timeline__org">{entry.org}</span>
                    </div>
                    <h3 className="timeline__title">{entry.title}</h3>
                    <ul className="timeline__list">
                      {entry.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>

          <div className="experience__foot">
            <Link to="/" className="btn">
              ← Volver al Inicio
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  )
}

export default Experience
