'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Car, Booking, Profile } from '@/types';
import { useRouter } from 'next/navigation';
import { ShieldCheck, Plus, Check, X, Trash2, Car as CarIcon, Loader2 } from 'lucide-react';
import { useLanguage } from '@/lib/language-context';

export default function AdminPage() {
  const { t } = useLanguage();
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

  if (loading) return <div className="flex justify-center items-center py-20 text-secondary font-medium"><p>{t.cars.loading}</p></div>;

  return (
    <div className="space-y-8">
      <h1 className="text-4xl font-bold tracking-tight flex items-center gap-3">
        <ShieldCheck className="text-primary" size={36} />
        {t.nav.admin} Dashboard
      </h1>

      <div className="flex gap-4 border-b border-border">
        <button 
          onClick={() => setActiveTab('bookings')} 
          className={`pb-3 px-2 font-semibold transition-all ${activeTab === 'bookings' ? 'text-primary border-b-2 border-primary' : 'text-secondary hover:text-foreground'}`}
        >
          Manage Bookings
        </button>
        <button 
          onClick={() => setActiveTab('cars')} 
          className={`pb-3 px-2 font-semibold transition-all ${activeTab === 'cars' ? 'text-primary border-b-2 border-primary' : 'text-secondary hover:text-foreground'}`}
        >
          Manage Cars
        </button>
      </div>

      {activeTab === 'bookings' ? (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 border-b border-border">
                <tr className="text-secondary font-semibold text-sm uppercase tracking-wider">
                  <th className="px-6 py-4 font-bold">User</th>
                  <th className="px-6 py-4 font-bold">Car</th>
                  <th className="px-6 py-4 font-bold">Dates</th>
                  <th className="px-6 py-4 font-bold">Status</th>
                  <th className="px-6 py-4 font-bold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {bookings.map(booking => (
                  <tr key={booking.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 font-medium">{booking.profiles?.full_name || 'Unknown'}</td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-foreground">{booking.cars?.model}</div>
                      <div className="text-xs text-secondary">{booking.cars?.plate_number}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium">{new Date(booking.start_time).toLocaleDateString()}</div>
                      <div className="text-xs text-secondary">to {new Date(booking.end_time).toLocaleDateString()}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`status-badge px-2 py-0.5 rounded-full text-[10px] font-bold uppercase status-${booking.status.toLowerCase()}`}>
                        {(t.status as any)[booking.status]}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {booking.status === 'Pending' && (
                        <div className="flex gap-2">
                          <button onClick={() => handleUpdateBooking(booking.id, 'Approved')} className="p-2 bg-green-50 text-success hover:bg-green-100 rounded-lg transition-colors" title="Approve"><Check size={18} /></button>
                          <button onClick={() => handleUpdateBooking(booking.id, 'Cancelled')} className="p-2 bg-red-50 text-danger hover:bg-red-100 rounded-lg transition-colors" title="Reject"><X size={18} /></button>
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
        <div className="space-y-8">
          <div className="card">
            <h2 className="text-xl font-bold mb-6">Add New Car</h2>
            <form onSubmit={handleAddCar} className="flex flex-col md:flex-row gap-4">
              <input name="model" placeholder="Car Model (e.g. Toyota Camry)" required className="input-field flex-1" />
              <input name="plate" placeholder="Plate Number" required className="input-field flex-1" />
              <button type="submit" className="btn btn-primary px-6">
                <Plus size={18} /> Add Car
              </button>
            </form>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cars.map(car => (
              <div key={car.id} className="card flex justify-between items-center group hover:border-primary/20 transition-all">
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-slate-100 rounded-lg text-primary">
                    <CarIcon size={24} />
                  </div>
                  <div>
                    <p className="font-bold">{car.model}</p>
                    <p className="text-sm text-secondary">{car.plate_number}</p>
                  </div>
                </div>
                <span className={`status-badge text-[10px] status-${car.status.toLowerCase().replace(' ', '-')}`}>
                   {(t.status as any)[car.status]}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
