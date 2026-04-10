'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Car as CarType } from '@/types';
import { Car, Info, CheckCircle2, AlertTriangle, Hammer } from 'lucide-react';
import Link from 'next/link';
import { useLanguage } from '@/lib/language-context';

export default function CarsPage() {
  const { t } = useLanguage();
  const [cars, setCars] = useState<CarType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCars() {
      const { data, error } = await supabase
        .from('cars')
        .select('*')
        .order('model', { ascending: true });

      if (error) {
        console.error('Error fetching cars:', error.message, error.details);
        alert('Database Error (Cars): ' + error.message);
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
      <div className="flex justify-center items-center py-20 text-secondary font-medium">
        <p>{t.cars.loading}</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 py-4">
      <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4">
        <div>
          <h1 className="text-4xl font-bold tracking-tight mb-2">{t.cars.title}</h1>
          <p className="text-secondary font-medium">{cars.length} {t.cars.availableCount}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cars.length > 0 ? (
          cars.map((car) => (
            <div key={car.id} className="card group hover:border-primary/30 transition-all flex flex-col gap-4">
              <div className="aspect-video bg-slate-100 rounded overflow-hidden relative flex items-center justify-center">
                {car.image_url ? (
                  <img src={car.image_url} alt={car.model} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                ) : (
                  <Car size={64} className="text-slate-300" />
                )}
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between items-start gap-4">
                  <h3 className="text-xl font-bold tracking-tight">{car.model}</h3>
                  <span className={`status-badge shrink-0 ${getStatusClass(car.status)} flex items-center gap-1.5 px-2.5 py-1`}>
                    {getStatusIcon(car.status)}
                    <span>{(t.status as any)[car.status]}</span>
                  </span>
                </div>
                <p className="text-secondary text-sm font-medium">
                  {t.cars.plateNumber}: <span className="text-foreground">{car.plate_number}</span>
                </p>
              </div>

              <Link 
                href={car.status === 'Available' ? `/bookings/new?carId=${car.id}` : '#'} 
                className={`btn mt-auto w-full py-2.5 ${car.status === 'Available' ? 'btn-primary shadow-md shadow-primary/20' : 'bg-slate-100 text-slate-400 cursor-not-allowed border-none shadow-none'}`}
              >
                {car.status === 'Available' ? t.cars.bookNow : t.cars.notAvailable}
              </Link>
            </div>
          ))
        ) : (
          <div className="card col-span-full py-20 text-center flex flex-col items-center gap-4 border-dashed">
            <Car size={48} className="text-slate-200" />
            <p className="text-secondary font-medium max-w-xs">{t.cars.noCars}</p>
          </div>
        )}
      </div>
    </div>
  );
}
