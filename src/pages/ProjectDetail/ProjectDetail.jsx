import { Link, useParams } from 'react-router-dom'
import { PixelIcon, WindowDots } from '../../components/Icons/Icons'
import PageTransition from '../../components/PageTransition/PageTransition'
import { getProject } from '../Projects/projectsData'
import './ProjectDetail.css'

function ProjectDetail() {
  const { id } = useParams()
  const project = getProject(id)

  if (!project) {
    return (
      <PageTransition className="project-detail-page">
        <section className="section project-detail">
          <div className="shell">
            <div className="window project-detail__window">
              <div className="window__bar window__bar--lavender">
                <span className="window__bar-title">proyecto_no_encontrado.exe</span>
                <WindowDots />
              </div>
              <div className="window__body project-detail__missing">
                <p className="project-detail__desc">
                  No se encontró ningún proyecto con el id <strong>{id}</strong>.
                </p>
                <Link to="/proyectos" className="btn">
                  ← Volver a Proyectos
                </Link>
              </div>
            </div>
          </div>
        </section>
      </PageTransition>
    )
  }

  return (
    <PageTransition className="project-detail-page">
      <section className="section project-detail">
        <div className="shell">
          <div className="window project-detail__window">
            <div className="window__bar window__bar--lavender">
              <PixelIcon name="disk" size={12} />
              <span className="window__bar-title">{project.file}</span>
              <WindowDots />
            </div>

            <div className="window__body project-detail__body">
              <div className="project-detail__head">
                <span className="project-detail__badge">{project.status}</span>
                <h1 className="project-detail__title">{project.name}</h1>
                <p className="project-detail__desc">{project.desc}</p>
              </div>

              <div className="project-detail__meta">
                <div className="project-detail__block">
                  <span className="project-detail__label">TECNOLOGÍAS</span>
                  <div className="project-detail__tags">
                    {project.tech.map((tech) => (
                      <span key={tech} className="project-detail__tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="project-detail__block">
                  <span className="project-detail__label">ROL</span>
                  <span className="project-detail__value">{project.role}</span>
                </div>
                <div className="project-detail__block">
                  <span className="project-detail__label">AÑO</span>
                  <span className="project-detail__value">{project.year}</span>
                </div>
              </div>

              <div className="project-detail__block">
                <span className="project-detail__label">DETALLES</span>
                <ul className="project-detail__list">
                  {project.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>

              <div className="project-detail__foot">
                <Link to="/proyectos" className="btn">
                  ← Volver a Proyectos
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  )
}

export default ProjectDetail
