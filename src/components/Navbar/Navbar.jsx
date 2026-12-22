import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { PixelIcon } from '../Icons/Icons'
import './Navbar.css'

const NAV_LINKS = [
  { label: 'Inicio', to: '/' },
  { label: 'Sobre mí', to: '/#sobre-mi', hash: 'sobre-mi' },
  { label: 'Contacto', to: '/#contacto', hash: 'contacto' },
  { label: 'Experiencia', to: '/experiencia' },
  { label: 'Proyectos', to: '/proyectos' },
]

const MENU_ARIA = 'Abrir menú de navegación'
const CLOSE_MENU_ARIA = 'Cerrar menú de navegación'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    if (!menuOpen) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const isLinkActive = (link, isNavActive) => {
    if (link.hash) {
      return location.pathname === '/' && location.hash === `#${link.hash}`
    }
    if (link.to === '/') {
      return isNavActive && !location.hash
    }
    return isNavActive
  }

  return (
    <header className="navbar">
      <div className="shell navbar__inner">
        <NavLink to="/" className="brand" onClick={() => setMenuOpen(false)} aria-label="Lin.">
          <span className="brand__mark" aria-hidden="true">
            <PixelIcon name="terminal" size={16} />
          </span>
          <span className="brand__text">
            Lin<span className="brand__dot">.</span>
          </span>
        </NavLink>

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
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `nav-link${isLinkActive(link, isActive) ? ' active' : ''}`
                  }
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
