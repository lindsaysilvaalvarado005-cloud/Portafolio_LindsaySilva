import { PixelIcon } from '../Icons/Icons'
import './Footer.css'

const SOCIALS = [
  { label: 'GitHub', icon: 'git' },
  { label: 'LinkedIn', text: 'in' },
  { label: 'Correo', icon: 'mail' },
]

function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer__inner">
        <div className="footer__brand">
          <span className="footer__mark" aria-hidden="true">
            <PixelIcon name="terminal" size={14} />
          </span>
          <span className="footer__logo">
            Lin<span className="footer__dot">.</span>
          </span>
        </div>

        <div className="footer__socials">
          {SOCIALS.map((item) => (
            <button
              key={item.label}
              type="button"
              className="footer__btn"
              aria-label={item.label}
            >
              {item.icon ? (
                <PixelIcon name={item.icon} size={18} />
              ) : (
                <span className="footer__in" aria-hidden="true">
                  {item.text}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
    </footer>
  )
}

export default Footer
