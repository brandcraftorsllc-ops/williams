import { HOME_CREDENTIALS } from '../data/content.js';

export default function CredentialsBar() {
  return (
    <section aria-label="Practice credentials" className="credentials-bar">
      <div className="credentials-bar__grid">
        {HOME_CREDENTIALS.map((text) => <div key={text}><p>{text}</p></div>)}
      </div>
    </section>
  );
}
