'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { AlertCircle, Download, FileText } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

const ACADEMIC_ROLES = ['SCHOOL_ADMIN', 'PRINCIPAL', 'VICE_PRINCIPAL_ACADEMIC', 'TEACHER', 'FORM_TEACHER'];

const scorePreview = [
  { student: 'Chidi Okafor', ca1: 17, ca2: 17, exam: 50, total: 84, grade: 'A1' },
  { student: 'Tobiloba Adewale', ca1: 15, ca2: 16, exam: 45, total: 76, grade: 'A1' },
];

export default function AcademicResultsPage() {
  const { user } = useAuth();
  const [view, setView] = useState<'scores' | 'broadsheet'>('scores');
  const [exportMessage, setExportMessage] = useState<string | null>(null);

  if (!user || !ACADEMIC_ROLES.includes(user.role)) {
    return (
      <section className="rounded-xl border border-slate-200 bg-white p-8 text-center">
        <AlertCircle className="mx-auto h-6 w-6 text-slate-400" />
        <h2 className="mt-3 text-base font-bold">This page is not available for your account</h2>
        <Link href="/dashboard" className="mt-4 inline-flex text-xs font-bold text-primary hover:underline">Return to dashboard</Link>
      </section>
    );
  }

  const handlePrintPreview = () => {
    setExportMessage('Print preview opened. This sample report is not official student data.');
    window.print();
  };

  return (
    <div className="space-y-5">
      <section className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-xs font-bold uppercase tracking-wider text-primary">Academic records</p>
            <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[10px] font-bold text-amber-800">Sample data · preview only</span>
          </div>
          <h2 className="mt-2 text-xl font-bold tracking-tight">Academic Results & Broadsheet</h2>
          <p className="mt-1 text-xs text-slate-500">Score entry and class results workspace</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={handlePrintPreview} className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-3.5 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50">
            <Download className="h-3.5 w-3.5" /> Print preview
          </button>
          <button
            type="button"
            disabled
            title="Publishing is unavailable until a results API is connected"
            className="cursor-not-allowed rounded-lg bg-slate-200 px-4 py-2.5 text-xs font-bold text-slate-500"
          >
            Approve & publish
          </button>
        </div>
      </section>

      <div role="status" className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-amber-900">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
        <div>
          <p className="text-xs font-bold">Results API not connected</p>
          <p className="mt-1 text-xs leading-5 text-amber-800">
            The available result service verifies PINs and downloads report cards; it does not support score entry, approval, or broadsheet publishing. The rows below are illustrative and cannot be saved.
          </p>
        </div>
      </div>

      {exportMessage && <p role="status" className="text-xs text-slate-600">{exportMessage}</p>}

      <section className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-3">
          <label className="text-[10px] font-semibold text-slate-500">
            Class
            <select disabled aria-label="Preview class" className="mt-1 block rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-700 disabled:opacity-100">
              <option>SS2 Science · preview</option>
            </select>
          </label>
          <label className="text-[10px] font-semibold text-slate-500">
            Subject
            <select disabled aria-label="Preview subject" className="mt-1 block rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-700 disabled:opacity-100">
              <option>Physics · preview</option>
            </select>
          </label>
        </div>
        <div className="flex gap-1 rounded-lg bg-slate-100 p-1" role="tablist" aria-label="Academic result view">
          <button type="button" role="tab" aria-selected={view === 'scores'} onClick={() => setView('scores')} className={`rounded-md px-3 py-2 text-xs font-bold ${view === 'scores' ? 'bg-primary text-white shadow-sm' : 'text-slate-600 hover:bg-white'}`}>
            Score entry
          </button>
          <button type="button" role="tab" aria-selected={view === 'broadsheet'} onClick={() => setView('broadsheet')} className={`rounded-md px-3 py-2 text-xs font-bold ${view === 'broadsheet' ? 'bg-primary text-white shadow-sm' : 'text-slate-600 hover:bg-white'}`}>
            Class broadsheet
          </button>
        </div>
      </section>

      {view === 'scores' ? (
        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <div><h3 className="text-sm font-bold">Physics • SS2 Science</h3><p className="mt-1 text-[11px] text-slate-500">First term · illustrative records</p></div>
            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-semibold text-slate-600">Not saved</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left text-xs">
              <thead className="bg-slate-50 text-[10px] uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3 font-semibold">Student</th>
                  <th className="px-4 py-3 text-right font-semibold">CA 1 (20)</th>
                  <th className="px-4 py-3 text-right font-semibold">CA 2 (20)</th>
                  <th className="px-4 py-3 text-right font-semibold">Exam (60)</th>
                  <th className="px-4 py-3 text-right font-semibold">Total</th>
                  <th className="px-5 py-3 text-right font-semibold">Grade</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {scorePreview.map((row) => (
                  <tr key={row.student} className="hover:bg-slate-50">
                    <td className="px-5 py-4 font-semibold text-slate-800">{row.student}</td>
                    <td className="px-4 py-4 text-right font-mono tabular-nums">{row.ca1}</td>
                    <td className="px-4 py-4 text-right font-mono tabular-nums">{row.ca2}</td>
                    <td className="px-4 py-4 text-right font-mono tabular-nums">{row.exam}</td>
                    <td className="px-4 py-4 text-right font-mono font-bold tabular-nums">{row.total}%</td>
                    <td className="px-5 py-4 text-right"><span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700">{row.grade}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : (
        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <div><h3 className="text-sm font-bold">SS2 Science • Class Broadsheet</h3><p className="mt-1 text-[11px] text-slate-500">Illustrative subject averages · not an official record</p></div>
            <FileText className="h-4 w-4 text-primary" />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left text-xs">
              <thead className="bg-slate-50 text-[10px] uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3 font-semibold">Student</th>
                  <th className="px-4 py-3 text-right font-semibold">Mathematics</th>
                  <th className="px-4 py-3 text-right font-semibold">English</th>
                  <th className="px-4 py-3 text-right font-semibold">Physics</th>
                  <th className="px-4 py-3 text-right font-semibold">Chemistry</th>
                  <th className="px-5 py-3 text-right font-semibold">Average</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr className="hover:bg-slate-50">
                  <td className="px-5 py-4 font-semibold text-slate-800">Chidi Okafor</td>
                  <td className="px-4 py-4 text-right font-mono tabular-nums">88</td>
                  <td className="px-4 py-4 text-right font-mono tabular-nums">79</td>
                  <td className="px-4 py-4 text-right font-mono tabular-nums">84</td>
                  <td className="px-4 py-4 text-right font-mono tabular-nums">82</td>
                  <td className="px-5 py-4 text-right font-mono font-bold text-primary tabular-nums">83.3%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      )}

      <p className="text-center text-[11px] text-slate-500">
        To view a verified report card, use the existing <Link href="/check-result" className="font-semibold text-primary hover:underline">result verification service</Link>.
      </p>
    </div>
  );
}
