'use client';

import React from 'react';
import Link from 'next/link';
import { AlertCircle, CalendarDays, Megaphone } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

const EDITOR_ROLES = ['SCHOOL_ADMIN', 'PRINCIPAL', 'VICE_PRINCIPAL_ADMIN', 'VICE_PRINCIPAL_ACADEMIC'];

export default function AnnouncementsPage() {
  const { user } = useAuth();
  const canPublish = user ? EDITOR_ROLES.includes(user.role) : false;

  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-primary">School community</p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight">Announcements & Events</h2>
          <p className="mt-1 text-xs text-slate-500">A home for school notices, reminders, and upcoming events.</p>
        </div>
        {canPublish && (
          <button
            type="button"
            disabled
            title="Publishing is unavailable until an announcements API is connected"
            className="cursor-not-allowed rounded-lg bg-slate-200 px-4 py-2.5 text-xs font-bold text-slate-500"
          >
            New announcement · coming soon
          </button>
        )}
      </section>

      <div role="status" className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-amber-900">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
        <div>
          <p className="text-xs font-bold">Announcements service is not connected</p>
          <p className="mt-1 text-xs leading-5 text-amber-800">
            This page is ready for school notices, but the frontend currently has no endpoint for loading or publishing announcements.
          </p>
        </div>
      </div>

      <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primarySubtle text-primary"><Megaphone className="h-5 w-5" /></span>
          <div>
            <h3 className="text-sm font-bold">Latest updates</h3>
            <p className="mt-0.5 text-xs text-slate-500">Notices from your school will appear here.</p>
          </div>
        </div>
        <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-5 py-12 text-center">
          <CalendarDays className="mx-auto h-7 w-7 text-slate-400" />
          <h4 className="mt-3 text-sm font-bold">No announcements published yet</h4>
          <p className="mx-auto mt-2 max-w-md text-xs leading-5 text-slate-500">
            When your school publishes a notice or event, it will be available in this space.
          </p>
          <Link href="/dashboard" className="mt-5 inline-flex text-xs font-bold text-primary hover:underline">Return to dashboard</Link>
        </div>
      </section>
    </div>
  );
}
