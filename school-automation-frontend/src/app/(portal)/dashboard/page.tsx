'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { AlertCircle, ArrowRight, BookOpenCheck, CalendarDays, CreditCard, FileText, Users } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useSchoolTheme } from '@/hooks/useSchoolTheme';
import { studentService } from '@/services/studentService';
import { StudentProfile } from '@/types/schema';

const LEADERSHIP_ROLES = ['SCHOOL_ADMIN', 'PRINCIPAL', 'VICE_PRINCIPAL_ADMIN', 'VICE_PRINCIPAL_ACADEMIC'];

function ActionCard({
  href,
  icon: Icon,
  title,
  detail,
  tone = 'blue',
}: {
  href: string;
  icon: React.ElementType;
  title: string;
  detail: string;
  tone?: 'blue' | 'amber' | 'green';
}) {
  const toneClass = {
    blue: 'bg-blue-50 text-blue-700',
    amber: 'bg-amber-50 text-amber-700',
    green: 'bg-emerald-50 text-emerald-700',
  }[tone];

  return (
    <Link href={href} className="group rounded-xl border border-slate-200 bg-white p-5 transition hover:border-primary hover:shadow-sm">
      <span className={`flex h-10 w-10 items-center justify-center rounded-lg ${toneClass}`}><Icon className="h-5 w-5" /></span>
      <h3 className="mt-4 text-sm font-bold">{title}</h3>
      <p className="mt-1 text-xs leading-5 text-slate-500">{detail}</p>
      <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-primary">
        Open section <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}

export default function PortalDashboardPage() {
  const { user } = useAuth();
  const { branding } = useSchoolTheme();
  const role = user?.role || '';
  const isLeader = LEADERSHIP_ROLES.includes(role);
  const [students, setStudents] = useState<StudentProfile[]>([]);
  const [isLoadingStudents, setIsLoadingStudents] = useState(false);
  const [studentLoadError, setStudentLoadError] = useState<string | null>(null);

  useEffect(() => {
    if (!isLeader) return;
    let active = true;
    studentService
      .listStudents()
      .then((records) => {
        if (active) setStudents(records);
      })
      .catch(() => {
        if (active) setStudentLoadError('Student totals could not be loaded. Try refreshing the page.');
      })
      .finally(() => {
        if (active) setIsLoadingStudents(false);
      });

    return () => {
      active = false;
    };
  }, [isLeader]);

  const displayName = user?.fullName?.split(' ')[0] || 'there';
  const roleLabel = role ? role.replace(/_/g, ' ').toLowerCase() : 'school portal';

  if (role === 'PARENT') {
    return (
      <div className="space-y-6">
        <section className="rounded-2xl bg-primary p-6 text-white sm:p-8">
          <p className="text-xs font-semibold text-white/70">Parent portal • {branding.schoolName}</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight">Welcome, {displayName}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-white/80">
            Your linked students, report cards, and school updates will appear here.
          </p>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-600"><Users className="h-5 w-5" /></div>
          <h3 className="mt-4 text-lg font-bold">No linked students to show</h3>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
            This portal does not yet have a connected parent-to-student record service. We haven’t displayed sample children or fee balances as real account data.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/check-result" className="rounded-lg bg-primary px-4 py-2.5 text-xs font-bold text-white hover:opacity-90">Check a report card</Link>
            <Link href="/buy-pin" className="rounded-lg border border-slate-300 px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50">Purchase result PIN</Link>
          </div>
        </section>

        <div className="grid gap-4 md:grid-cols-2">
          <ActionCard href="/fees" icon={CreditCard} title="Fees & payments" detail="View the school billing workspace status and available payment options." tone="amber" />
          <ActionCard href="/announcements" icon={CalendarDays} title="School announcements" detail="See notices when they are published by your school." tone="green" />
        </div>
      </div>
    );
  }

  if (role === 'STUDENT') {
    return (
      <div className="space-y-6">
        <section className="rounded-2xl bg-primary p-6 text-white sm:p-8">
          <p className="text-xs font-semibold text-white/70">{branding.schoolName} • Student portal</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight">Welcome, {displayName}</h2>
          <p className="mt-2 text-sm leading-6 text-white/80">Your school information and updates are available from the links below.</p>
        </section>
        <div className="grid gap-4 md:grid-cols-2">
          <ActionCard href="/check-result" icon={FileText} title="Check a report card" detail="Verify results using a valid result PIN and admission number." />
          <ActionCard href="/fees" icon={CreditCard} title="Fees & payments" detail="See what is currently available in the school billing workspace." tone="amber" />
          <ActionCard href="/announcements" icon={CalendarDays} title="Announcements" detail="Read school notices and upcoming events." tone="green" />
        </div>
      </div>
    );
  }

  if (!isLeader) {
    return (
      <div className="space-y-6">
        <section className="rounded-2xl bg-primary p-6 text-white sm:p-8">
          <p className="text-xs font-semibold text-white/70">{branding.schoolName} • {roleLabel}</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight">Welcome, {displayName}</h2>
          <p className="mt-2 text-sm leading-6 text-white/80">Your teaching workspace and school updates are available below.</p>
        </section>
        <div className="grid gap-4 md:grid-cols-2">
          <ActionCard href="/academic/results" icon={BookOpenCheck} title="Academic results" detail="Open the academic workspace. Score entry and broadsheet APIs are not connected yet." />
          <ActionCard href="/announcements" icon={CalendarDays} title="Announcements" detail="Read school notices and upcoming events." tone="green" />
        </div>
      </div>
    );
  }

  const activeStudents = students.filter((student) => student.status === 'ACTIVE').length;
  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-5 rounded-2xl bg-primary p-6 text-white sm:flex-row sm:items-end sm:p-8">
        <div>
          <p className="text-xs font-semibold text-white/70">{branding.schoolName} • Leadership workspace</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight">Good morning, {displayName}</h2>
          <p className="mt-2 text-sm text-white/80">Here’s a current view of the school portal.</p>
        </div>
        <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-white/90">
          {roleLabel}
        </span>
      </section>

      {studentLoadError && (
        <div role="alert" className="flex items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 p-3 text-xs text-rose-700">
          <AlertCircle className="h-4 w-4 shrink-0" />{studentLoadError}
        </div>
      )}

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between"><span className="text-xs font-semibold text-slate-500">Active students</span><Users className="h-4 w-4 text-primary" /></div>
          <p className="mt-3 text-2xl font-bold">{isLoadingStudents ? '…' : studentLoadError ? '—' : activeStudents}</p>
          <Link href="/students" className="mt-2 inline-flex text-[11px] font-bold text-primary hover:underline">Open directory</Link>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between"><span className="text-xs font-semibold text-slate-500">Staff on campus</span><Users className="h-4 w-4 text-indigo-600" /></div>
          <p className="mt-3 text-2xl font-bold text-slate-400">—</p>
          <p className="mt-2 text-[11px] text-slate-500">Staff directory service not connected</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between"><span className="text-xs font-semibold text-slate-500">Results awaiting review</span><BookOpenCheck className="h-4 w-4 text-amber-600" /></div>
          <p className="mt-3 text-2xl font-bold text-slate-400">—</p>
          <p className="mt-2 text-[11px] text-slate-500">Result approval service not connected</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between"><span className="text-xs font-semibold text-slate-500">Fee collection</span><CreditCard className="h-4 w-4 text-emerald-600" /></div>
          <p className="mt-3 text-2xl font-bold text-slate-400">—</p>
          <p className="mt-2 text-[11px] text-slate-500">Tuition billing service not connected</p>
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-2">
          <div className="flex items-center justify-between gap-3">
            <div><h3 className="text-sm font-bold">Academic workspace</h3><p className="mt-1 text-xs text-slate-500">Manage school records and review academic workflow availability.</p></div>
            <Link href="/academic/results" className="hidden text-xs font-bold text-primary hover:underline sm:inline-flex">Open workspace <ArrowRight className="ml-1 h-3.5 w-3.5" /></Link>
          </div>
          <div className="mt-5 rounded-lg border border-dashed border-slate-300 bg-slate-50 p-5">
            <p className="text-xs font-semibold text-slate-700">No result approval data available</p>
            <p className="mt-1 text-xs leading-5 text-slate-500">The result-entry and approval endpoints are not present in the frontend service layer. This dashboard will show live status once connected.</p>
            <Link href="/academic/results" className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-primary">View academic workspace <ArrowRight className="h-3.5 w-3.5" /></Link>
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-2"><CalendarDays className="h-4 w-4 text-primary" /><h3 className="text-sm font-bold">Recent activity</h3></div>
          <div className="mt-5 rounded-lg bg-slate-50 p-4 text-xs leading-5 text-slate-500">
            Activity updates will appear here when an activity feed is connected.
          </div>
          <Link href="/announcements" className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-primary">Announcements <ArrowRight className="h-3.5 w-3.5" /></Link>
        </div>
      </section>
    </div>
  );
}
