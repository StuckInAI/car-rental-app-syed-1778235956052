import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Car, CheckCircle, XCircle, Clock } from 'lucide-react';
import { getBookings, cancelBooking } from '@/lib/bookingStore';
import { Booking } from '@/types';

export default function MyBookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    setBookings(getBookings().reverse());
  }, []);

  function handleCancel(id: string) {
    if (!confirm('Cancel this booking?')) return;
    cancelBooking(id);
    setBookings(getBookings().reverse());
  }

  return (
    <div style={{ background: 'var(--color-bg)', minHeight: '60vh', padding: '60px 0' }}>
      <div style={{ maxWidth: '860px', margin: '0 auto', padding: '0 24px' }}>
        <h1 style={{
          fontSize: 'var(--font-size-3xl)',
          fontWeight: 800,
          color: 'var(--color-secondary)',
          marginBottom: '8px'
        }}>My Bookings</h1>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: '40px' }}>
          All your past and upcoming rentals
        </p>

        {bookings.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '80px 20px',
            background: 'white',
            borderRadius: 'var(--radius-xl)',
            border: '1px solid var(--color-border)'
          }}>
            <Car size={48} style={{ color: 'var(--color-border)', marginBottom: '16px' }} />
            <h2 style={{ color: 'var(--color-text-muted)', marginBottom: '12px' }}>No bookings yet</h2>
            <Link
              to="/cars"
              style={{
                background: 'var(--color-primary)',
                color: 'white',
                borderRadius: 'var(--radius-lg)',
                padding: '12px 28px',
                fontWeight: 600,
                display: 'inline-block'
              }}
            >
              Browse Cars
            </Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {bookings.map((b) => (
              <div
                key={b.id}
                style={{
                  background: 'white',
                  borderRadius: 'var(--radius-xl)',
                  border: '1px solid var(--color-border)',
                  boxShadow: 'var(--shadow-sm)',
                  overflow: 'hidden',
                  opacity: b.status === 'cancelled' ? 0.7 : 1
                }}
              >
                <div style={{ display: 'flex', gap: '0' }}>
                  <img
                    src={b.carImage}
                    alt={b.carName}
                    style={{ width: '180px', objectFit: 'cover', flexShrink: 0 }}
                  />
                  <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div>
                        <h3 style={{ fontSize: 'var(--font-size-xl)', fontWeight: 700, color: 'var(--color-secondary)', marginBottom: '4px' }}>
                          {b.carName}
                        </h3>
                        <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>ID: {b.id}</span>
                      </div>
                      <StatusBadge status={b.status} />
                    </div>

                    <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)' }}>
                        <Calendar size={14} />
                        <span>{b.pickupDate} → {b.dropoffDate}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)' }}>
                        <MapPin size={14} />
                        <span>{b.pickupLocation}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)' }}>
                        <Clock size={14} />
                        <span>{b.totalDays} day{b.totalDays !== 1 ? 's' : ''}</span>
                      </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                      <span style={{ fontSize: 'var(--font-size-xl)', fontWeight: 800, color: 'var(--color-primary)' }}>
                        ${b.totalPrice}
                      </span>
                      {b.status === 'confirmed' && (
                        <button
                          onClick={() => handleCancel(b.id)}
                          style={{
                            background: 'none',
                            border: '1.5px solid var(--color-danger, #e74c3c)',
                            color: 'var(--color-danger, #e74c3c)',
                            borderRadius: 'var(--radius-lg)',
                            padding: '8px 20px',
                            fontWeight: 600,
                            cursor: 'pointer',
                            fontSize: 'var(--font-size-sm)'
                          }}
                        >
                          Cancel Booking
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: Booking['status'] }) {
  if (status === 'confirmed') {
    return (
      <span style={{
        display: 'inline-flex', alignItems: 'center', gap: '4px',
        background: 'var(--color-success-bg, #e6f9f0)', color: 'var(--color-success, #27ae60)',
        borderRadius: 'var(--radius-full)', padding: '4px 12px',
        fontSize: 'var(--font-size-xs)', fontWeight: 700
      }}>
        <CheckCircle size={13} /> Confirmed
      </span>
    );
  }
  if (status === 'cancelled') {
    return (
      <span style={{
        display: 'inline-flex', alignItems: 'center', gap: '4px',
        background: '#fde8e8', color: '#e74c3c',
        borderRadius: 'var(--radius-full)', padding: '4px 12px',
        fontSize: 'var(--font-size-xs)', fontWeight: 700
      }}>
        <XCircle size={13} /> Cancelled
      </span>
    );
  }
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: '4px',
      background: '#fff3cd', color: '#856404',
      borderRadius: 'var(--radius-full)', padding: '4px 12px',
      fontSize: 'var(--font-size-xs)', fontWeight: 700
    }}>
      <Clock size={13} /> Pending
    </span>
  );
}
