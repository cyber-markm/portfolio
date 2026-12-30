import { ArrowUp } from 'lucide-react'
import Container from './Container.jsx'

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <Container className="site-footer__inner">
        <div className="site-footer__brand">
          <span className="brand-monogram brand-monogram--sm" aria-hidden="true">MN</span>
          <div>
            <p className="site-footer__name">Mark Marvin Noynay</p>
            <p className="muted site-footer__meta">
              © {year} · Cebu City, Philippines · Icons: Devicon & Lucide
            </p>
          </div>
        </div>

        <nav className="site-footer__links" aria-label="Footer">
          <a href="https://github.com/cyber-markm" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/Mark-Marvin-N"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a href="#privacy-policy">Privacy Policy</a>
          <a className="site-footer__top" href="#home">
            Back to top
            <ArrowUp size={14} aria-hidden="true" />
          </a>
        </nav>
      </Container>
    </footer>
  )
}

export default Footer
