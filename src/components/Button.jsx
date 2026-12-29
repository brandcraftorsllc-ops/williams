import { Link } from 'react-router-dom';
import { cx } from './cx.js';

/** Pill link. Pass `to` for internal routes or `href` for tel:/external. variant: solid | light | manila */
export default function Button({ to, href, variant = 'solid', className, children, ...rest }) {
  const classes = cx('btn', `btn--${variant}`, className);
  return to ? <Link to={to} className={classes} {...rest}>{children}</Link> : <a href={href} className={classes} {...rest}>{children}</a>;
}
