import Link from 'next/link';
import { Car, ShieldCheck, Zap, BarChart3 } from 'lucide-react';

export default function Home() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
      {/* Hero Section */}
      <section style={{ textAlign: 'center', padding: '4rem 0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
        <h1 style={{ fontSize: '3.5rem', fontWeight: '800', lineHeight: '1.2', maxWidth: '800px' }}>
          Efficient Car Booking for Your <span style={{ color: 'var(--primary)' }}>Modern Office</span>
        </h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--secondary)', maxWidth: '600px' }}>
          Streamline your fleet management with AI-powered inspections and a seamless booking experience.
        </p>
        <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
          <Link href="/cars" className="btn btn-primary" style={{ padding: '0.75rem 2rem', fontSize: '1.1rem' }}>
            Browse Cars
          </Link>
          <Link href="/login" className="btn btn-outline" style={{ padding: '0.75rem 2rem', fontSize: '1.1rem' }}>
            Get Started
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="grid grid-cols-3">
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ padding: '0.75rem', backgroundColor: '#eff6ff', borderRadius: 'var(--radius)', width: 'fit-content', color: 'var(--primary)' }}>
            <Zap size={24} />
          </div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>Quick Booking</h3>
          <p style={{ color: 'var(--secondary)' }}>Book any available car in seconds with our intuitive interface and instant confirmation.</p>
        </div>
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ padding: '0.75rem', backgroundColor: '#f0fdf4', borderRadius: 'var(--radius)', width: 'fit-content', color: 'var(--success)' }}>
            <ShieldCheck size={24} />
          </div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>AI Inspection</h3>
          <p style={{ color: 'var(--secondary)' }}>Automated car condition checks using Gemini AI to ensure safety and accountability.</p>
        </div>
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ padding: '0.75rem', backgroundColor: '#fff7ed', borderRadius: 'var(--radius)', width: 'fit-content', color: 'var(--accent)' }}>
            <BarChart3 size={24} />
          </div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>Fleet Analytics</h3>
          <p style={{ color: 'var(--secondary)' }}>Comprehensive dashboard for admins to track usage, maintenance, and availability.</p>
        </div>
      </section>

      {/* Stats Section */}
      <section style={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '3rem', display: 'flex', justifyContent: 'space-around', textAlign: 'center' }}>
        <div>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--primary)' }}>15+</h2>
          <p style={{ color: 'var(--secondary)', fontWeight: '500' }}>Active Cars</p>
        </div>
        <div>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--primary)' }}>500+</h2>
          <p style={{ color: 'var(--secondary)', fontWeight: '500' }}>Monthly Bookings</p>
        </div>
        <div>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--primary)' }}>99%</h2>
          <p style={{ color: 'var(--secondary)', fontWeight: '500' }}>User Satisfaction</p>
        </div>
      </section>
    </div>
  );
}
