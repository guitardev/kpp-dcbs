'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { Car } from '@/types';
import { Calendar, Clock, MapPin, Send, Loader2 } from 'lucide-react';
import { useLanguage } from '@/lib/language-context';

function BookingForm() {
  const { t } = useLanguage();
  const searchParams = useSearchParams();
  const router = useRouter();
  const carId = searchParams.get('carId');

  const [car, setCar] = useState<Car | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    startTime: '',
    endTime: '',
    purpose: '',
  });

  useEffect(() => {
    if (!carId) {
      router.push('/cars');
      return;
    }

    async function fetchCar() {
      const { data, error } = await supabase
        .from('cars')
        .select('*')
        .eq('id', carId)
        .single();

      if (error || !data) {
        console.error('Error fetching car:', error);
        router.push('/cars');
      } else {
        setCar(data);
      }
      setLoading(false);
    }

    fetchCar();
  }, [carId, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    const { data: userData } = await supabase.auth.getUser();
    if (!userData.user) {
      alert('Please login to book a car.');
      router.push('/login');
      return;
    }

    const { error } = await supabase
      .from('bookings')
      .insert({
        car_id: carId,
        user_id: userData.user.id,
        start_time: formData.startTime,
        end_time: formData.endTime,
        purpose: formData.purpose,
        status: 'Pending'
      });

    if (error) {
      alert('Error creating booking: ' + error.message);
    } else {
      alert(t.booking.success);
      router.push('/dashboard');
    }
    setSubmitting(false);
  };

  if (loading) return (
    <div className="flex justify-center items-center py-20 text-secondary font-medium">
      <p>{t.cars.loading}</p>
    </div>
  );
  
  if (!car) return <p>Car not found.</p>;

  return (
    <div className="max-w-xl mx-auto py-8">
      <h1 className="text-4xl font-bold tracking-tight mb-8">{t.booking.title}</h1>
      
      <div className="card mb-8">
        <div className="flex gap-4 items-center">
          <div className="w-20 h-20 bg-slate-100 rounded flex items-center justify-center overflow-hidden shrink-0">
            {car.image_url ? (
              <img src={car.image_url} alt={car.model} className="w-full h-full object-cover" />
            ) : (
              <Clock size={48} className="text-slate-300" />
            )}
          </div>
          <div>
            <h3 className="text-xl font-bold">{car.model}</h3>
            <p className="text-secondary font-medium">{car.plate_number}</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="card space-y-6">
        <div className="space-y-2">
          <label htmlFor="startTime" className="text-sm font-semibold text-foreground flex items-center gap-2">
            <Calendar size={16} className="text-primary" /> {t.booking.startDate}
          </label>
          <input 
            type="datetime-local" 
            id="startTime" 
            required 
            className="input-field"
            value={formData.startTime}
            onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="endTime" className="text-sm font-semibold text-foreground flex items-center gap-2">
             <Calendar size={16} className="text-primary" /> {t.booking.endDate}
          </label>
          <input 
            type="datetime-local" 
            id="endTime" 
            required 
            className="input-field"
            value={formData.endTime}
            onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="purpose" className="text-sm font-semibold text-foreground flex items-center gap-2">
            <MapPin size={16} className="text-primary" /> {t.booking.purpose}
          </label>
          <textarea 
            id="purpose" 
            rows={4} 
            required 
            placeholder={t.booking.purposePlaceholder}
            className="input-field min-h-[120px]"
            value={formData.purpose}
            onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
          />
        </div>
        <button 
          type="submit" 
          className="btn btn-primary w-full py-3.5 shadow-md shadow-primary/20" 
          disabled={submitting}
        >
          {submitting ? (
            <><Loader2 className="animate-spin" /> {t.booking.submitting}</>
          ) : (
            <><Send size={18} /> {t.booking.submit}</>
          )}
        </button>
      </form>
    </div>
  );
}

export default function NewBookingPage() {
  return (
    <Suspense fallback={<div className="flex justify-center items-center py-20 text-secondary font-medium"><p>Loading booking form...</p></div>}>
      <BookingForm />
    </Suspense>
  );
}
