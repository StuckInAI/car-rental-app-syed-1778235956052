import { useLocation, Link, useNavigate } from 'react-router-dom';
import { CheckCircle, Calendar, MapPin, Car, User, Mail, Phone } from 'lucide-react';
import { Booking } from '@/types';

export default function BookingConfirmPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const booking = location.state?.booking as Booking | undefined;

  if (!booking) {
    return (
      <div style={{ textAlign: 'center', padding: '80px 20px' }}>
        <h2>No booking found</h2>
        <Link to="/cars" style={{ color: 'var(--color-primary)' }}>Browse Cars</Link>
      </div>
    );
  }

  return (
    <div style={{ background: 'var(--color-bg)', minHeight: '60vh', padding: '60px 0' }}>
      <div style={{ maxWidth: '640px', margin: '0 auto', padding: '0 24px' }}>
        <div style={{
          background: 'white',
          borderRadius: 'var(--radius-xl)',
          padding: '48px',
          boxShadow: 'var(--shadow-lg)',
          border: '1px solid var(--color-border)',
          textAlign: 'center'
        }}>
          <div style={{ color: 'var(--color-primary)', marginBottom: '24px' }}>
            <CheckCircle size={64} strokeWidth={1.5} />
          </div>
          <h1 style={{ fontSize: 'var(--font-size-3xl)', fontWeight: 800, color: 'var(--color-secondary)', marginBottom: '8px' }}>
            Booking Confirmed!
          </h1>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: '32px' }}>
            Your booking ID is <strong style={{ color: 'var(--color-secondary)' }}>{booking.id}</strong>
          </p>

          <div style={{
            background: 'var(--color-bg)',
            borderRadius: 'var(--radius-lg)',
            padding: '24px',
            textAlign: 'left',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            marginBottom: '32px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <img src={booking.carImage} alt={booking.carName}
                style={{ width: '80px', height: '56px', objectFit: 'cover', borderRadius: 'var(--radius-md)' }} />
              <div>
                <div style={{ fontWeight: 700, color: 'var(--color-secondary)' }}>{booking.carName}</div>
                <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)' }}>
                  {booking.totalDays} day{booking.totalDays !== 1 ? 's' : ''} rental
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                <Calendar size={16} style={{ color: 'var(--color-text-muted)', marginTop: 2 }} />
                <div>
                  <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Pick-up</div>
                  <div style={{ fontWeight: 600, fontSize: 'var(--font-size-sm)' }}>{booking.pickupDate}</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                <Calendar size={16} style={{ color: 'var(--color-text-muted)', marginTop: 2 }} />
                <div>
                  <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Drop-off</div>
                  <div style={{ fontWeight: 600, fontSize: 'var(--font-size-sm)' }}>{booking.dropoffDate}</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                <MapPin size={16} style={{ color: 'var(--color-text-muted)', marginTop: 2 }} />
                <div>
                  <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Location</div>
                  <div style={{ fontWeight: 600, fontSize: 'var(--font-size-sm)' }}>{booking.pickupLocation}</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                <Car size={16} style={{ color: 'var(--color-text-muted)', marginTop: 2 }} />
                <div>
                  <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Total</div>
                  <div style={{ fontWeight: 700, fontSize: 'var(--font-size-sm)', color: 'var(--color-primary)' }}>${booking.totalPrice}</div>
                </div>
              </div>
            </div>

            <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '12px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)' }}>
                <User size={14} /> {booking.customerName}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)' }}>
                <Mail size={14} /> {booking.customerEmail}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)' }}>
                <Phone size={14} /> {booking.customerPhone}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
            <button
              onClick={() => navigate('/my-bookings')}
              style={{
                background: 'var(--color-primary)',
                color: 'white',
                border: 'none',
                borderRadius: 'var(--radius-lg)',
                padding: '12px 28px',
                fontWeight: 700,
                cursor: 'pointer',
                fontSize: 'var(--font-size-base)'
              }}
            >
              View My Bookings
            </button>
            <Link
              to="/cars"
              style={{
                background: 'var(--color-bg)',
                color: 'var(--color-secondary)',
                border: '1.5px solid var(--color-border)',
                borderRadius: 'var(--radius-lg)',
                padding: '12px 28px',
                fontWeight: 600,
                fontSize: 'var(--font-size-base)',
                display: 'inline-flex',
                alignItems: 'center'
              }}
            >
              Browse More Cars
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
