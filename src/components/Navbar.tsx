'use client';

import Link from "next/link";
import { Car, Calendar, LayoutDashboard, LogIn } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Navbar() {
  const { t } = useLanguage();

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-card/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between max-w-6xl">
        <Link href="/" className="flex items-center gap-2 text-primary font-bold text-2xl tracking-tight">
          <Car size={32} />
          <span>DCBS</span>
        </Link>
        
        <div className="hidden md:flex items-center gap-6 text-secondary font-medium">
          <Link href="/cars" className="flex items-center gap-1.5 hover:text-primary transition-colors">
            <Car size={18} /> <span>{t.nav.cars}</span>
          </Link>
          <Link href="/calendar" className="flex items-center gap-1.5 hover:text-primary transition-colors">
            <Calendar size={18} /> <span>{t.nav.calendar}</span>
          </Link>
          <Link href="/dashboard" className="flex items-center gap-1.5 hover:text-primary transition-colors">
            <LayoutDashboard size={18} /> <span>{t.nav.dashboard}</span>
          </Link>
          
          <div className="h-6 w-px bg-border mx-2"></div>
          
          <LanguageSwitcher />
          
          <Link href="/login" className="btn btn-outline border-border py-1.5 px-3">
            <LogIn size={18} /> <span>{t.nav.login}</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
