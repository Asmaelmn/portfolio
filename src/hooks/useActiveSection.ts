import { useEffect, useState } from 'react';

/** Returns the id of the section whose heading anchor sits in the reading zone of the viewport. */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);
  const key = ids.join('|');

  useEffect(() => {
    const sections = key
      .split('|')
      .map((id) => document.getElementById(id)?.closest('section') ?? null)
      .filter((section): section is HTMLElement => section !== null);

    const update = () => {
      const probe = window.innerHeight * 0.4;
      let current: string | null = null;

      for (const section of sections) {
        if (section.getBoundingClientRect().top <= probe) {
          current = section.querySelector('[id]')?.id ?? null;
        }
      }

      setActive(current);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [key]);

  return active;
}
