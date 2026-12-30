import { useEffect, useRef, useState } from 'react'
import { motion, MotionConfig, useScroll, useSpring } from 'framer-motion'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Hero from './components/Hero.jsx'
import Services from './components/Services.jsx'
import Projects from './components/Projects.jsx'
import Skills from './components/Skills.jsx'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import PrivacyPolicy from './components/DataNotice.jsx'
import CertificateModal from './components/CertificateModal.jsx'

const PRIVACY_HASH = '#privacy-policy'

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  })

  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />
}

function App() {
  const [hash, setHash] = useState(window.location.hash)
  const [showCertificate, setShowCertificate] = useState(false)
  const wasPrivacy = useRef(false)
  const isPrivacy = hash === PRIVACY_HASH

  useEffect(() => {
    const handleHashChange = () => setHash(window.location.hash)
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  useEffect(() => {
    if (isPrivacy) {
      wasPrivacy.current = true
      document.title = 'Privacy Policy | Mark Marvin Noynay'
      window.scrollTo(0, 0)
      document.getElementById('privacy-heading')?.focus()
      return
    }

    document.title = 'Mark Marvin Noynay — Web Developer & Portfolio'
    if (wasPrivacy.current && hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
    }
    wasPrivacy.current = false
  }, [isPrivacy, hash])

  const handleSkip = (event) => {
    event.preventDefault()
    document.getElementById('main')?.focus()
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="ambient-bg" aria-hidden="true">
        <div className="ambient-bg__orb ambient-bg__orb--one" />
        <div className="ambient-bg__orb ambient-bg__orb--two" />
        <div className="ambient-bg__grid" />
      </div>

      <ScrollProgress />

      <a className="skip-link" href="#main" onClick={handleSkip}>
        Skip to main content
      </a>

      <Header />

      <main id="main" tabIndex={-1}>
        {isPrivacy ? (
          <PrivacyPolicy />
        ) : (
          <>
            <Hero onOpenCertificate={() => setShowCertificate(true)} />
            <Services />
            <Projects />
            <Skills />
            <About onOpenCertificate={() => setShowCertificate(true)} />
            <Contact />
          </>
        )}
      </main>

      <Footer />

      <CertificateModal open={showCertificate} onClose={() => setShowCertificate(false)} />
    </MotionConfig>
  )
}

export default App
