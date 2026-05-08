import { Link } from 'react-router-dom';
import { Car, MapPin, Phone, Mail, Facebook, Twitter, Instagram } from 'lucide-react';
import styles from '@/components/layout/Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <div className={styles.logo}>
            <Car size={28} />
            <span>DriveEasy</span>
          </div>
          <p className={styles.tagline}>
            Your trusted partner for premium car rentals across the USA. Drive easy, live better.
          </p>
          <div className={styles.socials}>
            <a href="#" aria-label="Facebook"><Facebook size={18} /></a>
            <a href="#" aria-label="Twitter"><Twitter size={18} /></a>
            <a href="#" aria-label="Instagram"><Instagram size={18} /></a>
          </div>
        </div>

        <div className={styles.col}>
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/cars">Browse Cars</Link>
          <Link to="/my-bookings">My Bookings</Link>
        </div>

        <div className={styles.col}>
          <h4>Categories</h4>
          <Link to="/cars?category=Economy">Economy</Link>
          <Link to="/cars?category=SUV">SUV</Link>
          <Link to="/cars?category=Luxury">Luxury</Link>
          <Link to="/cars?category=Sports">Sports</Link>
          <Link to="/cars?category=Van">Van</Link>
        </div>

        <div className={styles.col}>
          <h4>Contact</h4>
          <span><MapPin size={14} /> 123 Auto Drive, NYC</span>
          <span><Phone size={14} /> +1 800 555 1234</span>
          <span><Mail size={14} /> hello@driveeasy.com</span>
        </div>
      </div>

      <div className={styles.bottom}>
        <p>&copy; {new Date().getFullYear()} DriveEasy. All rights reserved.</p>
      </div>
    </footer>
  );
}
