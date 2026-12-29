import Redacted from './Redacted.jsx';
import { cx } from './cx.js';

/** Two-part heading: plain first part, italic second part. */
export default function SplitHeading({ as: Tag = 'h2', first, second, tone, className, delay = 160, onLoad }) {
  return (
    <Tag className={cx('heading', tone === 'bone' && 'heading--dark', className)}>
      <Redacted tone={tone} onLoad={onLoad}>{first}</Redacted>{' '}
      <Redacted tone={tone} className="heading__accent" delay={delay} onLoad={onLoad}>{second}</Redacted>
    </Tag>
  );
}
