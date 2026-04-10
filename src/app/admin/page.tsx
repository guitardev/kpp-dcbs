'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Car, Booking, Profile } from '@/types';
import { useRouter } from 'react-router-dom';
import { ShieldCheck, Plus, Check, X, Trash2, Car as CarIcon } from 'lucide-react';

export default function AdminPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'bookings' | 'cars'>('bookings');

  useEffect(() => {
    async function fetchAdminData() {
      const { data: bookingsData } = await supabase
        .from('bookings')
        .select('*, cars (*), profiles (*)')
        .order('created_at', { ascending: false });
      
      const { data: carsData } = await supabase
        .from('cars')
        .select('*')
        .order('model', { ascending: true });

      setBookings(bookingsData || []);
      setCars(carsData || []);
      setLoading(false);
    }

    fetchAdminData();
  }, []);

  const handleUpdateBooking = async (id: string, status: string) => {
    const { error } = await supabase
      .from('bookings')
      .update({ status })
      .eq('id', id);

    if (error) alert(error.message);
    else {
      setBookings(bookings.map(b => b.id === id ? { ...b, status: status as any } : b));
    }
  };

  const handleAddCar = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const model = formData.get('model') as string;
    const plate = formData.get('plate') as string;

    const { data, error } = await supabase
      .from('cars')
      .insert({ model, plate_number: plate, status: 'Available' })
      .select()
      .single();

    if (error) alert(error.message);
    else {
      setCars([...cars, data]);
      e.currentTarget.reset();
    }
  };

  if (loading) return <div style={{ padding: '4rem', textAlign: 'center' }}>Loading admin data...</div>;

  return (
    <div>
      <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <ShieldCheck color="var(--primary)" />
        Admin Dashboard
      </h1>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid var(--border)' }}>
        <button 
          onClick={() => setActiveTab('bookings')} 
          style={{ padding: '0.5rem 1rem', border: 'none', background: 'none', borderBottom: activeTab === 'bookings' ? '2px solid var(--primary)' : 'none', fontWeight: activeTab === 'bookings' ? 'bold' : 'normal', cursor: 'pointer' }}
        >
          Manage Bookings
        </button>
        <button 
          onClick={() => setActiveTab('cars')} 
          style={{ padding: '0.5rem 1rem', border: 'none', background: 'none', borderBottom: activeTab === 'cars' ? '2px solid var(--primary)' : 'none', fontWeight: activeTab === 'cars' ? 'bold' : 'normal', cursor: 'pointer' }}
        >
          Manage Cars
        </button>
      </div>

      {activeTab === 'bookings' ? (
        <div className="card">
          <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem' }}>Pending Requests</h2>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border)' }}>
                  <th style={{ padding: '1rem' }}>User</th>
                  <th style={{ padding: '1rem' }}>Car</th>
                  <th style={{ padding: '1rem' }}>Dates</th>
                  <th style={{ padding: '1rem' }}>Status</th>
                  <th style={{ padding: '1rem' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map(booking => (
                  <tr key={booking.id} style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '1rem' }}>{booking.profiles?.full_name || 'Unknown'}</td>
                    <td style={{ padding: '1rem' }}>{booking.cars?.model} ({booking.cars?.plate_number})</td>
                    <td style={{ padding: '1rem', fontSize: '0.75rem' }}>
                      {new Date(booking.start_time).toLocaleDateString()} to {new Date(booking.end_time).toLocaleDateString()}
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <span className={`status-badge status-${booking.status.toLowerCase()}`}>{booking.status}</span>
                    </td>
                    <td style={{ padding: '1rem' }}>
                      {booking.status === 'Pending' && (
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                          <button onClick={() => handleUpdateBooking(booking.id, 'Approved')} className="btn btn-primary" style={{ padding: '0.25rem 0.5rem' }}><Check size={14} /></button>
                          <button onClick={() => handleUpdateBooking(booking.id, 'Cancelled')} className="btn btn-outline" style={{ padding: '0.25rem 0.5rem', color: 'var(--danger)' }}><X size={14} /></button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem' }}>Add New Car</h2>
            <form onSubmit={handleAddCar} style={{ display: 'flex', gap: '1rem' }}>
              <div className="input-group" style={{ flex: 1 }}>
                <input name="model" placeholder="Car Model (e.g. Toyota Camry)" required />
              </div>
              <div className="input-group" style={{ flex: 1 }}>
                <input name="plate" placeholder="Plate Number" required />
              </div>
              <button type="submit" className="btn btn-primary" style={{ height: 'fit-content', padding: '0.6rem 1rem' }}>
                <Plus size={18} /> Add Car
              </button>
            </form>
          </div>

          <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem' }}>Current Fleet</h2>
            <div className="grid grid-cols-3">
              {cars.map(car => (
                <div key={car.id} style={{ padding: '1rem', border: '1px solid var(--border)', borderRadius: 'var(--radius)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <p style={{ fontWeight: 'bold' }}>{car.model}</p>
                    <p style={{ fontSize: '0.875rem', color: 'var(--secondary)' }}>{car.plate_number}</p>
                  </div>
                  <span className={`status-badge status-${car.status.toLowerCase().replace(' ', '-')}`}>{car.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
