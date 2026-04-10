'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { Car } from '@/types';
import { Calendar, Clock, MapPin, Send } from 'lucide-react';

function BookingForm() {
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
      alert('Booking request submitted successfully!');
      router.push('/dashboard');
    }
    setSubmitting(false);
  };

  if (loading) return <p>Loading car details...</p>;
  if (!car) return <p>Car not found.</p>;

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '2rem' }}>Request Booking</h1>
      
      <div className="card" style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
          <div style={{ width: '100px', height: '100px', backgroundColor: '#f1f5f9', borderRadius: 'var(--radius)', display: 'flex', alignItems: 'center', justifyItems: 'center' }}>
            {car.image_url ? <img src={car.image_url} alt={car.model} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <Clock size={48} color="#94a3b8" />}
          </div>
          <div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>{car.model}</h3>
            <p style={{ color: 'var(--secondary)' }}>{car.plate_number}</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="card">
        <div className="input-group">
          <label htmlFor="startTime">Start Date & Time</label>
          <input 
            type="datetime-local" 
            id="startTime" 
            required 
            value={formData.startTime}
            onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
          />
        </div>
        <div className="input-group">
          <label htmlFor="endTime">End Date & Time</label>
          <input 
            type="datetime-local" 
            id="endTime" 
            required 
            value={formData.endTime}
            onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
          />
        </div>
        <div className="input-group">
          <label htmlFor="purpose">Purpose of Use</label>
          <textarea 
            id="purpose" 
            rows={4} 
            required 
            placeholder="e.g. Client meeting in Bangkok"
            value={formData.purpose}
            onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
          />
        </div>
        <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.75rem' }} disabled={submitting}>
          {submitting ? 'Submitting...' : 'Submit Request'}
        </button>
      </form>
    </div>
  );
}

export default function NewBookingPage() {
  return (
    <Suspense fallback={<p>Loading booking form...</p>}>
      <BookingForm />
    </Suspense>
  );
}
