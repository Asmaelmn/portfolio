import { useEffect, useState } from 'react';

const formatter = new Intl.DateTimeFormat('fr-FR', {
  timeZone: 'Europe/Paris',
  hour: '2-digit',
  minute: '2-digit',
});

/**
 * Live, ticking local time in Paris. Used as a small, functional
 * signature detail (not decoration) — it bookends the site: it opens
 * the Hero and closes the Contact section.
 */
export function useParisTime(): string {
  const [time, setTime] = useState(() => formatter.format(new Date()));

  useEffect(() => {
    const id = window.setInterval(() => setTime(formatter.format(new Date())), 1000);
    return () => window.clearInterval(id);
  }, []);

  return time;
}