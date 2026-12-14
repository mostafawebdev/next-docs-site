export default function PrevNext({ previous, next }) {
  if (!previous && !next) return null;

  return (
    <nav className="prevnext" aria-label="Previous and next page">
      {previous ? (
        <a href={previous.href} className="prev">
          <span>Previous</span>
          <strong>{previous.title}</strong>
        </a>
      ) : <span />}
      {next ? (
        <a href={next.href} className="next">
          <span>Next</span>
          <strong>{next.title}</strong>
        </a>
      ) : <span />}
    </nav>
  );
}
