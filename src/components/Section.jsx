import Container from './Container.jsx'

function Section({ id, eyebrow, title, subtitle, alt = false, children }) {
  const headingId = `${id}-heading`

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={alt ? 'section section--alt' : 'section'}
    >
      <Container>
        <div className="section__header">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h2 id={headingId} className="section__title">{title}</h2>
          {subtitle && <p className="section__subtitle">{subtitle}</p>}
        </div>
        {children}
      </Container>
    </section>
  )
}

export default Section
