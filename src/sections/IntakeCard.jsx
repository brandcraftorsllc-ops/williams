import { Link } from 'react-router-dom';

export default function IntakeCard() {
  return (
    <div className="intake-card">
      <p className="mono-label">Case Intake · Open</p>
      <p className="intake-card__text">Every inquiry is reviewed personally by William J. Ferland.</p>
      <Link to="/#contact" className="intake-card__link">Start an inquiry <span aria-hidden="true">→</span></Link>
    </div>
  );
}
