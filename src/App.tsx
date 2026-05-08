import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import HomePage from '@/pages/HomePage';
import CarsPage from '@/pages/CarsPage';
import CarDetailPage from '@/pages/CarDetailPage';
import BookingPage from '@/pages/BookingPage';
import BookingConfirmPage from '@/pages/BookingConfirmPage';
import MyBookingsPage from '@/pages/MyBookingsPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="cars" element={<CarsPage />} />
          <Route path="cars/:id" element={<CarDetailPage />} />
          <Route path="booking/:id" element={<BookingPage />} />
          <Route path="booking-confirm" element={<BookingConfirmPage />} />
          <Route path="my-bookings" element={<MyBookingsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
