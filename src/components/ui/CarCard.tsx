import { Link } from 'react-router-dom';
import { Star, Users, Fuel, Settings, MapPin } from 'lucide-react';
import { Car } from '@/types';
import styles from '@/components/ui/CarCard.module.css';

type CarCardProps = {
  car: Car;
};

export default function CarCard({ car }: CarCardProps) {
  return (
    <div className={`${styles.card} ${!car.available ? styles.unavailable : ''}`}>
      <div className={styles.imageWrap}>
        <img src={car.image} alt={car.name} className={styles.image} />
        <span className={`${styles.badge} ${styles[car.category.toLowerCase()]}`}>
          {car.category}
        </span>
        {!car.available && (
          <div className={styles.unavailableOverlay}>Unavailable</div>
        )}
      </div>

      <div className={styles.body}>
        <div className={styles.topRow}>
          <div>
            <p className={styles.brand}>{car.brand}</p>
            <h3 className={styles.name}>{car.name}</h3>
          </div>
          <div className={styles.rating}>
            <Star size={14} fill="currentColor" />
            <span>{car.rating}</span>
            <span className={styles.reviews}>({car.reviews})</span>
          </div>
        </div>

        <div className={styles.specs}>
          <div className={styles.spec}>
            <Users size={14} />
            <span>{car.seats} seats</span>
          </div>
          <div className={styles.spec}>
            <Settings size={14} />
            <span>{car.transmission}</span>
          </div>
          <div className={styles.spec}>
            <Fuel size={14} />
            <span>{car.fuel}</span>
          </div>
        </div>

        <div className={styles.footer}>
          <div className={styles.location}>
            <MapPin size={13} />
            <span>{car.location}</span>
          </div>
          <div className={styles.priceBlock}>
            <span className={styles.price}>${car.pricePerDay}</span>
            <span className={styles.perDay}>/day</span>
          </div>
        </div>

        <Link
          to={car.available ? `/cars/${car.id}` : '#'}
          className={`${styles.btn} ${!car.available ? styles.btnDisabled : ''}`}
        >
          {car.available ? 'View & Book' : 'Not Available'}
        </Link>
      </div>
    </div>
  );
}
