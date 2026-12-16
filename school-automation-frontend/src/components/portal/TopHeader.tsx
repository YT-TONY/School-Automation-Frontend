// src/components/portal/TopHeader.tsx

'use client';

import React from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Menu, Bell } from 'lucide-react';
import { usePathname } from 'next/navigation';

interface TopHeaderProps {
  onOpenMobileMenu: () => void;
}

export const TopHeader: React.FC<TopHeaderProps> = ({ onOpenMobileMenu }) => {
  const { user } = useAuth();
  const pathname = usePathname();
  const pageTitle =
    pathname === '/dashboard'
      ? 'Dashboard'
      : pathname === '/students'
        ? 'Student Directory'
        : pathname.startsWith('/academic')
          ? 'Academic Results'
          : pathname === '/fees'
            ? 'Fees & Payments'
            : pathname === '/announcements'
              ? 'Announcements'
              : 'School Portal';

  return (
    <header className="h-16 bg-white/90 backdrop-blur border-b border-slate-200/80 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="lg:hidden p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50"
          aria-label="Open navigation menu"
        >
          <Menu className="w-4 h-4" />
        </button>
        <div>
          <h1 className="text-sm font-bold text-slate-900">{pageTitle}</h1>
          <p className="text-[11px] font-medium text-slate-500">School management portal</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <span className="p-2 rounded-xl text-slate-400" title="Notifications are not available yet" aria-label="Notifications are not available yet">
          <Bell className="w-4 h-4" />
        </span>
        <span className="hidden sm:block text-right">
          <span className="block text-xs font-semibold text-slate-800">{user?.fullName || 'Portal user'}</span>
          <span className="block text-[10px] text-slate-500">{user?.role?.replace(/_/g, ' ') || 'School member'}</span>
        </span>
        <div className="h-8 w-8 rounded-full bg-primarySubtle border border-primaryBorder text-primary flex items-center justify-center text-xs font-extrabold">
          {(user?.fullName || 'U').charAt(0).toUpperCase()}
        </div>
      </div>
    </header>
  );
};