'use client';

import Link from 'next/link';
import { Car, ShieldCheck, Zap, BarChart3 } from 'lucide-react';
import { useLanguage } from '@/lib/language-context';

export default function Home() {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col gap-16 py-8">
      {/* Hero Section */}
      <section className="text-center flex flex-col items-center gap-6 max-w-3xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-extrabold leading-tight tracking-tight">
          {t.home.heroTitle} <span className="text-primary">{t.home.heroTitleAccent}</span>
        </h1>
        <p className="text-xl text-secondary max-w-xl">
          {t.home.heroSubtitle}
        </p>
        <div className="flex flex-wrap justify-center gap-4 mt-4">
          <Link href="/cars" className="btn btn-primary px-8 py-3 text-lg">
            {t.home.browseCars}
          </Link>
          <Link href="/login" className="btn btn-outline px-8 py-3 text-lg">
            {t.home.getStarted}
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="card flex flex-col gap-4">
          <div className="p-3 bg-blue-50 rounded w-fit text-primary">
            <Zap size={24} />
          </div>
          <h3 className="text-xl font-bold">{t.home.features.quickBooking.title}</h3>
          <p className="text-secondary">{t.home.features.quickBooking.desc}</p>
        </div>
        <div className="card flex flex-col gap-4">
          <div className="p-3 bg-green-50 rounded w-fit text-success">
            <ShieldCheck size={24} />
          </div>
          <h3 className="text-xl font-bold">{t.home.features.aiInspection.title}</h3>
          <p className="text-secondary">{t.home.features.aiInspection.desc}</p>
        </div>
        <div className="card flex flex-col gap-4">
          <div className="p-3 bg-amber-50 rounded w-fit text-accent">
            <BarChart3 size={24} />
          </div>
          <h3 className="text-xl font-bold">{t.home.features.analytics.title}</h3>
          <p className="text-secondary">{t.home.features.analytics.desc}</p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="card p-12 flex flex-wrap justify-around items-center text-center gap-8 bg-card/50">
        <div className="space-y-1">
          <h2 className="text-4xl font-bold text-primary">15+</h2>
          <p className="text-secondary font-medium tracking-wide uppercase text-sm">Active Cars</p>
        </div>
        <div className="w-px h-12 bg-border hidden md:block"></div>
        <div className="space-y-1">
          <h2 className="text-4xl font-bold text-primary">500+</h2>
          <p className="text-secondary font-medium tracking-wide uppercase text-sm">Monthly Bookings</p>
        </div>
        <div className="w-px h-12 bg-border hidden md:block"></div>
        <div className="space-y-1">
          <h2 className="text-4xl font-bold text-primary">99%</h2>
          <p className="text-secondary font-medium tracking-wide uppercase text-sm">User Satisfaction</p>
        </div>
      </section>
    </div>
  );
}