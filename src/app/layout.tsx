import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { Car, Calendar, LayoutDashboard, LogIn } from "lucide-react";
import { LanguageProvider } from "@/lib/language-context";
import Navbar from "@/components/Navbar";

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
        <LanguageProvider>
          <Navbar />
          <main className="flex-1 container mx-auto px-4 py-8 max-w-6xl">
            {children}
          </main>
          <footer className="w-full border-t border-border py-8 bg-card">
            <div className="container mx-auto px-4 text-center text-secondary text-sm max-w-6xl">
              <p>&copy; 2026 Office Car Booking System. AI-Powered Excellence.</p>
            </div>
          </footer>
        </LanguageProvider>
      </body>
    </html>
  );
}
