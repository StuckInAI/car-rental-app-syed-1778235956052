import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, ChevronRight, Search, Shield, Clock, ThumbsUp, Car as CarIcon } from 'lucide-react';
import { CARS } from '@/lib/data';
import CarCard from '@/components/ui/CarCard';
import SearchBar from '@/components/ui/SearchBar';
import styles from '@/pages/HomePage.module.css';

const CATEGORIES = [
  { name: 'Economy', img: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?w=400&q=70' },
  { name: 'SUV', img: 'https://images.unsplash.com/photo-1581540222194-0def2dda95b8?w=400&q=70' },
  { name: 'Luxury', img: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400&q=70' },
  { name: 'Sports', img: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400&q=70' },
  { name: 'Van', img: 'https://images.unsplash.com/photo-1612363148900-5dc5e8cb14e2?w=400&q=70' },
];

const TESTIMONIALS = [
  {
    name: 'Sarah Johnson',
    role: 'Business Traveler',
    text: 'DriveEasy made my business trip seamless. The BMW was immaculate and the booking process was effortless.',
    rating: 5,
    avatar: 'https://i.pravatar.cc/100?img=47',
  },
  {
    name: 'Mike Torres',
    role: 'Family Vacation',
    text: 'Rented the RAV4 for a family road trip. Spacious, clean and great value. Will definitely use again!',
    rating: 5,
    avatar: 'https://i.pravatar.cc/100?img=12',
  },
  {
    name: 'Emily Chen',
    role: 'Weekend Explorer',
    text: 'The Porsche 911 was an absolute dream. Top-notch service from start to finish. Highly recommended.',
    rating: 5,
    avatar: 'https://i.pravatar.cc/100?img=23',
  },
];

const HOW_IT_WORKS = [
  { icon: <Search size={28} />, step: '01', title: 'Search & Filter', desc: 'Browse our fleet by location, date, category and budget.' },
  { icon: <CarIcon size={28} />, step: '02', title: 'Pick Your Car', desc: 'Compare specs, features and pricing to find your perfect match.' },
  { icon: <Shield size={28} />, step: '03', title: 'Book Securely', desc: 'Complete your booking with our safe and easy checkout.' },
  { icon: <ThumbsUp size={28} />, step: '04', title: 'Enjoy the Ride', desc: 'Pick up your car and hit the road with confidence.' },
];

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const featuredCars = activeCategory
    ? CARS.filter((c) => c.category === activeCategory && c.available).slice(0, 6)
    : CARS.filter((c) => c.available).slice(0, 6);

  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay} />
        <img
          className={styles.heroBg}
          src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=1600&q=80"
          alt=""
          aria-hidden
        />
        <div className={styles.heroContent}>
          <div className={styles.heroEyebrow}>
            <Star size={14} fill="currentColor" /> Rated #1 Car Rental Platform
          </div>
          <h1 className={styles.heroTitle}>
            Drive Your <span>Dream Car</span><br />Anywhere, Anytime
          </h1>
          <p className={styles.heroSub}>
            Premium vehicles at unbeatable prices. Book in minutes, drive in style.
          </p>
          <div className={styles.searchWrap}>
            <SearchBar />
          </div>
          <div className={styles.heroStats}>
            <div className={styles.stat}>
              <span className={styles.statNum}>500+</span>
              <span className={styles.statLabel}>Vehicles Available</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNum}>50K+</span>
              <span className={styles.statLabel}>Happy Customers</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNum}>4.9★</span>
              <span className={styles.statLabel}>Average Rating</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNum}>24/7</span>
              <span className={styles.statLabel}>Customer Support</span>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHead}>
            <span className={styles.sectionEyebrow}>Browse by Type</span>
            <h2 className={styles.sectionTitle}>Find the Right Vehicle</h2>
            <p className={styles.sectionSub}>From budget-friendly economy cars to premium luxury rides</p>
          </div>
          <div className={styles.catGrid}>
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.name}
                to={`/cars?category=${cat.name}`}
                className={`${styles.catCard} ${activeCategory === cat.name ? styles.active : ''}`}
                onClick={() => setActiveCategory(cat.name === activeCategory ? null : cat.name)}
              >
                <img src={cat.img} alt={cat.name} className={styles.catImg} />
                <div className={styles.catInfo}>
                  <div className={styles.catName}>{cat.name}</div>
                  <div className={styles.catCount}>
                    {CARS.filter((c) => c.category === cat.name).length} cars
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Cars */}
      <section className={`${styles.section} ${styles.sectionAlt}`}>
        <div className={styles.container}>
          <div className={styles.sectionHead}>
            <span className={styles.sectionEyebrow}>Top Picks</span>
            <h2 className={styles.sectionTitle}>
              {activeCategory ? `${activeCategory} Cars` : 'Featured Vehicles'}
            </h2>
            <p className={styles.sectionSub}>Hand-picked for quality, comfort and value</p>
          </div>
          <div className={styles.carsGrid}>
            {featuredCars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
          <div className={styles.centerBtn}>
            <Link to="/cars" className={styles.outlineBtn}>
              View All Cars <ChevronRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHead}>
            <span className={styles.sectionEyebrow}>Simple Process</span>
            <h2 className={styles.sectionTitle}>How It Works</h2>
            <p className={styles.sectionSub}>Rent a car in just a few simple steps</p>
          </div>
          <div className={styles.stepsGrid}>
            {HOW_IT_WORKS.map((s) => (
              <div key={s.step} className={styles.step}>
                <div className={styles.stepIcon}>{s.icon}</div>
                <div className={styles.stepNum}>Step {s.step}</div>
                <div className={styles.stepTitle}>{s.title}</div>
                <p className={styles.stepDesc}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className={`${styles.section} ${styles.sectionAlt}`}>
        <div className={styles.container}>
          <div className={styles.sectionHead}>
            <span className={styles.sectionEyebrow}>Customer Love</span>
            <h2 className={styles.sectionTitle}>What Our Customers Say</h2>
          </div>
          <div className={styles.testiGrid}>
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className={styles.testiCard}>
                <div className={styles.stars}>
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className={styles.testiText}>"{t.text}"</p>
                <div className={styles.testiAuthor}>
                  <img src={t.avatar} alt={t.name} className={styles.testiAvatar} />
                  <div>
                    <div className={styles.testiName}>{t.name}</div>
                    <div className={styles.testiRole}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.ctaBanner}>
        <div className={styles.container}>
          <h2 className={styles.ctaTitle}>Ready to <span>Hit the Road?</span></h2>
          <p className={styles.ctaSub}>Book your car today and get 10% off your first rental.</p>
          <Link to="/cars" className={styles.ctaBtn}>
            <Clock size={20} /> Book Now
          </Link>
        </div>
      </section>
    </div>
  );
}
