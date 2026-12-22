import { useState } from 'react'
import { PixelIcon, WindowDots } from '../Icons/Icons'
import './Contact.css'

const EMPTY_FORM = { name: '', email: '', message: '' }
const EMAIL = 'lindsaysilvaalvarado.005@gmail.com'
const WHATSAPP = '+593 096 203 3092'

function Contact() {
  const [form, setForm] = useState(EMPTY_FORM)
  const [sent, setSent] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setSent(false)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setForm(EMPTY_FORM)
    setSent(true)
  }

  return (
    <section id="contacto" className="section contact">
      <div className="shell">
        <div className="contact__banner window">
          <div className="window__bar window__bar--lavender">
            <span className="window__bar-title">contact.exe</span>
            <WindowDots />
          </div>
          <div className="contact__banner-body">
            <span className="contact__avatar" aria-hidden="true">
              <PixelIcon name="penguin" size={40} />
            </span>
            <h2 className="contact__title">
              <span className="contact__title-icon" aria-hidden="true">
                <PixelIcon name="mail" size={16} />
              </span>
              ¡Contáctame!
            </h2>
          </div>
        </div>

        <div className="contact__cards">
          <article className="window contact-card">
            <div className="window__body contact-card__body">
              <span className="contact-card__icon" aria-hidden="true">
                <PixelIcon name="mail" size={26} />
              </span>
              <div className="contact-card__text">
                <span className="contact-card__label">CORREO</span>
                <span className="contact-card__value">{EMAIL}</span>
              </div>
            </div>
          </article>

          <article className="window contact-card">
            <div className="window__body contact-card__body">
              <span className="contact-card__icon" aria-hidden="true">
                <PixelIcon name="chat" size={26} />
              </span>
              <div className="contact-card__text">
                <span className="contact-card__label">WHATSAPP</span>
                <span className="contact-card__value">{WHATSAPP}</span>
              </div>
            </div>
          </article>
        </div>

        <div className="window contact-form">
          <div className="window__bar window__bar--lavender">
            <span className="window__bar-title">.EXE</span>
            <WindowDots />
          </div>
          <form className="window__body contact-form__body" onSubmit={handleSubmit}>
            <label className="field">
              <span className="field__label">▸ Nombre</span>
              <input
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                placeholder="Tu nombre"
                autoComplete="name"
                required
              />
            </label>
            <label className="field">
              <span className="field__label">▸ Correo Electrónico</span>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="tu@correo.com"
                autoComplete="email"
                required
              />
            </label>
            <label className="field">
              <span className="field__label">▸ Mensaje</span>
              <textarea
                name="message"
                rows="5"
                value={form.message}
                onChange={handleChange}
                placeholder="Cuéntame sobre tu proyecto o propuesta..."
                required
              />
            </label>
            <div className="contact-form__foot">
              <button type="submit" className="btn btn--solid contact-form__submit">
                Enviar Mensaje ▶
              </button>
            </div>
            {sent ? (
              <div className="form-success" role="status" aria-live="polite">
                <span className="form-success__prompt" aria-hidden="true">
                  [ OK ]
                </span>
                <span className="form-success__text">
                  <strong>¡Mensaje enviado!</strong>
                  <span>Gracias por escribir, te responderé pronto.</span>
                </span>
              </div>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
