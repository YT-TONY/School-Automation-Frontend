// src/app/(auth)/login/page.tsx
'use client';

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useSchoolTheme } from '@/hooks/useSchoolTheme';
import { useAuth } from '@/hooks/useAuth';
import { authService } from '@/services/authService';
import { getMotifPatternSvg } from '@/utils/motifEngine';
import {
  WhiteLabelShowcaseSvg,
  SchoolCrestFallback,
} from '@/components/auth/WhiteLabelShowcaseSvg';
import { SchoolCrestLoader } from '@/components/ui/SchoolCrestLoader';
import {
  AlertCircle,
  Eye,
  EyeOff,
  KeyRound,
  ArrowRight,
  Loader2,
  Check,
} from 'lucide-react';

type TransitionStage = 'idle' | 'sliding' | 'loading';

export default function TenantPortalLoginPage() {
  const router = useRouter();
  const { branding, palette } = useSchoolTheme();
  const { login } = useAuth();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Post-login curtain slide + custom crest loading dock states
  const [transitionStage, setTransitionStage] = useState<TransitionStage>('idle');
  const [welcomeName, setWelcomeName] = useState<string>('');
  const timersRef = useRef<number[]>([]);

  // Track failed image URLs so broken icons do not render
  const [failedLogoUrl, setFailedLogoUrl] = useState<string | null>(null);
  const [failedHeroUrl, setFailedHeroUrl] = useState<string | null>(null);
  const [failedCustomSvgUrl, setFailedCustomSvgUrl] = useState<string | null>(null);
  const [failedPlatformLogo, setFailedPlatformLogo] = useState(false);

  const isTier1 = branding.tier === 1;
  const isTransitioning = transitionStage !== 'idle';

  // Dynamic colors pulled from tenant theme palette
  const primaryColor = palette?.primary || branding.primaryColor;
  const primaryHover = palette?.primaryHover || primaryColor;
  const textOnPrimary = palette?.textOnPrimary || '#FFFFFF';
  const accentColor = branding.accentColor || '#D97706';

  // Dynamic school name, slogan, and subtext
  const schoolName = branding.schoolName || 'School Portal';
  const slogan = branding.loginHeadline || branding.motto || '';
  const subtext = branding.loginSubtext || '';

  const heroMode = branding.loginHeroMode || 'hybrid';
  const patternSvg = getMotifPatternSvg(branding.motif || 'collegiate-stripe', '#FFFFFF');
  const heroShowcaseImage =
    branding.introConfig?.heroImage ||
    'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=1600';

  const hasValidLogo = Boolean(branding.logoUrl && failedLogoUrl !== branding.logoUrl);
  const hasValidHero = Boolean(heroShowcaseImage && failedHeroUrl !== heroShowcaseImage);
  const hasValidCustomSvg = Boolean(
    branding.loginShowcaseSvg && failedCustomSvgUrl !== branding.loginShowcaseSvg
  );

  // Clean up animation timers if user leaves mid-transition
  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading || isTransitioning) return;

    setErrorMessage(null);
    setIsLoading(true);

    try {
      const { token, user } = await authService.login(username, password, {
        isSuperAdmin: false,
      });

      if (user.role === 'SUPER_ADMIN') {
        setErrorMessage('Use the dedicated platform admin login for Super Admin access.');
        setIsLoading(false);
        return;
      }

      if (isTier1 && (user.role === 'PARENT' || user.role === 'STUDENT')) {
        setErrorMessage('Student and parent accounts are not enabled on this school plan.');
        setIsLoading(false);
        return;
      }

      login(token, {
        id: user.id,
        email: user.email,
        role: user.role,
        fullName: user.full_name,
      });

      const firstName = (user.full_name || '').trim().split(/\s+/)[0];
      setWelcomeName(firstName);

      router.prefetch('/dashboard');

      // Stage 1: Show checkmark briefly & slide the left 45% panel across the viewport
      setIsLoading(false);
      setTransitionStage('sliding');

      // Stage 2: Bring in the centered School Crest Loading Dock
      const dockTimer = window.setTimeout(() => {
        setTransitionStage('loading');
      }, 420);

      // Stage 3: Navigate smoothly
      const navTimer = window.setTimeout(() => {
        router.push('/dashboard');
      }, 1450);

      timersRef.current = [dockTimer, navTimer];
    } catch (err: unknown) {
      const error = err as { response?: { data?: { detail?: string } } };
      setErrorMessage(
        error.response?.data?.detail ||
          (isTier1
            ? 'Invalid credentials. Please check your email and password.'
            : 'Invalid credentials. Please check your email or admission ID and password.')
      );
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full relative bg-white overflow-x-hidden">
      <style>{`
        .nixora-login-curtain {
          clip-path: inset(0 100% 0 0);
          transition: clip-path 680ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        @media (min-width: 1024px) {
          .nixora-login-curtain {
            clip-path: inset(0 55% 0 0);
          }
        }
        .nixora-login-curtain.is-expanded {
          clip-path: inset(0 0% 0 0);
        }

        .nixora-login-btn {
          position: relative;
          overflow: hidden;
          transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1),
                      box-shadow 250ms ease,
                      filter 200ms ease;
        }
        .nixora-login-btn::after {
          content: '';
          position: absolute;
          inset: 0;
          width: 45%;
          background: linear-gradient(
            110deg,
            transparent 0%,
            rgba(255, 255, 255, 0.28) 50%,
            transparent 100%
          );
          transform: translateX(-180%) skewX(-18deg);
          transition: transform 650ms cubic-bezier(0.22, 1, 0.36, 1);
          pointer-events: none;
        }
        .nixora-login-btn:hover:not(:disabled) {
          transform: translateY(-1px);
          filter: brightness(1.06);
        }
        .nixora-login-btn:hover:not(:disabled)::after {
          transform: translateX(340%) skewX(-18deg);
        }
        .nixora-login-btn:active:not(:disabled) {
          transform: translateY(0px) scale(0.985);
          filter: brightness(0.95);
        }

        @media (prefers-reduced-motion: reduce) {
          .nixora-login-curtain,
          .nixora-login-btn,
          .nixora-login-btn::after {
            transition-duration: 120ms;
          }
          .nixora-login-btn:hover:not(:disabled)::after {
            transform: translateX(-180%) skewX(-18deg);
          }
        }
      `}</style>

      {/* FULL-SCREEN CURTAIN LAYER (Shows Left 45% on Desktop Idle -> Slides to 100% on Login) */}
      <div
        className={`nixora-login-curtain fixed inset-0 z-40 overflow-hidden ${
          isTransitioning ? 'is-expanded pointer-events-auto' : 'pointer-events-none'
        }`}
        style={{ backgroundColor: primaryColor }}
      >
        {/* Background Layer: Campus Photo (hybrid / campus-photo modes) */}
        {heroMode !== 'bespoke-svg' && hasValidHero && (
          <Image
            src={heroShowcaseImage}
            alt={schoolName}
            fill
            priority
            className="object-cover opacity-40 mix-blend-luminosity scale-[1.02]"
            onError={() => setFailedHeroUrl(heroShowcaseImage)}
            unoptimized
          />
        )}

        {/* Dynamic Brand Depth Gradient */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              heroMode === 'bespoke-svg'
                ? `radial-gradient(circle at 28% 25%, ${primaryColor} 0%, #0B1224 100%)`
                : `linear-gradient(155deg, ${primaryColor}E8 0%, ${primaryHover}CC 52%, rgba(9, 15, 30, 0.92) 100%)`,
          }}
        />

        {/* Subtle Brand Motif Texture */}
        <div
          className="absolute inset-0 opacity-[0.07] pointer-events-none"
          style={{
            backgroundImage: `url("${patternSvg}")`,
            backgroundRepeat: 'repeat',
            backgroundSize: '42px 42px',
          }}
        />

        {/* Divider Line Along Right Edge of the 45% Idle Panel */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute top-0 bottom-0 left-[45%] w-px bg-slate-200/60 transition-opacity duration-300"
          style={{ opacity: isTransitioning ? 0 : 1 }}
        />

        {/* IDLE LEFT 45% SHOWCASE CONTENT */}
        <aside
          className={`hidden lg:flex relative z-10 w-[45%] h-full flex-col justify-between p-9 xl:p-12 transition-all duration-300 ${
            isTransitioning
              ? 'opacity-0 -translate-x-4 scale-[0.97] pointer-events-none'
              : 'opacity-100 translate-x-0 scale-100 pointer-events-auto'
          }`}
        >
          {/* Center Focal Visual */}
          <div className="flex-1 flex flex-col items-center justify-center my-4">
            {hasValidCustomSvg ? (
              <div className="relative w-full max-w-72.5 xl:max-w-82.5 aspect-square flex items-center justify-center">
                <Image
                  src={branding.loginShowcaseSvg!}
                  alt={`${schoolName} Crest Showcase`}
                  width={330}
                  height={330}
                  className="w-full h-full object-contain drop-shadow-2xl"
                  onError={() => setFailedCustomSvgUrl(branding.loginShowcaseSvg!)}
                  unoptimized
                />
              </div>
            ) : heroMode !== 'campus-photo' ? (
              <WhiteLabelShowcaseSvg
                primaryColor={primaryColor}
                accentColor={accentColor}
                className="w-full max-w-72.5 xl:max-w-82.5 h-auto drop-shadow-2xl"
              />
            ) : null}
          </div>

          {/* Bottom Dynamic School Slogan (Bold Italic & Raised) */}
          {(slogan || subtext) && (
            <div className="space-y-1.5 max-w-xl mb-14 xl:mb-20">
              {slogan && (
                <h2 className="text-2xl xl:text-3xl font-bold italic text-white tracking-tight leading-snug">
                  {slogan}
                </h2>
              )}
              {subtext && (
                <p className="text-xs xl:text-sm text-white/75 leading-relaxed">
                  {subtext}
                </p>
              )}
            </div>
          )}
        </aside>

        {/* FULL-SCREEN CUSTOM CREST LOADING DOCK */}
        <div
          className={`absolute inset-0 z-20 flex items-center justify-center transition-all duration-500 ${
            transitionStage === 'loading'
              ? 'opacity-100 scale-100 translate-y-0'
              : 'opacity-0 scale-95 translate-y-3 pointer-events-none'
          }`}
        >
          <SchoolCrestLoader
            schoolName={schoolName}
            logoUrl={branding.logoUrl}
            primaryColor={primaryColor}
            accentColor={accentColor}
            variant="on-brand"
            message={
              welcomeName ? `Welcome, ${welcomeName}` : 'Authentication verified'
            }
            subMessage="Signing you in..."
          />
        </div>
      </div>

      {/* RIGHT 55% PANEL: Clean White Login Form Workspace */}
      <main
        className={`relative z-10 w-full lg:w-[55%] lg:ml-[45%] min-h-screen flex flex-col justify-between bg-white px-6 sm:px-12 lg:px-14 xl:px-20 py-8 sm:py-10 transition-all duration-500 ${
          isTransitioning
            ? 'opacity-0 translate-x-6 pointer-events-none'
            : 'opacity-100 translate-x-0'
        }`}
      >
        {/* Centered Login Form */}
        <div className="my-auto py-8 w-full max-w-97.5 mx-auto space-y-7">
          {/* Centered Stacked Identity: CREST -> School's Name -> Welcome */}
          <div className="flex flex-col items-center text-center space-y-3">
            <div
              className="h-20 w-20 rounded-3xl flex items-center justify-center border shrink-0 shadow-xs"
              style={{
                backgroundColor: palette?.primarySubtle || 'rgba(30, 58, 138, 0.05)',
                borderColor: palette?.primaryBorder || 'rgba(30, 58, 138, 0.15)',
              }}
            >
              {hasValidLogo ? (
                <Image
                  src={branding.logoUrl}
                  alt={schoolName}
                  width={52}
                  height={52}
                  className="h-12 w-12 object-contain block"
                  onError={() => setFailedLogoUrl(branding.logoUrl)}
                  unoptimized
                />
              ) : (
                <SchoolCrestFallback color={primaryColor} className="h-12 w-12 block" />
              )}
            </div>

            <p className="text-base font-extrabold text-slate-900 tracking-tight leading-snug">
              {schoolName}
            </p>

            <div className="pt-1">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Welcome
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-1.5 leading-relaxed">
                {isTier1
                  ? 'Enter your staff email and password to continue.'
                  : 'Enter your email or admission number to continue.'}
              </p>
            </div>
          </div>

          {errorMessage && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="login-username" className="block text-xs font-semibold text-slate-700">
                {isTier1 ? 'Email Address' : 'Email or Admission Number'}
              </label>
              <input
                id="login-username"
                type={isTier1 ? 'email' : 'text'}
                required
                disabled={isLoading || isTransitioning}
                autoComplete="username"
                placeholder={
                  isTier1
                    ? 'e.g. admin@school.edu.ng'
                    : 'e.g. parent@email.com or STG/2026/001'
                }
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 text-xs sm:text-sm font-medium outline-none transition-all focus:bg-white focus:border-slate-400 disabled:opacity-60"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="login-password" className="block text-xs font-semibold text-slate-700">
                Password
              </label>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  disabled={isLoading || isTransitioning}
                  autoComplete="current-password"
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3.5 pr-11 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 text-xs sm:text-sm font-medium outline-none transition-all focus:bg-white focus:border-slate-400 disabled:opacity-60"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3.5 top-3.5 text-slate-400 hover:text-slate-700 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs pt-0.5">
              <label className="inline-flex items-center gap-2 text-slate-600 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  style={{ accentColor: primaryColor }}
                  className="h-3.5 w-3.5 rounded border-slate-300 cursor-pointer"
                />
                <span>Remember me</span>
              </label>

              <Link
                href="/forgot-password"
                style={{ color: primaryColor }}
                className="font-semibold hover:underline transition-colors"
              >
                Forgot Password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={isLoading || isTransitioning}
              style={{
                backgroundColor: primaryColor,
                color: textOnPrimary,
                boxShadow: `0 10px 24px -10px ${primaryColor}99`,
              }}
              className="nixora-login-btn group w-full py-3.5 rounded-xl text-xs sm:text-sm font-bold tracking-wide inline-flex items-center justify-center gap-2 disabled:opacity-75 disabled:cursor-not-allowed mt-2 cursor-pointer"
            >
              {isTransitioning ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Signed in</span>
                </>
              ) : isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Verifying...</span>
                </>
              ) : (
                <>
                  <span>Login</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </>
              )}
            </button>
          </form>

          {/* Show Scratch PIN shortcut only on Tier 1 schools */}
          {isTier1 && (
            <div className="pt-5 border-t border-slate-100 text-center">
              <p className="text-xs text-slate-500">
                Checking a terminal report card?{' '}
                <Link
                  href="/check-result"
                  style={{ color: primaryColor }}
                  className="font-bold hover:underline inline-flex items-center gap-1"
                >
                  <KeyRound className="w-3 h-3" />
                  Use Scratch PIN
                </Link>
              </p>
            </div>
          )}
        </div>

        {/* Bottom Copyright + Discreet Platform Credit (Toggleable for VIP White-Label) */}
        <footer className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100 text-[11px] text-slate-400">
          <span>© {new Date().getFullYear()} {schoolName}</span>

          {!branding.hidePlatformCredit && (
            <div className="inline-flex items-center gap-1.5">
              <span>Powered by</span>
              {!failedPlatformLogo ? (
                <Image
                  src="/brand/nixora-logo.png"
                  alt="Nixora"
                  width={48}
                  height={20}
                  className="h-5 w-auto object-contain mix-blend-multiply"
                  onError={() => setFailedPlatformLogo(true)}
                  unoptimized
                />
              ) : (
                <span className="font-extrabold tracking-wide text-[#0C6EC5]">NIXORA</span>
              )}
            </div>
          )}
        </footer>
      </main>
    </div>
  );
}