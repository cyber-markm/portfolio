import { useState } from 'react'
import { Check, Copy, ExternalLink, Mail, MapPin, Send } from 'lucide-react'
import Section from './Section.jsx'

const CONTACT_EMAIL = 'cyber.markmarvin@gmail.com'
const FORM_ENDPOINT = ''

const projectTypes = ['Business Website', 'Web App', 'Redesign', 'General Inquiry']

const socials = [
  { label: 'GitHub', handle: '@cyber-markm', url: 'https://github.com/cyber-markm' },
  { label: 'LinkedIn', handle: 'Mark-Marvin-N', url: 'https://www.linkedin.com/in/Mark-Marvin-N' },
]

function Contact() {
  const [status, setStatus] = useState('idle')
  const [copied, setCopied] = useState(false)
  const [projectType, setProjectType] = useState('Business Website')

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const selectedType = data.get('projectType') || projectType

    if (!FORM_ENDPOINT) {
      const subject = encodeURIComponent(`[${selectedType}] Inquiry from ${data.get('name')}`)
      const body = encodeURIComponent(
        `Project type: ${selectedType}\n\n${data.get('message')}\n\nFrom: ${data.get('name')} (${data.get('email')})`,
      )
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`
      setStatus('mailto')
      return
    }

    setStatus('sending')
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      })
      if (response.ok) {
        form.reset()
        setStatus('success')
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <Section
      id="contact"
      eyebrow="Start a Project"
      title="Let's Build Something Remarkable"
      subtitle="Need a sharp website, a custom web app, or a luxury redesign? Tell me about your project and I'll reply promptly."
      alt
    >
      <div className="contact">
        <div className="contact__info">
          <div className="glass-card contact-email-card">
            <div className="contact-email-card__label">
              <Mail size={16} aria-hidden="true" />
              Direct Email
            </div>
            <a className="contact-email-card__address" href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL}
            </a>
            <div className="contact-email-card__actions">
              <button type="button" className="button button--ghost button--sm" onClick={handleCopyEmail}>
                {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                {copied ? 'Copied!' : 'Copy email'}
              </button>
              <span className="contact-location">
                <MapPin size={14} aria-hidden="true" />
                Cebu City, PH
              </span>
            </div>
          </div>

          <ul className="contact__socials" aria-label="Social profiles">
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  className="glass-card social-card"
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div>
                    <p className="social-card__label">{social.label}</p>
                    <p className="social-card__handle">{social.handle}</p>
                  </div>
                  <ExternalLink size={16} aria-hidden="true" />
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form className="glass-card contact-form" onSubmit={handleSubmit}>
          <div className="field">
            <span className="field__label-text">What are we building?</span>
            <div className="project-type-pills" role="radiogroup" aria-label="Project type">
              {projectTypes.map((type) => {
                const isSelected = projectType === type
                return (
                  <button
                    key={type}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    className={isSelected ? 'type-pill is-selected' : 'type-pill'}
                    onClick={() => setProjectType(type)}
                  >
                    {type}
                  </button>
                )
              })}
            </div>
            <input type="hidden" name="projectType" value={projectType} />
          </div>

          <div className="form-row">
            <div className="field">
              <label htmlFor="contact-name">
                Name <span className="field__required">(required)</span>
              </label>
              <input
                id="contact-name"
                className="input"
                type="text"
                name="name"
                autoComplete="name"
                placeholder="Your name"
                required
              />
            </div>

            <div className="field">
              <label htmlFor="contact-email">
                Email <span className="field__required">(required)</span>
              </label>
              <input
                id="contact-email"
                className="input"
                type="email"
                name="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="contact-message">
              Project details <span className="field__required">(required)</span>
            </label>
            <textarea
              id="contact-message"
              className="input"
              name="message"
              rows="5"
              placeholder="Share your goals, timeline, or any reference sites you like..."
              required
            />
          </div>

          <label className="checkbox">
            <input type="checkbox" name="consent" required />
            <span>
              I agree that Mark Marvin Noynay may use my name, email address, and message to reply
              to me. See the <a href="#privacy-policy">Privacy Policy</a>.{' '}
              <span className="field__required">(required)</span>
            </span>
          </label>

          <div className="contact-form__submit">
            <button className="button button--lg button--shimmer" type="submit" disabled={status === 'sending'}>
              <Send size={17} aria-hidden="true" />
              {status === 'sending' ? 'Sending...' : 'Send Message'}
            </button>
            <p className="muted contact-form__note">
              All fields are required. I only use your details to reply.
            </p>
          </div>

          <div className="form-status" role="status">
            {status === 'mailto' && (
              <p>
                <Check size={16} aria-hidden="true" /> Your email app should open with your message
                ready to send. If it doesn't, email me at{' '}
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
              </p>
            )}
            {status === 'success' && (
              <p>
                <Check size={16} aria-hidden="true" /> Thank you, your message was sent.
              </p>
            )}
            {status === 'error' && (
              <p>
                Something went wrong and your message was not sent. Please try again, or email me at{' '}
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
              </p>
            )}
          </div>
        </form>
      </div>
    </Section>
  )
}

export default Contact
