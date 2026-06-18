import { Button } from './Button';
import styles from './ServiceCard.module.css';

interface ServiceCardProps {
  icon: string;
  name: string;
  description: string;
  duration: string;
  price: string;
  onLearnMore: () => void;
}

export function ServiceCard({
  icon,
  name,
  description,
  duration,
  price,
  onLearnMore,
}: ServiceCardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.icon} aria-hidden="true">
        {icon}
      </div>

      <div className={styles.header}>
        <h3 className={styles.name}>{name}</h3>
      </div>

      <p className={styles.description}>{description}</p>

      <div className={styles.meta}>
        <span className={styles.duration}>
          ⏱️ {duration}
        </span>
      </div>

      <div className={styles.footer}>
        <div className={styles.price}>${price}</div>
        <Button variant="secondary" size="small" onClick={onLearnMore}>
          Learn More
        </Button>
      </div>
    </div>
  );
}
