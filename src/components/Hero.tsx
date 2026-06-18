import { Button } from './Button';
import styles from './Hero.module.css';

interface HeroProps {
  backgroundImage?: string;
  headline: string;
  subheadline: string;
  onPrimaryClick: () => void;
  onSecondaryClick: () => void;
  primaryCTA?: string;
  secondaryCTA?: string;
}

export function Hero({
  backgroundImage,
  headline,
  subheadline,
  onPrimaryClick,
  onSecondaryClick,
  primaryCTA = 'Book Now',
  secondaryCTA = 'Explore Services',
}: HeroProps) {
  return (
    <section 
      className={styles.hero} 
      style={backgroundImage ? { backgroundImage: `url(${backgroundImage})` } : undefined}
    >
      <div className={styles.overlay} />
      <div className={styles.content}>
        <h1 className={styles.headline}>{headline}</h1>
        <p className={styles.subheadline}>{subheadline}</p>

        <div className={styles.actions}>
          <Button variant="primary" size="large" onClick={onPrimaryClick}>
            {primaryCTA}
          </Button>
          <Button variant="secondary" size="large" onClick={onSecondaryClick}>
            {secondaryCTA}
          </Button>
        </div>
      </div>
    </section>
  );
}
