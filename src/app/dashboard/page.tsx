'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Booking, Profile } from '@/types';
import { useRouter } from 'next/navigation';
import { LayoutDashboard, LogOut, Car, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useLanguage } from '@/lib/language-context';

export default function DashboardPage() {
  const { t } = useLanguage();
  const router = useRouter();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDashboardData() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push('/login');
        return;
      }

      // Fetch Profile
      const { data: profileData, error: profileError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();
      
      if (profileError) {
        console.error('Error fetching profile:', profileError.message);
      } else {
        setProfile(profileData);
      }

      // Fetch Bookings
      const { data: bookingsData, error: bookingsError } = await supabase
        .from('bookings')
        .select('*, cars (*)')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (bookingsError) {
        console.error('Error fetching bookings:', bookingsError.message);
      } else {
        setBookings(bookingsData || []);
      }
      setLoading(false);
    }

    fetchDashboardData();
  }, [router]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/');
  };

  const getStatusClass = (status: string) => {
    switch (status) {
      case 'Pending': return 'status-pending';
      case 'Approved': return 'status-approved';
      case 'Completed': return 'status-available';
      case 'Cancelled': return 'status-maintenance';
      default: return '';
    }
  };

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
          <LayoutDashboard className="text-primary" size={36} />
          {t.nav.dashboard}
        </h1>
        <div className="flex items-center gap-3">
          {profile?.role === 'Admin' && (
            <Link href="/admin" className="btn btn-outline border-primary/20 text-primary hover:bg-primary/5">
              {t.nav.admin} Panel
            </Link>
          )}
          <button onClick={handleLogout} className="btn btn-outline text-danger border-danger/20 hover:bg-red-50">
            <LogOut size={18} /> {t.nav.logout}
          </button>
        </div>
      </div>

      <div className="card shadow-md">
        <h2 className="text-2xl font-bold mb-8 border-b border-border pb-4">My Bookings</h2>
        {bookings.length > 0 ? (
          <div className="divide-y divide-border">
            {bookings.map((booking) => (
              <div key={booking.id} className="py-6 first:pt-0 last:pb-0 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="flex gap-4 items-center">
                  <div className="p-3 bg-slate-100 rounded-xl text-primary">
                    <Car size={32} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold">{booking.cars?.model}</h4>
                    <p className="text-sm text-secondary font-medium">
                      {new Date(booking.start_time).toLocaleString()} - {new Date(booking.end_time).toLocaleString()}
                    </p>
                    <p className="text-sm mt-1 text-slate-600 bg-slate-50 px-2 py-0.5 rounded w-fit">{booking.purpose}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-3 w-full md:w-auto">
                  <span className={`status-badge px-3 py-1 text-[11px] ${getStatusClass(booking.status)}`}>
                    {(t.status as any)[booking.status]}
                  </span>
                  {booking.status === 'Approved' && (
                    <Link href={`/bookings/inspection?id=${booking.id}`} className="btn btn-primary py-1.5 px-4 text-xs">
                      Start AI Inspection
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-12 text-center text-secondary font-medium">
            No bookings found. <Link href="/cars" className="text-primary hover:underline ml-1">Go book one!</Link>
          </div>
        )}
      </div>
    </div>
  );
}
