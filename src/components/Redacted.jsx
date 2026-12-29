import { useInView } from '../hooks/useInView.js';
import { cx } from './cx.js';

/**
 * Heading text under a "redaction bar" that slides away on first view. `tone` matches the section background.
 * `onLoad` is for heroes: a CSS animation that does not wait for JavaScript.
 */
export default function Redacted({ children, tone = 'ink', className, delay = 0, onLoad = false }) {
  const [ref, seen] = useInView({ threshold: 0.35, disabled: onLoad });
  const style = onLoad ? { animationDelay: `${delay}ms` } : { transitionDelay: `${delay}ms` };
  return (
    <span ref={ref} className={cx('redact', className)}>
      {children}
      <span aria-hidden="true" className={cx('redact__cover', `redact__cover--${tone}`, onLoad && 'redact__cover--on-load', seen && 'is-lifted')} style={style} />
    </span>
  );
}
