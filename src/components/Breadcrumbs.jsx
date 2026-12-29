import { Link } from 'react-router-dom';

export default function Breadcrumbs({ current }) {
  return (
    <nav aria-label="Breadcrumb" className="breadcrumbs">
      <Link to="/">Home</Link>
      <span aria-hidden="true">/</span>
      <span className="breadcrumbs__current" aria-current="page">{current}</span>
    </nav>
  );
}
