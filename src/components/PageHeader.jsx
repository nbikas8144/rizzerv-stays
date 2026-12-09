export function PageHeader({ eyebrow, title, description }) {
  return <section className="page-header">
    <div className="container-wide">
      <span className="eyebrow">{eyebrow}</span>
      <h1 className="page-title">{title}</h1>
      <p>{description}</p>
    </div>
  </section>
}
