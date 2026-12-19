// src/app/super-admin/login/page.tsx

'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { authService } from '@/services/authService';
import { Shield, AlertCircle, Eye, EyeOff } from 'lucide-react';

export default function SuperAdminLoginPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setIsLoading(true);

    try {
      const { token, user } = await authService.login(email, password, {
        isSuperAdmin: true,
      });

      if (user.role !== 'SUPER_ADMIN') {
        setErrorMessage('Access denied. This gateway is restricted to Platform Super Admins.');
        setIsLoading(false);
        return;
      }

      login(token, {
        id: user.id,
        email: user.email,
        role: user.role,
        fullName: user.full_name,
      });

      router.push('/super-admin');
    } catch (err: unknown) {
      const error = err as { response?: { data?: { detail?: string } } };
      setErrorMessage(
        error.response?.data?.detail || 'Invalid platform administrator credentials.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center p-4 relative overflow-hidden bg-slate-950 bg-cover bg-center"
      style={{
        backgroundImage:
          'url("https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&q=80&w=2000")',
      }}
    >
      {/* Atmospheric Dark Bokeh Overlay */}
      <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-md" />

      {/* Centered Frosted Dark Glass Card */}
      <div className="relative z-10 w-full max-w-100 rounded-2xl bg-slate-900/55 backdrop-blur-xl border border-white/15 px-8 py-10 shadow-2xl">
        {/* Platform Emblem */}
        <div className="flex flex-col items-center mb-8">
          <div className="h-14 w-14 rounded-full bg-linear-to-tr from-blue-600 via-indigo-500 to-cyan-400 p-0.5 shadow-lg shadow-blue-500/25">
            <div className="h-full w-full rounded-full bg-slate-950/90 flex items-center justify-center">
              <Shield className="w-6 h-6 text-blue-400" />
            </div>
          </div>
          <p className="mt-3 text-xs font-semibold tracking-widest uppercase text-slate-300">
            SaaS Control Tower
          </p>
        </div>

        {errorMessage && (
          <div className="mb-5 p-3 rounded-xl bg-rose-500/20 border border-rose-400/40 text-rose-200 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="email"
              required
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-5 py-3 rounded-full bg-white/90 text-slate-900 placeholder:text-slate-500 text-xs font-medium outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            />
          </div>

          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              required
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-5 py-3 pr-11 rounded-full bg-white/90 text-slate-900 placeholder:text-slate-500 text-xs font-medium outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-4 top-3 text-slate-500 hover:text-slate-800"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          <div className="flex items-center justify-between text-[11px] text-slate-300 px-1 pt-0.5">
            <label className="inline-flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rounded border-white/30 bg-white/10 text-blue-600 focus:ring-0"
              />
              <span>Remember me</span>
            </label>

            <span className="text-slate-400">Restricted Root Access</span>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 rounded-full bg-[#007AFF] hover:bg-[#0066D6] text-white text-xs font-bold tracking-wide shadow-lg shadow-blue-600/30 transition-all disabled:opacity-60"
            >
              {isLoading ? 'Authenticating...' : 'Login'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}