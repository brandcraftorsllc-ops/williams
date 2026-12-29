import { useId, useRef, useState } from 'react';
import Icon from '../components/Icon.jsx';
import { ROLE_OPTIONS, TYPE_OPTIONS, VOICEMAIL_OPTIONS } from '../data/form-options.js';

const EMPTY = { full_name: '', phone: '', email: '', voicemail: 'Yes', role: '', investigation_type: '', deadline: '', summary: '', acknowledged: false, website: '' };
const FAILED = 'Something went wrong sending this. Please call instead.';

function Field({ id, label, required, children }) {
  return (
    <div>
      <label htmlFor={id} className="field__label">{label}{required && <span className="required">*</span>}</label>
      {children}
    </div>
  );
}

function Select({ options, ...props }) {
  return (
    <div className="select">
      <select className="input" required {...props}>
        <option value="" disabled>Select</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
      <Icon name="chevron" className="select__icon" />
    </div>
  );
}

export default function ContactForm() {
  const id = useId();
  const [values, setValues] = useState(EMPTY);
  const [status, setStatus] = useState('idle'); // idle | sending | sent
  const [error, setError] = useState('');
  const busy = useRef(false); // blocks a second submit before React re-renders

  const set = (name, value) => setValues((v) => ({ ...v, [name]: value }));
  const bind = (name) => ({ id: id + name, name, value: values[name], onChange: (e) => set(name, e.target.value) });

  async function onSubmit(e) {
    e.preventDefault();
    if (busy.current) return;
    busy.current = true;
    setError('');
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(values) });
      const body = await res.json().catch(() => ({}));
      if (res.ok && body.ok) return setStatus('sent');
      setError(body.error || FAILED);
      setStatus('idle');
    } catch {
      setError(FAILED);
      setStatus('idle');
    } finally {
      busy.current = false;
    }
  }

  if (status === 'sent')
    return (
      <div className="form-sent" role="status">
        <p className="mono-label">Received</p>
        <p className="form-sent__title">Received. William will contact you personally, using the method you chose.</p>
        <p className="form-sent__note">Your information is never shared.</p>
      </div>
    );

  return (
    <form className="form" onSubmit={onSubmit}>
      <Field id={`${id}full_name`} label="Full name" required>
        <input className="input" autoComplete="name" required maxLength={120} {...bind('full_name')} />
      </Field>
      <div className="form__pair">
        <Field id={`${id}phone`} label="Phone" required>
          <input type="tel" className="input" autoComplete="tel" required maxLength={40} {...bind('phone')} />
        </Field>
        <Field id={`${id}email`} label="Email" required>
          <input type="email" className="input" autoComplete="email" required maxLength={200} {...bind('email')} />
        </Field>
      </div>
      <div role="group" aria-labelledby={`${id}voicemail`}>
        <span id={`${id}voicemail`} className="field__label">Is it safe to leave a voicemail?</span>
        <div className="toggles">
          {VOICEMAIL_OPTIONS.map((o) => (
            <button key={o} type="button" aria-pressed={values.voicemail === o} onClick={() => set('voicemail', o)}>{o}</button>
          ))}
        </div>
      </div>
      <div className="form__pair">
        <Field id={`${id}role`} label="I am a…" required><Select options={ROLE_OPTIONS} {...bind('role')} /></Field>
        <Field id={`${id}investigation_type`} label="Investigation type" required><Select options={TYPE_OPTIONS} {...bind('investigation_type')} /></Field>
      </div>
      <Field id={`${id}deadline`} label="Deadline or court date (optional)"><input type="date" className="input" {...bind('deadline')} /></Field>
      <Field id={`${id}summary`} label="Brief, general summary">
        <textarea rows={4} className="input input--area" maxLength={5000} placeholder="A short overview is enough. No sensitive details yet." {...bind('summary')} />
      </Field>
      <div className="form__trap" aria-hidden="true">
        <label>Website <input tabIndex={-1} autoComplete="off" name="website" value={values.website} onChange={(e) => set('website', e.target.value)} /></label>
      </div>
      <label className="form__consent">
        <input type="checkbox" checked={values.acknowledged} onChange={(e) => set('acknowledged', e.target.checked)} required />
        <span>I understand this form does not create a client relationship.<span className="required">*</span></span>
      </label>
      <button type="submit" disabled={status === 'sending'} className="form__submit">{status === 'sending' ? 'Sending…' : 'Submit Confidential Inquiry'}</button>
      {error && <p className="form__error" role="alert">{error}</p>}
      <p className="form__privacy"><Icon name="lock" size={14} />Your information is never shared.</p>
    </form>
  );
}
