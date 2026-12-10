export default function NotFound() {
  return (
    <section className="not-found">
      <h1 id="page-title" tabIndex={-1}>
        We couldn’t find that page
      </h1>
      <p>The link may be old or mistyped.</p>
      <p>
        <a className="btn" href="#/shop">
          Browse all products
        </a>
      </p>
    </section>
  );
}
