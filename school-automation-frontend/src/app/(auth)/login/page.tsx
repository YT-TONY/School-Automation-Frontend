'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AlertCircle, ArrowLeft, Eye, EyeOff, Shield } from 'lucide-react';
import { useSchoolTheme } from '@/hooks/useSchoolTheme';
import { useAuth } from '@/hooks/useAuth';
import { authService } from '@/services/authService';

export default function UnifiedLoginPage() {
  const router = useRouter();
  const { branding } = useSchoolTheme();
  const { login } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSuperAdminMode, setIsSuperAdminMode] = useState(false);
  const [previewTier, setPreviewTier] = useState<1 | 2 | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const isTier1 =
    process.env.NODE_ENV === 'development' && previewTier !== null
      ? previewTier === 1
      : branding.tier === 1;
  const previewTiers: Array<1 | 2> = [2, 1];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setIsLoading(true);

    try {
      const { token, user } = await authService.login(username, password, {
        isSuperAdmin: isSuperAdminMode,
      });

      login(token, {
        id: user.id,
        email: user.email,
        role: user.role,
        fullName: user.full_name,
      });

      router.push(user.role === 'SUPER_ADMIN' ? '/super-admin' : '/dashboard');
    } catch (err: unknown) {
      const error = err as { response?: { data?: { detail?: string } } };
      setErrorMessage(
        error.response?.data?.detail ||
          'Authentication failed. Verify your credentials and school portal domain.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-50 px-4 py-10 sm:px-6">
      <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-primarySubtle opacity-70 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-amber-100/70 blur-3xl" />

      {process.env.NODE_ENV === 'development' && !isSuperAdminMode && (
        <div className="relative z-10 mx-auto mb-6 flex max-w-5xl flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white/80 px-4 py-3 text-xs">
          <span className="text-slate-600">Plan-aware portal preview • actual tenant tier: Tier {branding.tier}</span>
          <div className="flex gap-2">
            {previewTiers.map((tier) => (
              <button
                key={tier}
                type="button"
                onClick={() => setPreviewTier(tier)}
                className={`rounded-full px-3 py-1.5 font-semibold ${
                  (previewTier ?? branding.tier) === tier
                    ? 'bg-primary text-white'
                    : 'border border-slate-300 bg-white text-slate-600'
                }`}
              >
                Tier {tier} {tier === 2 ? 'Complete' : 'Starter'}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-7rem)] max-w-5xl items-center justify-center">
        <section className="grid w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5 lg:grid-cols-2">
          <div className="hidden flex-col justify-between bg-primary p-9 text-white lg:flex">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src={branding.logoUrl || '/watermarks/default_crest_watermark.svg'}
                alt={`${branding.schoolName} crest`}
                width={48}
                height={48}
                className="h-12 w-12 rounded-lg bg-white object-contain p-1"
                unoptimized
              />
              <span className="min-w-0">
                <span className="block truncate text-sm font-bold">{branding.schoolName}</span>
                <span className="block truncate text-xs text-white/70">{branding.motto}</span>
              </span>
            </Link>
            <div className="py-12">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/70">A connected school community</p>
              <h1 className="mt-4 text-3xl font-bold leading-tight">Your school, all in one place.</h1>
              <p className="mt-4 max-w-sm text-sm leading-6 text-white/75">
                Secure access for school leaders, teachers, parents, and students.
              </p>
            </div>
            <p className="text-[11px] text-white/60">A secure, school-branded portal</p>
          </div>

          <div className="p-6 sm:p-9">
            <div className="mb-7 flex items-center gap-3 lg:hidden">
              <Image
                src={branding.logoUrl || '/watermarks/default_crest_watermark.svg'}
                alt={`${branding.schoolName} crest`}
                width={44}
                height={44}
                className="h-11 w-11 rounded-lg border border-slate-200 object-contain p-1"
                unoptimized
              />
              <div className="min-w-0">
                <p className="truncate text-sm font-bold">{branding.schoolName}</p>
                <p className="truncate text-xs text-slate-500">{branding.motto}</p>
              </div>
            </div>

            {isTier1 && !isSuperAdminMode ? (
              <div className="space-y-6">
                <div>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-bold text-slate-600">Tier 1 • Starter plan</span>
                  <h2 className="mt-4 text-2xl font-bold tracking-tight">Result access</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    This school uses PIN-based result checking. Sign-in dashboards are not included in the current plan.
                  </p>
                </div>
                <div className="space-y-3">
                  <Link href="/check-result" className="block rounded-lg bg-primary px-4 py-3 text-center text-sm font-bold text-white hover:opacity-90">
                    Check term result
                  </Link>
                  <Link href="/buy-pin" className="block rounded-lg border border-slate-300 px-4 py-3 text-center text-sm font-bold text-slate-700 hover:bg-slate-50">
                    Purchase a result PIN
                  </Link>
                </div>
                <p className="border-t border-slate-200 pt-4 text-center text-xs text-slate-500">
                  For account access, contact your school administrator.
                </p>
              </div>
            ) : (
              <>
                <div className="mb-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-primary">
                    {isSuperAdminMode ? 'Platform access' : 'School management portal'}
                  </p>
                  <h2 className="mt-2 text-2xl font-bold tracking-tight">
                    {isSuperAdminMode ? 'Super Admin sign in' : 'Welcome back'}
                  </h2>
                  <p className="mt-2 text-sm text-slate-500">
                    {isSuperAdminMode
                      ? 'Sign in to manage schools and platform settings.'
                      : 'Use your school account to continue to your portal.'}
                  </p>
                </div>

                {errorMessage && (
                  <div role="alert" className="mb-4 flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 p-3 text-xs text-rose-700">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <label className="block text-xs font-semibold text-slate-700">
                    {isSuperAdminMode ? 'Super Admin email' : 'Email or admission ID'}
                    <input
                      type="text"
                      autoComplete="username"
                      required
                      placeholder={isSuperAdminMode ? 'admin@platform.com' : 'name@school.edu.ng or admission ID'}
                      value={username}
                      onChange={(event) => setUsername(event.target.value)}
                      className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-sm font-normal outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
                    />
                  </label>

                  <label className="block text-xs font-semibold text-slate-700">
                    Password
                    <span className="relative mt-2 block">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        autoComplete="current-password"
                        required
                        placeholder="Enter your password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-3 pr-12 text-sm font-normal outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((visible) => !visible)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-slate-500 hover:text-slate-800"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </span>
                  </label>

                  <div className="text-right">
                    <span className="text-[11px] text-slate-500">Forgot your password? Contact your school administrator.</span>
                  </div>
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full rounded-lg bg-primary px-4 py-3 text-sm font-bold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isLoading ? 'Signing in…' : isSuperAdminMode ? 'Sign in to platform' : 'Sign in to portal'}
                  </button>
                </form>

                <p className="mt-6 border-t border-slate-200 pt-5 text-center text-xs leading-5 text-slate-500">
                  Need an account? Contact your school administrator for a secure setup.
                </p>
              </>
            )}

            <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-200 pt-4">
              <Link href="/" className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900">
                <ArrowLeft className="h-3.5 w-3.5" /> School home
              </Link>
              <button
                type="button"
                onClick={() => {
                  setIsSuperAdminMode((current) => !current);
                  setErrorMessage(null);
                }}
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-primary"
              >
                <Shield className="h-3.5 w-3.5" />
                {isSuperAdminMode ? 'School portal' : 'Platform admin'}
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
