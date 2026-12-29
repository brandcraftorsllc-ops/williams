import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main className="not-found">
      <h1>404</h1>
      <p>The page you are looking for does not exist.</p>
      <div>
        <button type="button" onClick={() => window.history.back()}>Go back</button>
        <Link to="/">Start over</Link>
      </div>
    </main>
  );
}
