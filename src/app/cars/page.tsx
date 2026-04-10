'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Car as CarType } from '@/types';
import { Car, Info, CheckCircle2, AlertTriangle, Hammer } from 'lucide-react';
import Link from 'next/link';

export default function CarsPage() {
  const [cars, setCars] = useState<CarType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCars() {
      const { data, error } = await supabase
        .from('cars')
        .select('*')
        .order('model', { ascending: true });

      if (error) {
        console.error('Error fetching cars:', error);
      } else {
        setCars(data || []);
      }
      setLoading(false);
    }

    fetchCars();
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Available': return <CheckCircle2 size={16} className="text-success" />;
      case 'In Use': return <AlertTriangle size={16} className="text-primary" />;
      case 'Maintenance': return <Hammer size={16} className="text-danger" />;
      default: return <Info size={16} />;
    }
  };

  const getStatusClass = (status: string) => {
    switch (status) {
      case 'Available': return 'status-available';
      case 'In Use': return 'status-in-use';
      case 'Maintenance': return 'status-maintenance';
      default: return '';
    }
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
        <p>Loading cars...</p>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>Our Fleet</h1>
        <p style={{ color: 'var(--secondary)' }}>{cars.length} cars available for booking</p>
      </div>

      <div className="grid grid-cols-3">
        {cars.length > 0 ? (
          cars.map((car) => (
            <div key={car.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ 
                height: '200px', 
                backgroundColor: '#f1f5f9', 
                borderRadius: 'var(--radius)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                overflow: 'hidden'
              }}>
                {car.image_url ? (
                  <img src={car.image_url} alt={car.model} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <Car size={64} style={{ color: '#94a3b8' }} />
                )}
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>{car.model}</h3>
                  <span className={`status-badge ${getStatusClass(car.status)}`} style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    {getStatusIcon(car.status)} {car.status}
                  </span>
                </div>
                <p style={{ color: 'var(--secondary)', fontSize: '0.875rem' }}>License Plate: {car.plate_number}</p>
              </div>
              <Link 
                href={car.status === 'Available' ? `/bookings/new?carId=${car.id}` : '#'} 
                className={`btn ${car.status === 'Available' ? 'btn-primary' : 'btn-outline'}`}
                style={{ width: '100%', opacity: car.status === 'Available' ? 1 : 0.6, cursor: car.status === 'Available' ? 'pointer' : 'not-allowed' }}
              >
                {car.status === 'Available' ? 'Book Now' : 'Not Available'}
              </Link>
            </div>
          ))
        ) : (
          <div className="card" style={{ gridColumn: 'span 3', textAlign: 'center', padding: '4rem' }}>
            <p style={{ color: 'var(--secondary)' }}>No cars found in the database. Please contact an administrator.</p>
          </div>
        )}
      </div>
    </div>
  );
}
