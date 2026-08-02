import './Hero.css';

type HeroProps = {
  name: string;
  title: string;
  tagline: string;
};

function Hero({ name, title, tagline }: HeroProps) {
  return (
    <section className="hero">
      <h1>{name}</h1>
      <h2>{title}</h2>
      <p>{tagline}</p>
    </section>
  );
}

export default Hero;