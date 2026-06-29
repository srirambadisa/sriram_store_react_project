import { Link } from 'react-router-dom';

function PageNotFound() {
  return (
    <main className="page-shell">
      <section className="empty-state">
        <span className="empty-state__code">404</span>
        <h1>Page not found</h1>
        <p>The aisle you are looking for does not exist in RamStore.</p>
        <Link className="btn btn--primary" to="/home">Back to home</Link>
      </section>
    </main>
  );
}

export default PageNotFound;
