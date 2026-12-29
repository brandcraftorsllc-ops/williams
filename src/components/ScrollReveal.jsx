import { useInView } from '../hooks/useInView.js';
import { cx } from './cx.js';

/** Fades content up on first view. `onLoad` is for heroes: a CSS animation that does not wait for JavaScript. */
export default function ScrollReveal({ children, delay = 0, className, onLoad = false }) {
  const [ref, seen] = useInView({ disabled: onLoad });
  const style = onLoad ? { animationDelay: `${delay}ms` } : { transitionDelay: `${delay}ms` };
  return (
    <div ref={ref} className={cx(onLoad ? 'reveal-on-load' : 'reveal', seen && 'is-visible', className)} style={style}>
      {children}
    </div>
  );
}
