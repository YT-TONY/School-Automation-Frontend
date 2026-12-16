'use client';

import Link from 'next/link';
import { Building2, CreditCard, Gauge, Globe2, Layers3, Settings2, Shield, Webhook } from 'lucide-react';

interface SuperAdminSidebarProps {
  activePage: 'overview' | 'onboarding';
}

const navigation = [
  { label: 'Overview', href: '/super-admin', icon: Gauge, page: 'overview' as const },
  { label: 'Schools / Tenants', href: '/super-admin#schools', icon: Building2, page: 'overview' as const },
  { label: 'Onboard School', href: '/super-admin/onboarding', icon: Globe2, page: 'onboarding' as const },
];

const comingSoon = [
  { label: 'Plans & Tiers', icon: Layers3 },
  { label: 'Payments', icon: CreditCard },
  { label: 'Integrations', icon: Webhook },
  { label: 'Settings', icon: Settings2 },
];

export function SuperAdminSidebar({ activePage }: SuperAdminSidebarProps) {
  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col justify-between border-r border-slate-200 bg-white lg:flex">
      <div className="p-5">
        <Link href="/super-admin" className="mb-9 flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#00236F] text-white">
            <Shield className="h-5 w-5" />
          </span>
          <span>
            <span className="block text-sm font-bold text-slate-950">Scholara Ops</span>
            <span className="block text-xs text-slate-500">Nigeria Platform</span>
          </span>
        </Link>

        <nav aria-label="Super Admin navigation" className="space-y-1">
          {navigation.map(({ label, href, icon: Icon, page }) => {
            const active = page === activePage && label !== 'Schools / Tenants';
            return (
              <Link
                key={label}
                href={href}
                aria-current={active ? 'page' : undefined}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors ${
                  active
                    ? 'bg-indigo-50 text-indigo-900'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-950'
                }`}
              >
                <Icon className={`h-4 w-4 ${active ? 'text-indigo-700' : 'text-slate-400'}`} />
                {label}
              </Link>
            );
          })}
          <div className="mb-2 mt-7 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
            Platform
          </div>
          {comingSoon.map(({ label, icon: Icon }) => (
            <div
              key={label}
              aria-disabled="true"
              title="Coming soon"
              className="flex cursor-not-allowed items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-slate-400"
            >
              <span className="flex items-center gap-3">
                <Icon className="h-4 w-4" />
                {label}
              </span>
              <span className="text-[10px] font-medium">Soon</span>
            </div>
          ))}
        </nav>
      </div>

      <div className="border-t border-slate-200 bg-slate-50 px-5 py-4">
        <p className="text-xs font-semibold text-slate-700">Platform operator</p>
        <p className="mt-1 text-[11px] leading-4 text-slate-500">
          Manage school tenants and their white-label portals.
        </p>
      </div>
    </aside>
  );
}
