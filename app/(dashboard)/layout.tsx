"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { LayoutDashboard, FileText, FileSearch, Shield, UserCheck, Scale, LogOut, Menu, X, Bell, Search, Settings } from 'lucide-react';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/dashboard";
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const [user, setUser] = useState<{name: string, role: string} | null>(null);

  React.useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    if (!token) {
      window.location.href = '/login';
    } else if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  };

  const navItems = [
    { name: 'Overview', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Applications', href: '/applications', icon: Shield },
    { name: 'Documents', href: '/documents', icon: FileText },
    { name: 'Evidence Search', href: '#', icon: FileSearch },
    { name: 'Decision Passports', href: '/passports', icon: Scale },
    { name: 'Human Review', href: '/reviews', icon: UserCheck },
  ];

  return (
    <div className="flex h-screen bg-tg-bg font-sans overflow-hidden text-tg-text">
      {/* Mobile Sidebar Overlay */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-tg-bg/80 z-40 md:hidden backdrop-blur-sm"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed md:static inset-y-0 left-0 z-50 w-72 bg-tg-bgsec border-r border-tg-border flex flex-col transform transition-transform duration-300 ease-in-out md:translate-x-0 ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="h-16 flex items-center justify-between px-6 border-b border-tg-border shrink-0">
          <Link href="/" className="flex items-center gap-2 text-white font-bold text-xl tracking-tight">
            <div className="h-8 w-8 rounded-lg bg-tg-card border border-tg-cyan flex items-center justify-center shadow-[0_0_10px_rgba(34,211,238,0.2)]">
              <Shield className="h-4 w-4 text-tg-cyan" />
            </div>
            <span>TrustGate</span>
          </Link>
          <button className="md:hidden text-tg-muted hover:text-white" onClick={() => setMobileMenuOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <div className="px-4 py-6">
          <div className="text-xs font-semibold text-tg-muted tracking-wider uppercase mb-4 px-3">Platform</div>
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
              return (
                <Link key={item.name} href={item.href} onClick={() => setMobileMenuOpen(false)}>
                  <span className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${isActive ? 'bg-tg-primary/10 text-tg-cyan border border-tg-cyan/20' : 'text-tg-textsec hover:bg-tg-elevated hover:text-white border border-transparent'}`}>
                    <Icon className={`h-5 w-5 ${isActive ? 'text-tg-cyan' : ''}`} />
                    {item.name}
                  </span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto p-4 border-t border-tg-border">
          <button className="flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all w-full text-tg-textsec hover:bg-tg-elevated hover:text-white mb-2">
            <Settings className="h-5 w-5" />
            <span>Settings</span>
          </button>
          <button onClick={handleLogout} className="flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all w-full text-tg-error hover:bg-tg-error/10">
            <LogOut className="h-5 w-5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <header className="h-16 bg-tg-bgsec border-b border-tg-border px-4 sm:px-6 lg:px-8 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-4">
            <button className="md:hidden text-tg-muted hover:text-white focus:outline-none" onClick={() => setMobileMenuOpen(true)}>
              <Menu size={24} />
            </button>
            <div className="hidden sm:flex items-center relative">
              <Search className="h-4 w-4 text-tg-muted absolute left-3" />
              <input 
                type="text" 
                placeholder="Search..." 
                className="h-10 pl-10 pr-4 rounded-lg bg-tg-card border border-tg-border focus:border-tg-cyan focus:ring-1 focus:ring-tg-cyan text-sm w-64 transition-all outline-none text-white placeholder-tg-muted"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-3 sm:gap-5">
            <button className="relative text-tg-muted hover:text-white transition-colors">
              <Bell className="h-5 w-5" />
              <span className="absolute top-0 right-0 w-2 h-2 rounded-full bg-tg-error animate-pulse-slow"></span>
            </button>
            <div className="h-6 w-px bg-tg-border"></div>
            <div className="flex items-center gap-3 cursor-pointer">
              <div className="text-right hidden sm:block">
                <div className="text-sm font-medium text-white">{user?.name || 'User'}</div>
                <div className="text-xs text-tg-cyan">{user?.role || 'User'}</div>
              </div>
              <div className="h-9 w-9 bg-tg-elevated border border-tg-border rounded-full flex items-center justify-center text-white font-bold text-sm shadow-sm">
                {user?.name ? user.name.substring(0, 2).toUpperCase() : 'U'}
              </div>
            </div>
          </div>
        </header>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-auto bg-tg-bg p-4 sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto h-full">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
