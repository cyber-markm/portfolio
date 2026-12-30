import { motion } from 'framer-motion'
import { Check, Globe, Layers, WandSparkles } from 'lucide-react'
import Section from './Section.jsx'

const services = [
  {
    id: 'websites',
    title: 'Business & Brand Websites',
    Icon: Globe,
    description:
      'High-converting landing pages and company websites crafted to elevate your brand and turn visitors into inquiries.',
    deliverables: [
      'Responsive mobile-first layout',
      'Clear calls-to-action & inquiry flow',
      'SEO-ready structure & fast loading',
    ],
  },
  {
    id: 'webapps',
    title: 'Custom Web Applications',
    Icon: Layers,
    description:
      'Interactive React interfaces tailored to real workflows — community portals, student hubs, and organized service directories.',
    deliverables: [
      'Reusable component architecture',
      'Interactive filters, forms & modals',
      'Accessible keyboard-friendly UX',
    ],
  },
  {
    id: 'redesign',
    title: 'Redesign & Modernization',
    Icon: WandSparkles,
    description:
      'Transform outdated or cluttered pages into a sleek, luxury web presence with dark/light theming and smooth motion.',
    deliverables: [
      'Dark & light luxury theme systems',
      'Modern typography & glass UI polish',
      'Performance & layout cleanup',
    ],
  },
]

const steps = [
  {
    num: '01',
    title: 'Discovery',
    detail: 'Quick chat about your goals, audience, and the look you want.',
  },
  {
    num: '02',
    title: 'Design & Build',
    detail: 'I craft the interface, share live preview links, and refine together.',
  },
  {
    num: '03',
    title: 'Launch & Support',
    detail: 'Smooth deployment, mobile checks, and clear handoff you can rely on.',
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
}

function Services() {
  return (
    <Section
      id="services"
      eyebrow="Services"
      title="What I Can Build For You"
      subtitle="Focused, practical web solutions tailored for local businesses, organizations, and individuals who want to stand out online."
      alt
    >
      <div className="services-grid">
        {services.map(({ id, title, Icon, description, deliverables }, i) => (
          <motion.article
            key={id}
            className="glass-card service-card"
            custom={i}
            variants={cardVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="service-card__accent" aria-hidden="true" />
            <span className="service-card__icon" aria-hidden="true">
              <Icon size={22} />
            </span>
            <h3 className="service-card__title">{title}</h3>
            <p className="service-card__desc">{description}</p>
            <ul className="service-card__list">
              {deliverables.map((item) => (
                <li key={item}>
                  <Check size={14} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>

      <motion.div
        className="process-strip"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="process-strip__label">How we work</p>
        <ol className="process-steps">
          {steps.map(({ num, title, detail }) => (
            <li key={num} className="process-step">
              <span className="process-step__num">{num}</span>
              <div>
                <h3 className="process-step__title">{title}</h3>
                <p className="process-step__detail">{detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </motion.div>
    </Section>
  )
}

export default Services
