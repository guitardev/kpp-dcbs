'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import { LogIn, UserPlus, MessageCircle } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLineLogin = async () => {
    setLoading(true);
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'keycloak',
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });
    if (error) {
      alert(error.message);
      setLoading(false);
    }
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (isRegistering) {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
          },
        },
      });
      if (error) alert(error.message);
      else {
        alert('Registration successful! Please check your email for confirmation.');
        setIsRegistering(false);
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) alert(error.message);
      else router.push('/dashboard');
    }
    setLoading(false);
  };

  return (
    <div className="max-w-md mx-auto mt-16 p-8 bg-card border border-border rounded shadow-lg">
      <h1 className="text-3xl font-bold text-center mb-8 flex items-center justify-center gap-3">
        {isRegistering ? <UserPlus className="text-primary" /> : <LogIn className="text-primary" />}
        {isRegistering ? 'Create Account' : 'Login'}
      </h1>

      {/* Social Login Section */}
      {!isRegistering && (
        <div className="mb-8">
          <button 
            onClick={handleLineLogin}
            disabled={loading}
            className="w-full bg-[#06C755] hover:bg-[#05b14c] text-white font-bold py-3 px-4 rounded flex items-center justify-center gap-3 transition-colors mb-6 shadow-sm"
          >
            <MessageCircle size={24} fill="currentColor" />
            <span>Sign in with LINE</span>
          </button>
          
          <div className="relative flex items-center gap-4 text-secondary text-sm mb-6">
            <span className="flex-1 h-px bg-border"></span>
            <span>OR EMAIL</span>
            <span className="flex-1 h-px bg-border"></span>
          </div>
        </div>
      )}

      <form onSubmit={handleAuth} className="space-y-4">
        {isRegistering && (
          <div className="space-y-2">
            <label className="text-sm font-semibold">Full Name</label>
            <input 
              type="text" 
              required 
              className="input-field"
              value={fullName} 
              onChange={(e) => setFullName(e.target.value)} 
            />
          </div>
        )}
        <div className="space-y-2">
          <label className="text-sm font-semibold">Email Address</label>
          <input 
            type="email" 
            required 
            className="input-field"
            placeholder="your@email.com"
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-semibold">Password</label>
          <input 
            type="password" 
            required 
            className="input-field"
            placeholder="••••••••"
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
          />
        </div>
        <button 
          type="submit" 
          className="btn btn-primary w-full py-3" 
          disabled={loading}
        >
          {loading ? 'Processing...' : (isRegistering ? 'Create Account' : 'Sign In')}
        </button>
      </form>

      <div className="mt-8 text-center">
        <button 
          className="text-primary font-semibold hover:underline text-sm"
          onClick={() => setIsRegistering(!isRegistering)}
        >
          {isRegistering ? 'Already have an account? Sign In' : "Don't have an account? Register Now"}
        </button>
      </div>
    </div>
  );
}
