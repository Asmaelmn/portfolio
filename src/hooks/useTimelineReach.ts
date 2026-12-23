import { useEffect, type RefObject } from 'react';

/**
 * Adds `is-reached` to each timeline item once its top has scrolled above ~55% of the
 * viewport (where the timeline progress line ends), and removes it when scrolled back.
 */
export function useTimelineReach(container: RefObject<HTMLElement | null>, itemSelector: string) {
  useEffect(() => {
    const root = container.current;
    if (!root) return;

    const items = Array.from(root.querySelectorAll<HTMLElement>(itemSelector));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const reached = entry.isIntersecting || entry.boundingClientRect.top < 0;
          entry.target.classList.toggle('is-reached', reached);
        }
      },
      { rootMargin: '0px 0px -45% 0px' },
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [container, itemSelector]);
}
