import { useEffect, useLayoutEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

const positions = new Map();
let firstLoad = true;

/** Scroll to #hash targets, to the top on new pages, and back to the old position on back/forward. */
export function useScrollManager() {
  const { key, pathname, hash } = useLocation();
  const type = useNavigationType();

  // Manual while browsing; handed back on leave so the browser restores the position after a refresh.
  useEffect(() => {
    const manual = () => (window.history.scrollRestoration = 'manual');
    const auto = () => (window.history.scrollRestoration = 'auto');
    manual();
    window.addEventListener('pageshow', manual);
    window.addEventListener('pagehide', auto);
    return () => {
      window.removeEventListener('pageshow', manual);
      window.removeEventListener('pagehide', auto);
    };
  }, []);

  useLayoutEffect(() => {
    if (firstLoad) {
      // Pages arrive prerendered, so the browser has already placed the scroll (top, #hash or refresh).
      firstLoad = false;
    } else if (type === 'POP' && positions.has(key)) {
      window.scrollTo({ top: positions.get(key), behavior: 'instant' });
    } else if (hash) {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    const save = () => positions.set(key, window.scrollY);
    window.addEventListener('scroll', save, { passive: true });
    return () => window.removeEventListener('scroll', save);
  }, [key, pathname, hash, type]);
}
