import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { renderHead } from '../data/seo.js';

const SELECTOR =
  'title, meta[name="description"], meta[name="keywords"], meta[name="robots"], meta[property^="og:"], meta[name^="twitter:"], link[rel="canonical"], script[type="application/ld+json"]';

let currentPath = null;

/** Keeps the document head in step with the route. The first render comes prerendered from the same data. */
export function useSeo() {
  const path = useLocation().pathname.replace(/(.)\/$/, '$1');
  useEffect(() => {
    const prerendered = currentPath === null && document.querySelector('meta[name="robots"]');
    if (prerendered || currentPath === path) {
      currentPath = path;
      return;
    }
    currentPath = path;
    const canonical = document.querySelector('link[rel="canonical"]');
    const site = canonical ? new URL(canonical.href).origin : '';
    document.head.querySelectorAll(SELECTOR).forEach((el) => el.remove());
    document.head.insertAdjacentHTML('beforeend', renderHead(path, site));
  }, [path]);
}
