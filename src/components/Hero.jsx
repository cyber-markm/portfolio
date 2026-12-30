import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Award,
  Code2,
  Compass,
  Eye,
  Headset,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Zap,
} from 'lucide-react'
import Container from './Container.jsx'

const highlights = [
  { key: 'Focus', value: 'Business Websites & Web Apps', Icon: Code2 },
  { key: 'Stack', value: 'React · Vite · Modern CSS', Icon: Sparkles },
  { key: 'Communication', value: 'FinTech CSR & Top Agent Discipline', Icon: Headset },
  { key: 'Availability', value: 'Open for Freelance & Remote', Icon: MapPin },
]

const trustStrip = [
  { label: 'Mobile-First UI', Icon: Smartphone },
  { label: 'Fast Vite Builds', Icon: Zap },
  { label: 'Direct Communication', Icon: MessageCircle },
  { label: 'Built for Real Users', Icon: ShieldCheck },
]

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

const riseVariants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 28, scale: 0.96 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 },
  },
}

function SpotlightAvatar() {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div className="spotlight-card__avatar spotlight-card__avatar--fallback" aria-hidden="true">
        MN
      </div>
    )
  }

  return (
    <img
      className="spotlight-card__avatar"
      src="/profile.jpg"
      alt="Portrait of Mark Marvin Noynay"
      width="80"
      height="80"
      onError={() => setFailed(true)}
    />
  )
}

function Hero({ onOpenCertificate }) {
  const handleSpotlightMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    event.currentTarget.style.setProperty('--mx', `${x}px`)
    event.currentTarget.style.setProperty('--my', `${y}px`)
  }

  return (
    <section id="home" className="hero" aria-labelledby="hero-heading">
      <Container>
        <div className="hero__layout">
          <motion.div
            className="hero__content"
            variants={containerVariants}
            initial="hidden"
            animate="show"
          >
            <motion.div className="availability-pill" variants={riseVariants}>
              <span className="availability-pill__dot" aria-hidden="true" />
              Available for client projects · Cebu &amp; Remote
            </motion.div>

            <motion.h1 id="hero-heading" className="hero__title" variants={riseVariants}>
              Websites &amp; Web Apps
              <br />
              Built to <span className="text-gold-gradient">Win Clients.</span>
            </motion.h1>

            <motion.p className="hero__lead" variants={riseVariants}>
              I design and build fast, high-impact websites and custom web software for businesses,
              organizations, and communities — combining AI-assisted web builds with clear,
              dependable client communication.
            </motion.p>

            <motion.div className="hero__actions" variants={riseVariants}>
              <a className="button button--lg button--shimmer" href="#contact">
                Start a Project
                <ArrowRight size={18} aria-hidden="true" />
              </a>
              <a className="button button--lg button--ghost" href="#projects">
                <Compass size={18} aria-hidden="true" />
                Upcoming Projects
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            className="spotlight-card"
            variants={cardVariants}
            initial="hidden"
            animate="show"
            onMouseMove={handleSpotlightMove}
          >
            <div className="spotlight-card__top-line" aria-hidden="true" />
            <div className="spotlight-card__header">
              <div className="spotlight-card__avatar-ring">
                <SpotlightAvatar />
              </div>
              <div>
                <p className="spotlight-card__name">Mark Marvin Noynay</p>
                <p className="spotlight-card__role">Aspiring Builder &amp; Vibe Coder · Cebu, PH</p>
                <button
                  type="button"
                  className="gold-badge gold-badge--button"
                  onClick={onOpenCertificate}
                  title="View certificate"
                >
                  <Award size={12} aria-hidden="true" />
                  Top Agent Certified
                  <Eye size={11} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="spotlight-card__divider" aria-hidden="true" />

            <dl className="spotlight-card__list">
              {highlights.map(({ key, value, Icon }) => (
                <div key={key} className="spotlight-card__item">
                  <span className="spotlight-card__icon" aria-hidden="true">
                    <Icon size={16} />
                  </span>
                  <div>
                    <dt className="spotlight-card__key">{key}</dt>
                    <dd className="spotlight-card__value">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>

        <motion.ul
          className="trust-strip"
          aria-label="Core capabilities"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {trustStrip.map(({ label, Icon }) => (
            <li key={label} className="trust-strip__item">
              <Icon size={16} aria-hidden="true" />
              <span>{label}</span>
            </li>
          ))}
        </motion.ul>
      </Container>
    </section>
  )
}

export default Hero
