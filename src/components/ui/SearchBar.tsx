import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Calendar, Search } from 'lucide-react';
import { LOCATIONS } from '@/lib/data';
import styles from '@/components/ui/SearchBar.module.css';

type SearchBarProps = {
  compact?: boolean;
  initialLocation?: string;
  initialPickup?: string;
  initialDropoff?: string;
};

export default function SearchBar({
  compact = false,
  initialLocation = '',
  initialPickup = '',
  initialDropoff = '',
}: SearchBarProps) {
  const navigate = useNavigate();
  const [location, setLocation] = useState(initialLocation);
  const [pickup, setPickup] = useState(initialPickup);
  const [dropoff, setDropoff] = useState(initialDropoff);

  const today = new Date().toISOString().split('T')[0];

  function handleSearch() {
    const params = new URLSearchParams();
    if (location) params.set('location', location);
    if (pickup) params.set('pickup', pickup);
    if (dropoff) params.set('dropoff', dropoff);
    navigate(`/cars?${params.toString()}`);
  }

  return (
    <div className={`${styles.wrap} ${compact ? styles.compact : ''}`}>
      <div className={styles.field}>
        <label className={styles.label}>
          <MapPin size={14} /> Pick-up Location
        </label>
        <select
          className={styles.input}
          value={location}
          onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setLocation(e.target.value)}
        >
          <option value="">Any location</option>
          {LOCATIONS.map((loc) => (
            <option key={loc} value={loc}>{loc}</option>
          ))}
        </select>
      </div>

      <div className={styles.divider} />

      <div className={styles.field}>
        <label className={styles.label}>
          <Calendar size={14} /> Pick-up Date
        </label>
        <input
          type="date"
          className={styles.input}
          min={today}
          value={pickup}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPickup(e.target.value)}
        />
      </div>

      <div className={styles.divider} />

      <div className={styles.field}>
        <label className={styles.label}>
          <Calendar size={14} /> Drop-off Date
        </label>
        <input
          type="date"
          className={styles.input}
          min={pickup || today}
          value={dropoff}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDropoff(e.target.value)}
        />
      </div>

      <button className={styles.searchBtn} onClick={handleSearch}>
        <Search size={18} />
        <span>Search Cars</span>
      </button>
    </div>
  );
}
