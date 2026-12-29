import { CREDENTIALS } from '../data/content.js';

export default function Credentials() {
  return (
    <section aria-label="Credentials" className="credentials">
      <div className="container">
        <p className="file-label file-label--dark">File 03 · Credentials</p>
        <div className="credentials__grid">{CREDENTIALS.map((c) => <div key={c}><p>{c}</p></div>)}</div>
      </div>
    </section>
  );
}
