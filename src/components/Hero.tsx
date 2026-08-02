import { useTranslation } from 'react-i18next';
import './Hero.css';

function Hero() {
  const { t } = useTranslation();

  return (
    <section className="hero">
      <h1>{t('hero.name')}</h1>
      <h2>{t('hero.title')}</h2>
      <p>{t('hero.tagline')}</p>
    </section>
  );
}

export default Hero;