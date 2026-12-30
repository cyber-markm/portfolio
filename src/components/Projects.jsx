import { motion } from 'framer-motion'
import { ArrowRight, Clock, ExternalLink, Smartphone, Sparkles } from 'lucide-react'
import Section from './Section.jsx'

const talk2meStack = [
  { label: 'Next.js', gold: true },
  { label: 'TypeScript', gold: false },
  { label: 'Tailwind CSS', gold: false },
  { label: 'Gemini Live API', gold: true },
  { label: 'WebRTC', gold: false },
  { label: 'PWA & Android APK', gold: true },
]

const slots = [
  {
    id: 'slot-02',
    number: 'Slot 02',
    badge: 'Pending',
    title: 'Next Web Application',
    description:
      'Another full-stack build is next in the pipeline. Live demo, features, and GitHub repository will appear here once launched.',
    ctaLabel: null,
    ctaHref: null,
  },
  {
    id: 'slot-03',
    number: 'Slot 03',
    badge: 'Open Slot',
    title: 'Reserved for a Client Build',
    description:
      "Want your website or web app featured here? Let's collaborate on a clean, fast, custom build.",
    ctaLabel: 'Inquire about this slot',
    ctaHref: '#contact',
  },
]

function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Featured Work"
      title="Projects"
      subtitle="Live web and mobile applications built from the ground up — designed to be fast, useful, and ready to share."
    >
      <motion.article
        className="glass-card pending-banner"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="pending-banner__accent" aria-hidden="true" />
        <div className="pending-banner__content">
          <div className="pending-banner__pill">
            <span className="pending-banner__dot" aria-hidden="true" />
            Live · Web &amp; Android App
          </div>
          <h3 className="pending-banner__title">
            Talk2Me — AI English Speaking Coach
          </h3>
          <p className="pending-banner__desc">
            A free, zero-account English speaking platform with real-time native-accent
            conversations (US, UK, AU, CA, International), AI job interviews, a scrolling
            teleprompter studio, Bisaya &amp; Tagalog sound drills, shareable scorecards, and
            offline PWA support. Built for web and packaged as an installable Android APK.
          </p>

          <ul
            className="chip-list"
            aria-label="Talk2Me technologies"
            style={{ marginBottom: '1.5rem' }}
          >
            {talk2meStack.map((tech) => (
              <li
                key={tech.label}
                className={tech.gold ? 'chip chip--gold' : 'chip'}
              >
                {tech.label}
              </li>
            ))}
          </ul>

          <div className="pending-banner__actions">
            <a
              className="button button--shimmer"
              href="https://talk2me-self.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
            >
              Launch Talk2Me
              <ExternalLink size={16} aria-hidden="true" />
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
            <a
              className="button button--ghost"
              href="https://github.com/cyber-markm/Talk2Me/releases/latest/download/Talk2Me.apk"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Smartphone size={16} aria-hidden="true" />
              Download Android APK
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
            <a
              className="button button--ghost"
              href="https://github.com/cyber-markm/Talk2Me"
              target="_blank"
              rel="noopener noreferrer"
            >
              Source Code
              <ExternalLink size={16} aria-hidden="true" />
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </motion.article>

      <div className="pending-slots">
        {slots.map((slot, i) => {
          const isOpen = slot.badge === 'Open Slot'
          return (
            <motion.article
              key={slot.id}
              className={isOpen ? 'pending-slot pending-slot--open' : 'pending-slot'}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="pending-slot__top">
                <span className="pending-slot__num">{slot.number}</span>
                <span className={isOpen ? 'status-pill status-pill--concept' : 'status-pill'}>
                  {isOpen ? (
                    <Sparkles size={11} aria-hidden="true" />
                  ) : (
                    <Clock size={11} aria-hidden="true" />
                  )}
                  {slot.badge}
                </span>
              </div>
              <h3 className="pending-slot__title">{slot.title}</h3>
              <p className="pending-slot__desc">{slot.description}</p>
              {slot.ctaLabel && (
                <a className="pending-slot__link" href={slot.ctaHref}>
                  {slot.ctaLabel}
                  <ArrowRight size={15} aria-hidden="true" />
                </a>
              )}
            </motion.article>
          )
        })}
      </div>
    </Section>
  )
}

export default Projects
