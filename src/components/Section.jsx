export default function Section({ id, eyebrow, title, children, alt }) {
  return (
    <section id={id} className={`section ${alt ? 'section--alt' : ''}`}>
      <div className="container">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        {title && <h2 className="section__title">{title}</h2>}
        {children}
      </div>
    </section>
  )
}
