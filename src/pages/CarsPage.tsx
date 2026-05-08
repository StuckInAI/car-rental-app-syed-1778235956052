import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal } from 'lucide-react';
import { CARS, LOCATIONS } from '@/lib/data';
import CarCard from '@/components/ui/CarCard';
import SearchBar from '@/components/ui/SearchBar';
import { Car } from '@/types';
import styles from '@/pages/CarsPage.module.css';

const CATEGORIES = ['Economy', 'SUV', 'Luxury', 'Sports', 'Van'];
const TRANSMISSIONS = ['Automatic', 'Manual'];
const FUELS = ['Petrol', 'Diesel', 'Electric', 'Hybrid'];
const MAX_PRICE = 250;

export default function CarsPage() {
  const [searchParams] = useSearchParams();
  const [cars, setCars] = useState<Car[]>(CARS);
  const [categories, setCategories] = useState<string[]>([]);
  const [transmissions, setTransmissions] = useState<string[]>([]);
  const [fuels, setFuels] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE);
  const [location, setLocation] = useState(searchParams.get('location') || '');
  const [sort, setSort] = useState('default');
  const [showFilters, setShowFilters] = useState(false);

  const initialPickup = searchParams.get('pickup') || '';
  const initialDropoff = searchParams.get('dropoff') || '';

  useEffect(() => {
    applyFilters();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categories, transmissions, fuels, maxPrice, location, sort]);

  function toggle(arr: string[], val: string, set: (v: string[]) => void) {
    set(arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val]);
  }

  function applyFilters() {
    let result = [...CARS];
    if (categories.length) result = result.filter((c) => categories.includes(c.category));
    if (transmissions.length) result = result.filter((c) => transmissions.includes(c.transmission));
    if (fuels.length) result = result.filter((c) => fuels.includes(c.fuel));
    result = result.filter((c) => c.pricePerDay <= maxPrice);
    if (location) result = result.filter((c) => c.location === location);

    if (sort === 'price-asc') result.sort((a, b) => a.pricePerDay - b.pricePerDay);
    else if (sort === 'price-desc') result.sort((a, b) => b.pricePerDay - a.pricePerDay);
    else if (sort === 'rating') result.sort((a, b) => b.rating - a.rating);

    setCars(result);
  }

  function resetFilters() {
    setCategories([]);
    setTransmissions([]);
    setFuels([]);
    setMaxPrice(MAX_PRICE);
    setLocation('');
    setSort('default');
    setCars(CARS);
  }

  const catParam = searchParams.get('category');

  useEffect(() => {
    if (catParam) setCategories([catParam]);
  }, [catParam]);

  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <div className={styles.heroContainer}>
          <h1 className={styles.heroTitle}>Find Your Perfect Ride</h1>
          <p className={styles.heroSub}>Search from our wide selection of vehicles</p>
          <SearchBar
            compact
            initialLocation={location}
            initialPickup={initialPickup}
            initialDropoff={initialDropoff}
          />
        </div>
      </div>

      <div className={styles.container}>
        <div className={styles.toolbar}>
          <p className={styles.count}>
            Showing <strong>{cars.length}</strong> of {CARS.length} cars
          </p>
          <div className={styles.controls}>
            <button
              className={styles.filterToggle}
              onClick={() => setShowFilters(!showFilters)}
            >
              <SlidersHorizontal size={16} /> Filters
            </button>
            <select
              className={styles.sortSelect}
              value={sort}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setSort(e.target.value)}
            >
              <option value="default">Sort: Default</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        <div className={styles.layout}>
          <aside className={`${styles.sidebar} ${showFilters ? styles.sidebarVisible : ''}`}>
            <div className={styles.filterSection}>
              <h4>Category</h4>
              <div className={styles.filterChips}>
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    className={`${styles.chip} ${categories.includes(cat) ? styles.chipActive : ''}`}
                    onClick={() => toggle(categories, cat, setCategories)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.filterSection}>
              <h4>Transmission</h4>
              <div className={styles.filterChips}>
                {TRANSMISSIONS.map((t) => (
                  <button
                    key={t}
                    className={`${styles.chip} ${transmissions.includes(t) ? styles.chipActive : ''}`}
                    onClick={() => toggle(transmissions, t, setTransmissions)}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.filterSection}>
              <h4>Fuel Type</h4>
              <div className={styles.filterChips}>
                {FUELS.map((f) => (
                  <button
                    key={f}
                    className={`${styles.chip} ${fuels.includes(f) ? styles.chipActive : ''}`}
                    onClick={() => toggle(fuels, f, setFuels)}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.filterSection}>
              <h4>Location</h4>
              <div className={styles.filterChips}>
                {LOCATIONS.map((loc) => (
                  <button
                    key={loc}
                    className={`${styles.chip} ${location === loc ? styles.chipActive : ''}`}
                    onClick={() => setLocation(location === loc ? '' : loc)}
                  >
                    {loc}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.filterSection}>
              <h4>Max Price / Day</h4>
              <div className={styles.priceRange}>
                <span>Up to ${maxPrice}/day</span>
                <input
                  type="range"
                  min={30}
                  max={MAX_PRICE}
                  value={maxPrice}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setMaxPrice(Number(e.target.value))}
                />
              </div>
            </div>

            <div className={styles.sidebarActions}>
              <button className={styles.applyBtn} onClick={applyFilters}>Apply Filters</button>
              <button className={styles.resetBtn} onClick={resetFilters}>Reset All</button>
            </div>
          </aside>

          <main className={styles.main}>
            {cars.length === 0 ? (
              <div className={styles.empty}>
                <h3>No cars match your filters</h3>
                <p>Try adjusting your search criteria</p>
                <button className={styles.applyBtn} onClick={resetFilters}>Clear Filters</button>
              </div>
            ) : (
              <div className={styles.grid}>
                {cars.map((car) => (
                  <CarCard key={car.id} car={car} />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
