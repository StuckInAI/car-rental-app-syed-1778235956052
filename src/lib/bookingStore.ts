import { Booking } from '@/types';

const STORAGE_KEY = 'driveeasy_bookings';

export function getBookings(): Booking[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as Booking[];
  } catch {
    return [];
  }
}

export function saveBooking(booking: Booking): void {
  const bookings = getBookings();
  bookings.push(booking);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
}

export function cancelBooking(id: string): void {
  const bookings = getBookings();
  const updated = bookings.map((b) =>
    b.id === id ? { ...b, status: 'cancelled' as const } : b
  );
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
}
