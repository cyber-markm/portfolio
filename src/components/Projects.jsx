import { motion } from 'framer-motion'
import { ArrowRight, Clock, ExternalLink, Sparkles } from 'lucide-react'
import Section from './Section.jsx'

const slots = [
  {
    id: 'slot-01',
    number: 'Slot 01',
    badge: 'Pending',
    title: 'Upcoming Web Application',
    description:
      'My first full web app is up next. Live demo, features, and GitHub repository will appear here once launched.',
    ctaLabel: null,
    ctaHref: null,
  },
  {
    id: 'slot-02',
    number: 'Slot 02',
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
      eyebrow="In the Pipeline"
      title="Upcoming Projects"
      subtitle="I'm currently building my first featured web applications from the ground up. Live demos and case studies will be published here as soon as they launch."
    >
      <motion.div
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
            Pending · First App Coming Soon
          </div>
          <h3 className="pending-banner__title">First Featured Builds Are Underway</h3>
          <p className="pending-banner__desc">
            This portfolio marks the launch of my personal brand. My first web application is next
            in development, and I only showcase work here once it is genuinely built, tested, and
            ready to share — so you always know exactly what to expect from me.
          </p>
          <div className="pending-banner__actions">
            <a className="button button--shimmer" href="#contact">
              Start a Project Together
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a
              className="button button--ghost"
              href="https://github.com/cyber-markm"
              target="_blank"
              rel="noopener noreferrer"
            >
              Follow on GitHub
              <ExternalLink size={16} aria-hidden="true" />
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </motion.div>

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
