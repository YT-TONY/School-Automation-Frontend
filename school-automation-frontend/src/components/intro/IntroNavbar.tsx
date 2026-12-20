// src/components/intro/IntroNavbar.tsx
'use client';

import React, { useEffect, useState } from 'react';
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
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const primaryColor = palette.primary || branding.primaryColor || '#1E3A8A';
  const schoolName = branding.schoolName || 'School Portal';
  const hasValidLogo = Boolean(branding.logoUrl && failedLogoUrl !== branding.logoUrl);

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
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-white/82 backdrop-blur-xl border-b border-slate-200/70 shadow-sm'
          : 'bg-white/95 backdrop-blur-md border-b border-slate-200/50'
      }`}
    >
      {/* Slim Utility Strip */}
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
                className="inline-flex items-center gap-1.5 hover:underline tabular-nums"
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

      {/* Main Clean Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3.5 min-w-0 shrink-0 group">
          {hasValidLogo ? (
            <Image
              src={branding.logoUrl}
              alt={schoolName}
              width={44}
              height={44}
              className="h-10 w-10 sm:h-11 sm:w-11 object-contain shrink-0 transition-transform duration-300 group-hover:scale-105"
              onError={() => setFailedLogoUrl(branding.logoUrl)}
              unoptimized
            />
          ) : (
            <SchoolCrestFallback color={primaryColor} className="h-10 w-10 shrink-0" />
          )}
          <div className="min-w-0">
            <p className="font-sans font-semibold text-slate-900 text-sm sm:text-base leading-tight uppercase tracking-tight truncate">
              {schoolName}
            </p>
            {branding.motto && (
              <p className="text-[11px] text-slate-500 font-normal truncate max-w-52.5 sm:max-w-xs">
                {branding.motto}
              </p>
            )}
          </div>
        </Link>

        {/* Desktop Links — Hairline Underline Active State (Zero Pill Boxes) */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
          <Link
            href="/"
            className="relative py-2 text-[13px] font-medium transition-colors"
            style={{ color: pathname === '/' ? primaryColor : '#475569' }}
          >
            Home
            <span
              className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full transition-all duration-300"
              style={{
                backgroundColor: primaryColor,
                opacity: pathname === '/' ? 1 : 0,
                transform: pathname === '/' ? 'scaleX(1)' : 'scaleX(0.3)',
              }}
            />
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
                    className="relative inline-flex items-center gap-1 py-2 text-[13px] font-medium transition-colors cursor-pointer"
                    style={{ color: isActive ? primaryColor : '#475569' }}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 opacity-65 transition-transform duration-200 ${
                        openDropdown === item.label ? 'rotate-180' : ''
                      }`}
                    />
                    <span
                      className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full transition-all duration-300"
                      style={{
                        backgroundColor: primaryColor,
                        opacity: isActive ? 1 : 0,
                        transform: isActive ? 'scaleX(1)' : 'scaleX(0.3)',
                      }}
                    />
                  </button>

                  {openDropdown === item.label && (
                    <div className="absolute left-0 top-full pt-2 w-56 z-50">
                      <div className="bg-white/90 backdrop-blur-2xl rounded-2xl border border-slate-200/70 shadow-xl shadow-slate-900/8 p-1.5">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={() => setOpenDropdown(null)}
                            className="block px-3.5 py-2.5 rounded-xl text-[13px] font-medium text-slate-700 hover:bg-slate-100/80 hover:text-slate-900 transition-colors"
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
                className="relative py-2 text-[13px] font-medium transition-colors"
                style={{ color: isActive ? primaryColor : '#475569' }}
              >
                {item.label}
                <span
                  className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full transition-all duration-300"
                  style={{
                    backgroundColor: primaryColor,
                    opacity: isActive ? 1 : 0,
                    transform: isActive ? 'scaleX(1)' : 'scaleX(0.3)',
                  }}
                />
              </Link>
            );
          })}
        </nav>

        {/* Mobile Drawer Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="lg:hidden p-2.5 rounded-2xl bg-slate-100/80 text-slate-800 hover:bg-slate-200/70 transition-colors"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Glass Drawer */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-out bg-white/95 backdrop-blur-xl ${
          mobileOpen ? 'max-h-120 border-t border-slate-100' : 'max-h-0'
        }`}
      >
        <div className="px-4 py-4 space-y-1">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="block px-3.5 py-2.5 rounded-2xl text-sm font-medium text-slate-800 hover:bg-slate-100/70"
          >
            Home
          </Link>
          {navLinks.map((item) => (
            <div key={item.label} className="space-y-0.5">
              <Link
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block px-3.5 py-2.5 rounded-2xl text-sm font-medium text-slate-800 hover:bg-slate-100/70"
              >
                {item.label}
              </Link>
              {item.children?.map((child) => (
                <Link
                  key={child.href}
                  href={child.href}
                  onClick={() => setMobileOpen(false)}
                  className="block pl-7 pr-3.5 py-2 rounded-2xl text-xs font-medium text-slate-500 hover:bg-slate-100/70"
                >
                  {child.label}
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>
    </header>
  );
};