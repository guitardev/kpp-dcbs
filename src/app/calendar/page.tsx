'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Booking } from '@/types';
import { Calendar as CalendarIcon, Clock, ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import { useLanguage } from '@/lib/language-context';

export default function CalendarPage() {
  const { t } = useLanguage();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentDate, setCurrentDate] = useState(new Date());

  useEffect(() => {
    async function fetchBookings() {
      const { data, error } = await supabase
        .from('bookings')
        .select('*, cars (*)')
        .order('start_time', { ascending: true });

      if (error) {
        console.error('Error fetching bookings:', error.message, error.details, error.hint);
      } else {
        setBookings(data || []);
      }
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

  if (loading) return (
    <div className="flex justify-center items-center py-20 text-secondary font-medium">
      <Loader2 className="animate-spin mr-2" />
      <p>{t.cars.loading}</p>
    </div>
  );

  return (
    <div className="space-y-8 py-4">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        <h1 className="text-4xl font-bold tracking-tight flex items-center gap-3">
          <CalendarIcon className="text-primary" size={36} />
          {t.nav.calendar}
        </h1>
        <div className="flex items-center gap-4 bg-card px-4 py-2 border border-border rounded-xl shadow-sm">
          <button onClick={prevMonth} className="p-1 hover:bg-slate-100 rounded-full transition-colors"><ChevronLeft size={24} /></button>
          <h2 className="text-lg font-bold min-w-[160px] text-center">
            {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
          </h2>
          <button onClick={nextMonth} className="p-1 hover:bg-slate-100 rounded-full transition-colors"><ChevronRight size={24} /></button>
        </div>
      </div>

      <div className="card shadow-sm p-0 overflow-hidden">
        {filteredBookings.length > 0 ? (
          <div className="divide-y divide-border">
            {filteredBookings.map((booking) => (
              <div key={booking.id} className="flex gap-6 p-6 items-center hover:bg-slate-50 transition-colors">
                <div className="flex flex-col items-center justify-center min-w-[64px] h-16 bg-blue-50 text-primary rounded-xl">
                  <p className="text-2xl font-bold leading-none">
                    {new Date(booking.start_time).getDate()}
                  </p>
                  <p className="text-[10px] font-bold uppercase tracking-wider mt-1 opacity-70">
                    {new Date(booking.start_time).toLocaleString('default', { weekday: 'short' })}
                  </p>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-lg font-bold text-foreground truncate">{booking.cars?.model}</h4>
                  <p className="text-sm text-secondary font-medium flex items-center gap-2 mt-1">
                    <Clock size={16} className="text-slate-400" /> 
                    {new Date(booking.start_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - {new Date(booking.end_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
                <div className="text-right">
                  <span className={`status-badge text-[10px] px-3 py-1 status-${booking.status.toLowerCase()}`}>
                    {(t.status as any)[booking.status]}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-24 text-center text-secondary font-medium">
            <CalendarIcon size={48} className="mx-auto text-slate-200 mb-4" />
            <p>No bookings scheduled for this month.</p>
          </div>
        )}
      </div>
    </div>
  );
}
