import { useState } from 'react';
import { useParams, useSearchParams, useNavigate, Link } from 'react-router-dom';
import { ChevronLeft, Car, Calendar, MapPin, User, Mail, Phone } from 'lucide-react';
import { CARS } from '@/lib/data';
import { saveBooking } from '@/lib/bookingStore';
import { Booking } from '@/types';
import styles from '@/pages/BookingPage.module.css';

export default function BookingPage() {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const car = CARS.find((c) => c.id === id);
  const pickupDate = searchParams.get('pickup') || '';
  const dropoffDate = searchParams.get('dropoff') || '';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState(car ? car.location : '');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  if (!car) {
    return (
      <div className={styles.notFound}>
        <h2>Car not found</h2>
        <Link to="/cars">Back to Cars</Link>
      </div>
    );
  }

  function calcDays(): number {
    if (!pickupDate || !dropoffDate) return 0;
    const diff = new Date(dropoffDate).getTime() - new Date(pickupDate).getTime();
    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  }

  const days = calcDays();
  const subtotal = days * car.pricePerDay;
  const tax = Math.round(subtotal * 0.1);
  const total = subtotal + tax;

  function validate(): boolean {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = 'Full name is required';
    if (!email.trim() || !/^[^@]+@[^@]+\.[^@]+$/.test(email))
      errs.email = 'Valid email is required';
    if (!phone.trim() || phone.length < 7) errs.phone = 'Valid phone number is required';
    if (!location) errs.location = 'Please select a pickup location';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleSubmit() {
    if (!validate()) return;
    setSubmitting(true);
    const booking: Booking = {
      id: `B${Date.now()}`,
      carId: car.id,
      carName: car.name,
      carImage: car.image,
      pickupLocation: location,
      dropoffLocation: location,
      pickupDate,
      dropoffDate,
      totalDays: days,
      totalPrice: total,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
      customerName: name,
      customerEmail: email,
      customerPhone: phone,
    };
    saveBooking(booking);
    setTimeout(() => {
      navigate('/booking-confirm', { state: { booking } });
    }, 600);
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <button className={styles.back} onClick={() => navigate(-1)}>
          <ChevronLeft size={18} /> Back
        </button>

        <h1 className={styles.title}>Complete Your Booking</h1>

        <div className={styles.layout}>
          {/* Form */}
          <div className={styles.formSection}>
            <div className={styles.formCard}>
              <h2 className={styles.sectionTitle}>
                <User size={20} /> Personal Details
              </h2>

              <div className={styles.formGrid}>
                <div className={styles.field}>
                  <label>Full Name *</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    value={name}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.value)}
                    className={errors.name ? styles.inputError : ''}
                  />
                  {errors.name && <span className={styles.errMsg}>{errors.name}</span>}
                </div>

                <div className={styles.field}>
                  <label>Email Address *</label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    value={email}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                    className={errors.email ? styles.inputError : ''}
                  />
                  {errors.email && <span className={styles.errMsg}>{errors.email}</span>}
                </div>

                <div className={styles.field}>
                  <label>Phone Number *</label>
                  <input
                    type="tel"
                    placeholder="+1 555 000 0000"
                    value={phone}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPhone(e.target.value)}
                    className={errors.phone ? styles.inputError : ''}
                  />
                  {errors.phone && <span className={styles.errMsg}>{errors.phone}</span>}
                </div>

                <div className={styles.field}>
                  <label>Pickup Location *</label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setLocation(e.target.value)}
                    className={errors.location ? styles.inputError : ''}
                  />
                  {errors.location && <span className={styles.errMsg}>{errors.location}</span>}
                </div>
              </div>
            </div>

            <div className={styles.formCard}>
              <h2 className={styles.sectionTitle}>
                <Calendar size={20} /> Rental Dates
              </h2>
              <div className={styles.datesDisplay}>
                <div className={styles.dateItem}>
                  <MapPin size={16} />
                  <div>
                    <span className={styles.dateLabel}>Pick-up</span>
                    <strong>{pickupDate || '—'}</strong>
                  </div>
                </div>
                <div className={styles.dateSep}>→</div>
                <div className={styles.dateItem}>
                  <MapPin size={16} />
                  <div>
                    <span className={styles.dateLabel}>Drop-off</span>
                    <strong>{dropoffDate || '—'}</strong>
                  </div>
                </div>
                <div className={styles.daysChip}>{days} day{days !== 1 ? 's' : ''}</div>
              </div>
            </div>

            <div className={styles.termsBox}>
              <p>By confirming this booking, you agree to our <a href="#">Terms & Conditions</a> and <a href="#">Cancellation Policy</a>.</p>
            </div>

            <button
              className={styles.submitBtn}
              onClick={handleSubmit}
              disabled={submitting}
            >
              {submitting ? 'Processing...' : `Confirm Booking — $${total}`}
            </button>
          </div>

          {/* Summary */}
          <div className={styles.summarySection}>
            <div className={styles.summaryCard}>
              <h3 className={styles.summaryTitle}>Booking Summary</h3>

              <div className={styles.carPreview}>
                <img src={car.image} alt={car.name} className={styles.carImg} />
                <div className={styles.carMeta}>
                  <div className={styles.carBrand}>{car.brand}</div>
                  <div className={styles.carModelName}>{car.name}</div>
                  <div className={styles.carCat}>{car.category} · {car.year}</div>
                </div>
              </div>

              <div className={styles.summaryDetails}>
                <div className={styles.sumRow}>
                  <span><Car size={14} /> {car.name}</span>
                </div>
                <div className={styles.sumRow}>
                  <span><Calendar size={14} /> {days} days</span>
                  <span>${car.pricePerDay}/day</span>
                </div>
                <div className={styles.sumRow}>
                  <span>Subtotal</span>
                  <span>${subtotal}</span>
                </div>
                <div className={styles.sumRow}>
                  <span>Tax (10%)</span>
                  <span>${tax}</span>
                </div>
                <div className={`${styles.sumRow} ${styles.totalRow}`}>
                  <strong>Total</strong>
                  <strong>${total}</strong>
                </div>
              </div>

              <div className={styles.contactInfo}>
                <div><Mail size={14} /> {email || 'Your email'}</div>
                <div><Phone size={14} /> {phone || 'Your phone'}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
