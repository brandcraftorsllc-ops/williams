import { Link } from 'react-router-dom';
import { PHONE_HREF } from '../data/site.js';
import Icon from './Icon.jsx';

export default function MobileActionBar() {
  return (
    <div className="action-bar">
      <a href={PHONE_HREF} className="action-bar__call"><Icon name="phone" /> Call</a>
      <Link to="/#contact" className="action-bar__inquiry">Confidential Inquiry</Link>
    </div>
  );
}
