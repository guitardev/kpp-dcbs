'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Booking } from '@/types';
import { Calendar as CalendarIcon, Clock, ChevronLeft, ChevronRight } from 'lucide-react';

export default function CalendarPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentDate, setCurrentDate] = useState(new Date());

  useEffect(() => {
    async function fetchBookings() {
      const { data, error } = await supabase
        .from('bookings')
        .select('*, cars (*)')
        .order('start_time', { ascending: true });

      if (error) console.error(error);
      else setBookings(data || []);
      setLoading(false);
    }

    fetchBookings();
  }, []);

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.setMonth(currentDate.getMonth() + 1)));
  };

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.setMonth(currentDate.getMonth() - 1)));
  };

  const filteredBookings = bookings.filter(booking => {
    const bookingDate = new Date(booking.start_time);
    return bookingDate.getMonth() === currentDate.getMonth() && 
           bookingDate.getFullYear() === currentDate.getFullYear();
  });

  if (loading) return <div style={{ padding: '4rem', textAlign: 'center' }}>Loading calendar...</div>;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <CalendarIcon color="var(--primary)" />
          Availability Calendar
        </h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button onClick={prevMonth} className="btn btn-outline" style={{ padding: '0.5rem' }}><ChevronLeft size={20} /></button>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', minWidth: '150px', textAlign: 'center' }}>
            {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
          </h2>
          <button onClick={nextMonth} className="btn btn-outline" style={{ padding: '0.5rem' }}><ChevronRight size={20} /></button>
        </div>
      </div>

      <div className="card">
        {filteredBookings.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {filteredBookings.map((booking) => (
              <div key={booking.id} style={{ display: 'flex', gap: '1.5rem', padding: '1rem', borderBottom: '1px solid var(--border)', alignItems: 'center' }}>
                <div style={{ textAlign: 'center', minWidth: '60px' }}>
                  <p style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--primary)' }}>
                    {new Date(booking.start_time).getDate()}
                  </p>
                  <p style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--secondary)' }}>
                    {new Date(booking.start_time).toLocaleString('default', { weekday: 'short' })}
                  </p>
                </div>
                <div style={{ flex: 1 }}>
                  <h4 style={{ fontWeight: 'bold' }}>{booking.cars?.model}</h4>
                  <p style={{ fontSize: '0.875rem', color: 'var(--secondary)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <Clock size={14} /> {new Date(booking.start_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - {new Date(booking.end_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span className={`status-badge status-${booking.status.toLowerCase()}`}>{booking.status}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--secondary)' }}>
            No bookings scheduled for this month.
          </div>
        )}
      </div>
    </div>
  );
}
