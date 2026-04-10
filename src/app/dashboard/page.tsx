'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Booking, Profile } from '@/types';
import { useRouter } from 'next/navigation';
import { LayoutDashboard, Clock, CheckCircle, XCircle, Settings, LogOut, Car } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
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
      const { data: profileData } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();
      setProfile(profileData);

      // Fetch Bookings
      const { data: bookingsData } = await supabase
        .from('bookings')
        .select('*, cars (*)')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      setBookings(bookingsData || []);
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

  if (loading) return <div style={{ padding: '4rem', textAlign: 'center' }}>Loading dashboard...</div>;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <LayoutDashboard color="var(--primary)" />
          Dashboard
        </h1>
        <div style={{ display: 'flex', gap: '1rem' }}>
          {profile?.role === 'Admin' && (
            <Link href="/admin" className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <Settings size={18} /> Admin Panel
            </Link>
          )}
          <button onClick={handleLogout} className="btn btn-outline" style={{ color: 'var(--danger)', borderColor: 'var(--danger)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <LogOut size={18} /> Logout
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1" style={{ gap: '2rem' }}>
        <div className="card">
          <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>My Bookings</h2>
          {bookings.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {bookings.map((booking) => (
                <div key={booking.id} style={{ borderBottom: '1px solid var(--border)', paddingBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <div style={{ padding: '0.5rem', backgroundColor: '#f1f5f9', borderRadius: 'var(--radius)' }}>
                      <Car size={32} color="var(--primary)" />
                    </div>
                    <div>
                      <h4 style={{ fontWeight: 'bold' }}>{booking.cars?.model}</h4>
                      <p style={{ fontSize: '0.875rem', color: 'var(--secondary)' }}>
                        {new Date(booking.start_time).toLocaleString()} - {new Date(booking.end_time).toLocaleString()}
                      </p>
                      <p style={{ fontSize: '0.875rem', marginTop: '0.25rem' }}>Purpose: {booking.purpose}</p>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span className={`status-badge ${getStatusClass(booking.status)}`}>
                      {booking.status}
                    </span>
                    {booking.status === 'Approved' && (
                      <Link href={`/bookings/inspection?id=${booking.id}`} className="btn btn-primary" style={{ display: 'block', marginTop: '0.5rem', fontSize: '0.75rem', padding: '0.25rem 0.5rem' }}>
                        Start Pickup AI Inspection
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--secondary)' }}>
              No bookings found. <Link href="/cars" style={{ color: 'var(--primary)', fontWeight: 'bold' }}>Go book one!</Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
