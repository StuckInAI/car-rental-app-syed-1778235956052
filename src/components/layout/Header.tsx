import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Car, Menu, X, Phone } from 'lucide-react';
import styles from '@/components/layout/Header.module.css';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          <Car size={28} />
          <span>DriveEasy</span>
        </Link>

        <nav className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`}>
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? `${styles.navLink} ${styles.active}` : styles.navLink
            }
            onClick={() => setMenuOpen(false)}
          >
            Home
          </NavLink>
          <NavLink
            to="/cars"
            className={({ isActive }) =>
              isActive ? `${styles.navLink} ${styles.active}` : styles.navLink
            }
            onClick={() => setMenuOpen(false)}
          >
            Browse Cars
          </NavLink>
          <NavLink
            to="/my-bookings"
            className={({ isActive }) =>
              isActive ? `${styles.navLink} ${styles.active}` : styles.navLink
            }
            onClick={() => setMenuOpen(false)}
          >
            My Bookings
          </NavLink>
        </nav>

        <div className={styles.actions}>
          <a href="tel:+18005551234" className={styles.phone}>
            <Phone size={16} />
            <span>+1 800 555 1234</span>
          </a>
          <Link to="/cars" className={styles.ctaBtn}>
            Rent Now
          </Link>
        </div>

        <button
          className={styles.menuToggle}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  );
}
