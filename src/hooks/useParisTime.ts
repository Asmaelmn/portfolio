import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

export function useParisTime(): string {
  const { i18n } = useTranslation();
  const locale = i18n.resolvedLanguage?.startsWith('fr') ? 'fr-FR' : 'en-GB';
  const formatter = useMemo(
    () => new Intl.DateTimeFormat(locale, {
      timeZone: 'Europe/Paris',
      hour: '2-digit',
      minute: '2-digit',
    }),
    [locale],
  );
  const [time, setTime] = useState(() => formatter.format(new Date()));

  useEffect(() => {
    const updateTime = () => setTime(formatter.format(new Date()));
    updateTime();

    const intervalId = window.setInterval(updateTime, 1000);
    return () => window.clearInterval(intervalId);
  }, [formatter]);

  return time;
}
