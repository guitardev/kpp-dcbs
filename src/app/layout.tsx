import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { Car, Calendar, LayoutDashboard, LogIn } from "lucide-react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DCBS - Office Car Booking System",
  description: "Modern Car Booking System for your office",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} min-h-screen flex flex-col bg-background text-foreground`}>
        <nav className="sticky top-0 z-50 w-full border-b border-border bg-card/80 backdrop-blur-md">
          <div className="container mx-auto px-4 h-16 flex items-center justify-between max-w-6xl">
            <Link href="/" className="flex items-center gap-2 text-primary font-bold text-2xl tracking-tight">
              <Car size={32} />
              <span>DCBS</span>
            </Link>
            
            <div className="hidden md:flex items-center gap-8 text-secondary font-medium">
              <Link href="/cars" className="flex items-center gap-1.5 hover:text-primary transition-colors">
                <Car size={18} /> <span>Cars</span>
              </Link>
              <Link href="/calendar" className="flex items-center gap-1.5 hover:text-primary transition-colors">
                <Calendar size={18} /> <span>Calendar</span>
              </Link>
              <Link href="/dashboard" className="flex items-center gap-1.5 hover:text-primary transition-colors">
                <LayoutDashboard size={18} /> <span>Dashboard</span>
              </Link>
              <Link href="/login" className="btn btn-outline border-border">
                <LogIn size={18} /> <span>Login</span>
              </Link>
            </div>
          </div>
        </nav>

        <main className="flex-1 container mx-auto px-4 py-8 max-w-6xl">
          {children}
        </main>

        <footer className="w-full border-t border-border py-8 bg-card">
          <div className="container mx-auto px-4 text-center text-secondary text-sm max-w-6xl">
            <p>&copy; 2026 Office Car Booking System. AI-Powered Excellence.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
