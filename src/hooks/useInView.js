import { useEffect, useRef, useState } from 'react';

/** Returns [ref, seen]; `seen` turns true once, the first time the element scrolls into view. */
export function useInView({ threshold = 0.2, rootMargin = '0px 0px -8% 0px', disabled = false } = {}) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (disabled) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold, rootMargin, disabled]);
  return [ref, seen];
}
