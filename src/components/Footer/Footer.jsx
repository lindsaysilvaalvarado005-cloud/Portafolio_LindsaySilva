import { useEffect, useRef, useState } from 'react'
import { copyText } from '../../utils'
import { PixelIcon } from '../Icons/Icons'
import './Footer.css'

const EMAIL = 'lindsaysilvaalvarado.005@gmail.com'

function Footer() {
  const [note, setNote] = useState('')
  const noteTimer = useRef(null)

  useEffect(() => {
    return () => clearTimeout(noteTimer.current)
  }, [])

  const flash = (message) => {
    setNote(message)
    clearTimeout(noteTimer.current)
    noteTimer.current = setTimeout(() => setNote(''), 2400)
  }

  const handleMail = async () => {
    const ok = await copyText(EMAIL)
    flash(ok ? 'Correo copiado' : 'Correo')
  }

  const goHome = () => {
    const target = document.getElementById('inicio')
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <footer className="footer">
      <div className="shell footer__inner">
        <button type="button" className="brand footer__brand" onClick={goHome} aria-label="Lin.">
          <span className="brand__mark" aria-hidden="true">
            <PixelIcon name="terminal" size={16} />
          </span>
          <span className="brand__text">
            Lin<span className="brand__dot">.</span>
          </span>
        </button>

        {note ? (
          <span className="footer__note" role="status" aria-live="polite">
            {note}
          </span>
        ) : null}

        <div className="footer__socials">
          <button
            type="button"
            className="icon-btn"
            onClick={() => flash('GitHub · Próximamente')}
            aria-label="GitHub"
          >
            <PixelIcon name="git" size={18} />
            <span className="tooltip" role="tooltip">
              GitHub
            </span>
          </button>
          <button
            type="button"
            className="icon-btn icon-btn--text"
            onClick={() => flash('LinkedIn · Próximamente')}
            aria-label="LinkedIn"
          >
            in
            <span className="tooltip" role="tooltip">
              LinkedIn
            </span>
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={handleMail}
            aria-label="Copiar correo electrónico"
          >
            <PixelIcon name="mail" size={18} />
            <span className="tooltip" role="tooltip">
              Correo
            </span>
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
