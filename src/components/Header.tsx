import { useState } from 'react';
import { Button } from './Button';
import styles from './Header.module.css';
import logo from '../assets/logo.svg';

interface HeaderProps {
  onBookClick: () => void;
}

export function Header({ onBookClick }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <img src={logo} alt="Shimai" className={styles.logoImage} />
        </div>

        <nav className={`${styles.nav} ${isMenuOpen ? styles.navOpen : ''}`}>
          <a href="#services" className={styles.navLink}>
            Services
          </a>
          <a href="#about" className={styles.navLink}>
            About
          </a>
          <a href="#testimonials" className={styles.navLink}>
            Testimonials
          </a>
          <a href="#contact" className={styles.navLink}>
            Contact
          </a>
        </nav>

        <div className={styles.actions}>
          <Button variant="primary" onClick={onBookClick}>
            Book Now
          </Button>

          <button
            className={styles.mobileMenuBtn}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  );
}
