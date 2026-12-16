// src/app/(portal)/layout.tsx

'use client';

import React, { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Sidebar } from '@/components/portal/Sidebar';
import { TopHeader } from '@/components/portal/TopHeader';
import { useAuth } from '@/hooks/useAuth';

const ROUTE_ACCESS: Array<{ path: string; roles: string[] }> = [
  { path: '/students', roles: ['SCHOOL_ADMIN', 'PRINCIPAL', 'VICE_PRINCIPAL_ADMIN', 'FORM_TEACHER'] },
  { path: '/academic', roles: ['SCHOOL_ADMIN', 'PRINCIPAL', 'VICE_PRINCIPAL_ACADEMIC', 'TEACHER', 'FORM_TEACHER'] },
  { path: '/fees', roles: ['SCHOOL_ADMIN', 'PRINCIPAL', 'VICE_PRINCIPAL_ADMIN', 'PARENT', 'STUDENT'] },
];

export default function PortalShellLayout({ children }: { children: React.ReactNode }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { user, isAuthenticated, isReady } = useAuth();
  const role = user?.role;

  const restrictedRoute = ROUTE_ACCESS.find(
    (route) => pathname === route.path || pathname.startsWith(`${route.path}/`)
  );
  const hasAccess =
    isReady &&
    isAuthenticated &&
    !!role &&
    role !== 'SUPER_ADMIN' &&
    (!restrictedRoute || restrictedRoute.roles.includes(role));

  useEffect(() => {
    if (!isReady) return;
    if (!isAuthenticated || !role) {
      router.replace('/login');
      return;
    }
    if (role === 'SUPER_ADMIN') {
      router.replace('/super-admin');
      return;
    }
    if (restrictedRoute && !restrictedRoute.roles.includes(role)) {
      router.replace('/dashboard');
    }
  }, [isReady, isAuthenticated, role, pathname, restrictedRoute, router]);

  if (!hasAccess) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="h-7 w-7 animate-spin rounded-full border-2 border-primary border-t-transparent" aria-label="Loading portal" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-slate-50/60">
      <Sidebar
        isOpenMobile={isMobileMenuOpen}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
      />
      <div className="flex-1 flex flex-col min-w-0">
        <TopHeader onOpenMobileMenu={() => setIsMobileMenuOpen(true)} />
        <div className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">{children}</div>
      </div>
    </div>
  );
}