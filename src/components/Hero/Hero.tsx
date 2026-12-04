import Button from "../Button/Button";
import "./Hero.css";

export interface HeroAction {
  label: string;
  onClick: () => void;
}

export interface HeroProps {
  title: string;
  subtitle: string;
  primaryAction: HeroAction;
  secondaryAction: HeroAction;
}

/** Indexes of the decorative tiles drawn solid; the rest are outlines. */
const SOLID_TILES = new Set([1, 6, 11, 12]);
const TILE_COUNT = 16;

export default function Hero({ title, subtitle, primaryAction, secondaryAction }: HeroProps) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__inner">
        <div className="hero__content">
          <h1 id="hero-title" className="hero__title">{title}</h1>
          <p className="hero__subtitle">{subtitle}</p>
          <div className="hero__actions">
            <Button onClick={primaryAction.onClick}>{primaryAction.label}</Button>
            <Button variant="secondary" onClick={secondaryAction.onClick}>
              {secondaryAction.label}
            </Button>
          </div>
        </div>

        <div className="hero__tiles" aria-hidden="true">
          {Array.from({ length: TILE_COUNT }, (_, index) => (
            <span
              key={index}
              className={`hero__tile${SOLID_TILES.has(index) ? " hero__tile--solid" : ""}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
