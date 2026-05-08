import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  Star,
  Users,
  Fuel,
  Settings,
  MapPin,
  Shield,
  Check,
  ChevronLeft,
  Calendar,
} from 'lucide-react';
import { CARS } from '@/lib/data';
import styles from '@/pages/CarDetailPage.module.css';

export default function CarDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const car = CARS.find((c) => c.id === id);
  const [pickupDate, setPickupDate] = useState('');
  const [dropoffDate, setDropoffDate] = useState('');

  if (!car) {
    return (
      <div className={styles.notFound}>
        <h2>Car not found</h2>
        <Link to="/cars">Back to Cars</Link>
      </div>
    );
  }

  const today = new Date().toISOString().split('T')[0];

  function calcDays(): number {
    if (!pickupDate || !dropoffDate) return 0;
    const diff = new Date(dropoffDate).getTime() - new Date(pickupDate).getTime();
    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  }

  const days = calcDays();
  const total = days * car.pricePerDay;

  function handleBook() {
    if (!pickupDate || !dropoffDate || days < 1) return;
    const params = new URLSearchParams({
      pickup: pickupDate,
      dropoff: dropoffDate,
    });
    navigate(`/booking/${car.id}?${params.toString()}`);
  }

  const related = CARS.filter((c) => c.id !== car.id && c.category === car.category).slice(0, 3);

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <button className={styles.back} onClick={() => navigate(-1)}>
          <ChevronLeft size={18} /> Back to results
        </button>

        <div className={styles.mainGrid}>
          {/* Left: image + specs */}
          <div className={styles.left}>
            <div className={styles.imageWrap}>
              <img src={car.image} alt={car.name} className={styles.image} />
              <span className={styles.categoryBadge}>{car.category}</span>
              {!car.available && (
                <div className={styles.unavailableOverlay}>Currently Unavailable</div>
              )}
            </div>

            <div className={styles.infoCard}>
              <div className={styles.carHeader}>
                <div>
                  <p className={styles.brand}>{car.brand} • {car.year}</p>
                  <h1 className={styles.carName}>{car.name}</h1>
                </div>
                <div className={styles.ratingBlock}>
                  <div className={styles.ratingRow}>
                    <Star size={18} fill="currentColor" />
                    <span className={styles.ratingNum}>{car.rating}</span>
                  </div>
                  <span className={styles.ratingCount}>{car.reviews} reviews</span>
                </div>
              </div>

              <div className={styles.specsGrid}>
                <div className={styles.specItem}>
                  <Users size={20} />
                  <div>
                    <span className={styles.specLabel}>Seats</span>
                    <span className={styles.specValue}>{car.seats} People</span>
                  </div>
                </div>
                <div className={styles.specItem}>
                  <Settings size={20} />
                  <div>
                    <span className={styles.specLabel}>Transmission</span>
                    <span className={styles.specValue}>{car.transmission}</span>
                  </div>
                </div>
                <div className={styles.specItem}>
                  <Fuel size={20} />
                  <div>
                    <span className={styles.specLabel}>Fuel</span>
                    <span className={styles.specValue}>{car.fuel}</span>
                  </div>
                </div>
                <div className={styles.specItem}>
                  <MapPin size={20} />
                  <div>
                    <span className={styles.specLabel}>Location</span>
                    <span className={styles.specValue}>{car.location}</span>
                  </div>
                </div>
              </div>

              <div className={styles.features}>
                <h3>Features & Amenities</h3>
                <div className={styles.featuresList}>
                  {car.features.map((feat) => (
                    <div key={feat} className={styles.featureItem}>
                      <Check size={14} />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className={styles.policies}>
                <div className={styles.policy}>
                  <Shield size={16} />
                  <span>Fully insured & roadside assistance included</span>
                </div>
                <div className={styles.policy}>
                  <Calendar size={16} />
                  <span>Free cancellation up to 24 hours before pickup</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: booking widget */}
          <div className={styles.right}>
            <div className={styles.bookingCard}>
              <div className={styles.priceRow}>
                <span className={styles.price}>${car.pricePerDay}</span>
                <span className={styles.perDay}>/day</span>
              </div>

              <div className={styles.dateGroup}>
                <label>Pick-up Date</label>
                <input
                  type="date"
                  className={styles.dateInput}
                  min={today}
                  value={pickupDate}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPickupDate(e.target.value)}
                />
              </div>
              <div className={styles.dateGroup}>
                <label>Drop-off Date</label>
                <input
                  type="date"
                  className={styles.dateInput}
                  min={pickupDate || today}
                  value={dropoffDate}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDropoffDate(e.target.value)}
                />
              </div>

              {days > 0 && (
                <div className={styles.summary}>
                  <div className={styles.summaryRow}>
                    <span>${car.pricePerDay} × {days} days</span>
                    <span>${total}</span>
                  </div>
                  <div className={styles.summaryRow}>
                    <span>Insurance</span>
                    <span>Included</span>
                  </div>
                  <div className={`${styles.summaryRow} ${styles.totalRow}`}>
                    <strong>Total</strong>
                    <strong>${total}</strong>
                  </div>
                </div>
              )}

              <button
                className={styles.bookBtn}
                onClick={handleBook}
                disabled={!car.available || days < 1}
              >
                {!car.available
                  ? 'Not Available'
                  : days < 1
                  ? 'Select Dates'
                  : 'Book Now'}
              </button>

              {!car.available && (
                <p className={styles.unavailableNote}>This car is currently unavailable for booking.</p>
              )}
            </div>
          </div>
        </div>

        {/* Related cars */}
        {related.length > 0 && (
          <div className={styles.related}>
            <h2>Similar Cars You May Like</h2>
            <div className={styles.relatedGrid}>
              {related.map((rc) => (
                <Link key={rc.id} to={`/cars/${rc.id}`} className={styles.relatedCard}>
                  <img src={rc.image} alt={rc.name} />
                  <div className={styles.relatedInfo}>
                    <strong>{rc.name}</strong>
                    <span>${rc.pricePerDay}/day</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
