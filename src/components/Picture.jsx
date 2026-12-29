import images from '../data/images.json';
import { cx } from './cx.js';

/** Responsive image that fills its wrapper; size the wrapper with `className`. */
export default function Picture({ name, alt, className, sizes = '100vw', priority = false }) {
  const { width, height, widths } = images[name];
  const url = (w) => `/images/${name}-${w}.webp`;
  return (
    <span className={cx('picture', className)}>
      <span className="picture__frame">
        <img
          src={url(width)}
          srcSet={widths.map((w) => `${url(w)} ${w}w`).join(', ')}
          sizes={sizes}
          width={width}
          height={height}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          decoding="async"
        />
      </span>
    </span>
  );
}

/** Decorative full-bleed section background. The sizes hint allows for tall sections on phones. */
export function Backdrop({ name, alt = '', className, priority }) {
  return <Picture name={name} alt={alt} className={cx('backdrop', className)} sizes="max(100vw, 1000px)" priority={priority} />;
}
