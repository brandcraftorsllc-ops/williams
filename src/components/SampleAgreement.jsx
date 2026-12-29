import { useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';

const EXIT_MS = 200;

/** "Sample retainer agreement" link and its dialog. Native <dialog> supplies focus trapping, Escape and inertness. */
export default function SampleAgreement() {
  const ref = useRef(null);
  const [state, setState] = useState('closed'); // closed | open | closing

  useEffect(() => {
    const dialog = ref.current;
    if (state === 'open' && !dialog.open) dialog.showModal();
    if (state !== 'closing') return;
    const timer = setTimeout(() => {
      dialog.close();
      setState('closed');
    }, EXIT_MS);
    return () => clearTimeout(timer);
  }, [state]);

  useEffect(() => {
    if (state === 'closed') return;
    const { style } = document.documentElement;
    const gap = window.innerWidth - document.documentElement.clientWidth;
    style.overflow = 'hidden';
    style.paddingRight = `${gap}px`;
    return () => {
      style.overflow = '';
      style.paddingRight = '';
    };
  }, [state]);

  const close = () => setState('closing');

  return (
    <>
      <button type="button" className="sample-link" aria-haspopup="dialog" onClick={() => setState('open')}>
        View a sample retainer agreement (PDF) <span aria-hidden="true">→</span>
      </button>
      <dialog
        ref={ref}
        className="dialog"
        data-state={state}
        aria-labelledby="sample-title"
        aria-describedby="sample-text"
        onCancel={(e) => { e.preventDefault(); close(); }}
        onClick={(e) => e.target === ref.current && close()}
      >
        <div className="dialog__panel">
          <div className="dialog__header">
            <h2 id="sample-title">Sample agreement coming soon.</h2>
            <p id="sample-text">A redacted sample retainer agreement will be posted here. Until then, scope, timeline and cost are always set out in writing before any work begins.</p>
          </div>
          <button type="button" className="btn btn--manila dialog__close" onClick={close}>Close</button>
          <button type="button" className="dialog__x" aria-label="Close" onClick={close}><Icon name="close" /></button>
        </div>
      </dialog>
    </>
  );
}
