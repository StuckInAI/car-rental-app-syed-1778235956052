export type Car = {
  id: string;
  name: string;
  brand: string;
  model: string;
  year: number;
  category: 'Economy' | 'SUV' | 'Luxury' | 'Van' | 'Sports';
  seats: number;
  transmission: 'Automatic' | 'Manual';
  fuel: 'Petrol' | 'Diesel' | 'Electric' | 'Hybrid';
  pricePerDay: number;
  image: string;
  color: string;
  mileage: number;
  rating: number;
  reviews: number;
  features: string[];
  available: boolean;
  location: string;
};

export type Booking = {
  id: string;
  carId: string;
  carName: string;
  carImage: string;
  pickupLocation: string;
  dropoffLocation: string;
  pickupDate: string;
  dropoffDate: string;
  totalDays: number;
  totalPrice: number;
  status: 'confirmed' | 'pending' | 'cancelled' | 'completed';
  createdAt: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
};

export type SearchFilters = {
  location: string;
  pickupDate: string;
  dropoffDate: string;
  category: string;
  transmission: string;
  fuel: string;
  minPrice: number;
  maxPrice: number;
};
