export default function SectionHeader({ number, title, subtitle }) {
  return (
    <header className="section-header">
      <div className="section-index" aria-hidden="true">
        <span>{number}</span>
        <span className="section-index-line" />
      </div>
      <div className="section-title-group">
        <h2 className="section-title">{title}</h2>
        {subtitle ? <p className="section-subtitle">{subtitle}</p> : null}
      </div>
    </header>
  );
}
