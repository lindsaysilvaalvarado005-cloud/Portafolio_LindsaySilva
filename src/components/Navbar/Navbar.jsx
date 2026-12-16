import { useEffect, useRef, useState } from 'react'
import { PixelIcon } from '../Icons/Icons'
import './Navbar.css'

const NAV_LINKS = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'contacto', label: 'Contacto' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'proyectos', label: 'Proyectos' },
]

const MENU_ARIA = 'Abrir menú de navegación'
const CLOSE_MENU_ARIA = 'Cerrar menú de navegación'
const SERVICES_TOAST = 'SERVICIOS ▸ Desarrollo web, scripts y bases de datos. ¡Escríbeme!'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [toastOpen, setToastOpen] = useState(false)
  const toastTimer = useRef(null)

  useEffect(() => {
    return () => clearTimeout(toastTimer.current)
  }, [])

  useEffect(() => {
    if (!menuOpen) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const goTo = (id) => {
    setMenuOpen(false)
    if (id === 'servicios') {
      setToastOpen(true)
      clearTimeout(toastTimer.current)
      toastTimer.current = setTimeout(() => setToastOpen(false), 3200)
      return
    }
    const target = document.getElementById(id)
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <header className="navbar">
      <div className="shell navbar__inner">
        <button type="button" className="brand" onClick={() => goTo('inicio')} aria-label="Lin.">
          <span className="brand__mark" aria-hidden="true">
            <PixelIcon name="terminal" size={16} />
          </span>
          <span className="brand__text">
            Lin<span className="brand__dot">.</span>
          </span>
        </button>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={menuOpen}
          aria-controls="main-menu"
          aria-label={menuOpen ? CLOSE_MENU_ARIA : MENU_ARIA}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <PixelIcon name={menuOpen ? 'close' : 'menu'} size={20} />
        </button>

        <nav
          id="main-menu"
          className={`navbar__menu${menuOpen ? ' is-open' : ''}`}
          aria-label="Principal"
        >
          <ul className="navbar__links">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <button type="button" className="nav-link" onClick={() => goTo(link.id)}>
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {toastOpen ? (
        <div className="toast" role="status" aria-live="polite">
          <span className="toast__title">
            <span className="toast__dot" aria-hidden="true" />
            {NAV_LINKS.find((link) => link.id === 'servicios')?.label}
          </span>
          <p className="toast__message">{SERVICES_TOAST}</p>
        </div>
      ) : null}
    </header>
  )
}

export default Navbar
