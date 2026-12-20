// src/components/intro/IntroNavbar.tsx
'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { IntroSiteConfig, NavLinkItem, SchoolBranding, DerivedPalette } from '@/types/theme';
import { SchoolCrestFallback } from '@/components/auth/WhiteLabelShowcaseSvg';
import { Menu, X, Phone, ChevronDown, Clock } from 'lucide-react';

interface IntroNavbarProps {
  branding: SchoolBranding;
  palette: DerivedPalette;
  introConfig: IntroSiteConfig;
}

export const IntroNavbar: React.FC<IntroNavbarProps> = ({
  branding,
  palette,
  introConfig,
}) => {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [failedLogoUrl, setFailedLogoUrl] = useState<string | null>(null);

  const primaryColor = palette.primary || branding.primaryColor || '#1E3A8A';
  const schoolName = branding.schoolName || 'School Portal';
  const hasValidLogo = Boolean(branding.logoUrl && failedLogoUrl !== branding.logoUrl);

  // Merge configured navLinks with any customPages flagged showInNavbar
  const baseLinks: NavLinkItem[] = introConfig.navLinks?.length
    ? introConfig.navLinks
    : [
        { label: 'About', href: '/about' },
        { label: 'Admissions', href: '/admissions' },
        { label: 'Events', href: '/events' },
        { label: 'Contact', href: '/contact' },
      ];

  const existingHrefs = new Set<string>();
  baseLinks.forEach((link) => {
    existingHrefs.add(link.href);
    link.children?.forEach((c) => existingHrefs.add(c.href));
  });

  const extraNavPages: NavLinkItem[] = (introConfig.customPages || [])
    .filter((p) => p.showInNavbar && !existingHrefs.has(`/${p.slug}`))
    .map((p) => ({ label: p.title, href: `/${p.slug}` }));

  const navLinks: NavLinkItem[] = [...baseLinks, ...extraNavPages];

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200/80 shadow-xs">
      {/* Slim Top Utility Strip (Matches Reference) */}
      <div
        className="hidden sm:block text-[11px] font-medium"
        style={{ backgroundColor: primaryColor, color: palette.textOnPrimary || '#FFFFFF' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 opacity-90 truncate">
            {introConfig.officeHours && (
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3 h-3" />
                {introConfig.officeHours}
              </span>
            )}
          </div>
          <div className="flex items-center gap-5 shrink-0 opacity-95">
            {introConfig.contactPhone && (
              <a
                href={`tel:${introConfig.contactPhone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-1.5 hover:underline"
              >
                <Phone className="w-3 h-3" />
                {introConfig.contactPhone}
              </a>
            )}
            <Link href="/events" className="hover:underline">
              Calendar & Events
            </Link>
            <Link href="/contact" className="hover:underline">
              Contact Us
            </Link>
          </div>
        </div>
      </div>

      {/* Main White Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-6">
        {/* School Crest & Name */}
        <Link href="/" className="flex items-center gap-3.5 min-w-0 shrink-0">
          {hasValidLogo ? (
            <Image
              src={branding.logoUrl}
              alt={schoolName}
              width={48}
              height={48}
              className="h-11 w-11 sm:h-12 sm:w-12 object-contain shrink-0"
              onError={() => setFailedLogoUrl(branding.logoUrl)}
              unoptimized
            />
          ) : (
            <SchoolCrestFallback color={primaryColor} className="h-11 w-11 shrink-0" />
          )}
          <div className="min-w-0">
            <p className="font-serif font-bold text-slate-900 text-base sm:text-lg leading-tight uppercase tracking-tight truncate">
              {schoolName}
            </p>
            {branding.motto && (
              <p className="text-[11px] text-slate-500 font-medium truncate max-w-57.5 sm:max-w-xs">
                {branding.motto}
              </p>
            )}
          </div>
        </Link>

        {/* Desktop Dynamic Navigation Links */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
          <Link
            href="/"
            className="px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors"
            style={{
              color: pathname === '/' ? primaryColor : '#334155',
              backgroundColor: pathname === '/' ? palette.primarySubtle : 'transparent',
            }}
          >
            Home
          </Link>

          {navLinks.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== '/' && pathname.startsWith(`${item.href}/`));

            if (item.children && item.children.length > 0) {
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenDropdown((prev) => (prev === item.label ? null : item.label))
                    }
                    className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
                    style={{
                      color: isActive ? primaryColor : '#334155',
                      backgroundColor: isActive ? palette.primarySubtle : 'transparent',
                    }}
                  >
                    <span>{item.label}</span>
                    <ChevronDown className="w-3.5 h-3.5 opacity-70" />
                  </button>

                  {openDropdown === item.label && (
                    <div className="absolute left-0 top-full pt-1.5 w-52 z-50">
                      <div className="bg-white rounded-xl border border-slate-200 shadow-lg py-1.5">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={() => setOpenDropdown(null)}
                            className="block px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className="px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors"
                style={{
                  color: isActive ? primaryColor : '#334155',
                  backgroundColor: isActive ? palette.primarySubtle : 'transparent',
                }}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="lg:hidden p-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 px-4 py-4 space-y-1 shadow-md">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            Home
          </Link>
          {navLinks.map((item) => (
            <div key={item.label} className="space-y-0.5">
              <Link
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-slate-50"
              >
                {item.label}
              </Link>
              {item.children?.map((child) => (
                <Link
                  key={child.href}
                  href={child.href}
                  onClick={() => setMobileOpen(false)}
                  className="block pl-7 pr-3 py-2 rounded-xl text-xs font-medium text-slate-500 hover:bg-slate-50"
                >
                  {child.label}
                </Link>
              ))}
            </div>
          ))}
        </div>
      )}
    </header>
  );
};