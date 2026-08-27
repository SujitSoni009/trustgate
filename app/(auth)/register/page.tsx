"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { register } from '@/services/auth.service';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Shield, EyeOff, Eye, ArrowRight, ShieldAlert } from 'lucide-react';

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setIsLoading(true);
    try {
      const res = await register({ name, email, password });
      if (res && res.token) {
        localStorage.setItem('token', res.token);
        localStorage.setItem('user', JSON.stringify({
          id: res.id,
          name: res.name,
          email: res.email,
          role: res.role,
        }));
        window.location.href = '/dashboard';
      } else {
        throw new Error('Invalid response');
      }
    } catch (err: any) {
      setError(err.message || 'Registration failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-tg-bg relative overflow-hidden font-sans py-12">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-tg-primary/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTAgMGg0MHY0MEgweiIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0wIDAuNWg0ME0wIDQwLjVoNDBNMC41IDB2NDBNNDAuNSAwdjQwIiBzdHJva2U9InJnYmEoMzAsIDQxLCA1OSwgMC4zKSIvPjwvc3ZnPg==')] opacity-20 pointer-events-none" />

      <div className="w-full max-w-md relative z-10 px-6">
        <Link href="/" className="flex items-center justify-center gap-2 font-bold text-2xl text-white mb-10 group">
          <div className="h-10 w-10 rounded-xl bg-tg-card border border-tg-cyan flex items-center justify-center shadow-[0_0_15px_rgba(34,211,238,0.2)] group-hover:shadow-[0_0_25px_rgba(34,211,238,0.4)] transition-all">
            <Shield size={24} className="text-tg-cyan" />
          </div>
          <span className="tracking-tight">TrustGate</span>
        </Link>
        
        <div className="bg-tg-card/80 backdrop-blur-xl border border-tg-border p-8 rounded-2xl shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-tg-cyan to-transparent opacity-50" />
          
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-white tracking-tight mb-2">Create your TrustGate account</h2>
            <p className="text-tg-textsec text-sm">Join the enterprise AI governance platform.</p>
          </div>

          <form onSubmit={handleRegister} className="space-y-5">
            {error && (
              <div className="p-3 text-sm text-tg-error bg-tg-error/10 rounded-lg border border-tg-error/20 flex items-start gap-3">
                <ShieldAlert size={16} className="mt-0.5 shrink-0" />
                <span>{error}</span>
              </div>
            )}
            
            <div className="space-y-2">
              <label className="text-xs font-semibold text-tg-text uppercase tracking-wider" htmlFor="name">Full Name</label>
              <Input
                id="name"
                type="text"
                placeholder="Jane Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="h-12 bg-tg-bgsec border-tg-border focus-visible:border-tg-cyan/50 focus-visible:ring-tg-cyan/20"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-tg-text uppercase tracking-wider" htmlFor="email">Work Email</label>
              <Input
                id="email"
                type="email"
                placeholder="name@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-12 bg-tg-bgsec border-tg-border focus-visible:border-tg-cyan/50 focus-visible:ring-tg-cyan/20"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-xs font-semibold text-tg-text uppercase tracking-wider" htmlFor="password">Password</label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="h-12 pr-12 bg-tg-bgsec border-tg-border focus-visible:border-tg-cyan/50 focus-visible:ring-tg-cyan/20"
                />
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-tg-muted hover:text-tg-textsec focus:outline-none transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-tg-text uppercase tracking-wider" htmlFor="confirm-password">Confirm Password</label>
              <Input
                id="confirm-password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                className="h-12 bg-tg-bgsec border-tg-border focus-visible:border-tg-cyan/50 focus-visible:ring-tg-cyan/20"
              />
            </div>
            
            <Button type="submit" className="w-full h-12 text-base font-semibold group mt-4 bg-tg-primary text-white border border-tg-bright/30 hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] transition-all" disabled={isLoading}>
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin"></div>
                  Creating account...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  Create Account <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform opacity-70" />
                </span>
              )}
            </Button>
          </form>
          
          <div className="mt-8 text-center text-tg-muted text-sm">
            Already have an account? <Link href="/login" className="font-semibold text-tg-bright hover:text-tg-cyan ml-1 transition-colors">Log in</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
