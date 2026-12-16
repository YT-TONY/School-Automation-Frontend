'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { SuperAdminSidebar } from '@/components/super-admin/SuperAdminSidebar';
import {
  Activity,
  ArrowUpDown,
  Building2,
  CheckCircle2,
  CircleAlert,
  ExternalLink,
  Globe2,
  Layers3,
  Search,
} from 'lucide-react';
import {
  superAdminService,
  TenantSchoolRecord,
} from '@/services/superAdminService';

type TenantFilter = 'all' | 'tier1' | 'tier2' | 'attention';

export default function SuperAdminDashboardPage() {
  const [schools, setSchools] = useState<TenantSchoolRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [filter, setFilter] = useState<TenantFilter>('all');
  const [search, setSearch] = useState('');
  const [updateError, setUpdateError] = useState('');

  useEffect(() => {
    let active = true;
    superAdminService
      .listSchools()
      .then((data) => {
        if (active) setSchools(data);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const handleToggleTier = async (school: TenantSchoolRecord) => {
    const nextTier: 1 | 2 = school.tier === 1 ? 2 : 1;
    setUpdatingId(school.id);
    setUpdateError('');
    try {
      const updatedSchool = await superAdminService.updateSchoolTier(school.id, nextTier);
      setSchools((previous) =>
        previous.map((item) => (item.id === school.id ? { ...item, ...updatedSchool } : item))
      );
    } catch (error) {
      setUpdateError(
        error instanceof Error
          ? error.message
          : `Could not update ${school.name}'s subscription tier. Please try again.`
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const activeCount = schools.filter((school) => school.is_active).length;
  const inactiveCount = schools.length - activeCount;
  const tier2Count = schools.filter((school) => school.tier === 2).length;
  const introActiveCount = schools.filter((school) => school.has_intro_website).length;

  const filteredSchools = useMemo(() => {
    const query = search.trim().toLowerCase();
    return schools.filter((school) => {
      const matchesFilter =
        filter === 'all' ||
        (filter === 'tier1' && school.tier === 1) ||
        (filter === 'tier2' && school.tier === 2) ||
        (filter === 'attention' && !school.is_active);
      const domain = school.custom_domain || `${school.subdomain || school.slug}.schoolportal.ng`;
      const matchesSearch =
        !query ||
        `${school.name} ${school.slug} ${domain}`.toLowerCase().includes(query);
      return matchesFilter && matchesSearch;
    });
  }, [filter, schools, search]);

  const metrics = [
    {
      label: 'Total schools',
      value: schools.length,
      detail: 'Registered school tenants',
      icon: Building2,
      color: 'bg-blue-50 text-blue-700',
    },
    {
      label: 'Active tenants',
      value: activeCount,
      detail: 'Currently active portals',
      icon: CheckCircle2,
      color: 'bg-emerald-50 text-emerald-700',
    },
    {
      label: 'Tier 2 Complete',
      value: tier2Count,
      detail: 'Full school management OS',
      icon: Layers3,
      color: 'bg-indigo-50 text-indigo-700',
    },
    {
      label: 'Public websites',
      value: introActiveCount,
      detail: 'White-label intro sites enabled',
      icon: Globe2,
      color: 'bg-amber-50 text-amber-700',
    },
  ];

  const filterOptions: Array<{ value: TenantFilter; label: string; count: number }> = [
    { value: 'all', label: 'All schools', count: schools.length },
    { value: 'tier2', label: 'Tier 2', count: tier2Count },
    { value: 'tier1', label: 'Tier 1', count: schools.length - tier2Count },
    { value: 'attention', label: 'Needs attention', count: inactiveCount },
  ];

  return (
    <div className="flex min-h-screen bg-[#f7f8fc]">
      <SuperAdminSidebar activePage="overview" />

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 px-4 py-4 backdrop-blur sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div>
                <h1 className="text-lg font-bold tracking-tight text-slate-950">Platform overview</h1>
                <p className="text-xs text-slate-500">Manage school tenants and portal health</p>
              </div>
              <span className="hidden rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold text-indigo-800 sm:inline-flex">
                Super Admin
              </span>
            </div>

            <div className="flex w-full items-center gap-3 sm:w-auto">
              <label className="relative hidden w-64 md:block">
                <span className="sr-only">Search schools</span>
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search schools or domains"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100"
                />
              </label>
              <Link href="/super-admin/onboarding" className="ml-auto sm:ml-0">
                <span className="inline-flex h-8 items-center justify-center gap-1.5 rounded-xl bg-[#00236F] px-3 text-xs font-medium text-white shadow-sm transition hover:bg-indigo-900">
                  <Building2 className="h-4 w-4" />
                  Onboard a school
                </span>
              </Link>
            </div>
          </div>
        </header>

        <main id="overview" className="mx-auto w-full max-w-[1440px] flex-1 space-y-6 p-4 sm:p-6 lg:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-slate-800">Tenant health &amp; platform operations</p>
              <p className="mt-1 text-sm text-slate-500">
                Review school plans, branding, and portal availability.
              </p>
            </div>
          </div>

          <section aria-label="Platform metrics" className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {metrics.map(({ label, value, detail, icon: Icon, color }) => (
              <Card key={label} className="flex min-h-32 items-center justify-between gap-4 p-5">
                <div>
                  <p className="text-xs font-semibold text-slate-500">{label}</p>
                  <p className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
                    {isLoading ? <span className="text-slate-300">—</span> : value}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{detail}</p>
                </div>
                <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${color}`}>
                  <Icon className="h-5 w-5" />
                </span>
              </Card>
            ))}
          </section>

          {updateError && (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
            >
              <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" />
              <p>{updateError}</p>
            </div>
          )}

          <div className="grid items-start gap-6 xl:grid-cols-12">
            <section id="schools" className="min-w-0 xl:col-span-8">
              <Card className="overflow-hidden">
                <div className="space-y-4 border-b border-slate-200 p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="text-base font-bold text-slate-950">Schools / Tenants</h2>
                      <p className="mt-1 text-xs text-slate-500">Manage subscriptions and school portals</p>
                    </div>
                    <span className="text-xs text-slate-500">
                      {filteredSchools.length} {filteredSchools.length === 1 ? 'school' : 'schools'}
                    </span>
                  </div>

                  <label className="relative block md:hidden">
                    <span className="sr-only">Search schools</span>
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type="search"
                      value={search}
                      onChange={(event) => setSearch(event.target.value)}
                      placeholder="Filter by school or domain"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm outline-none focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100"
                    />
                  </label>

                  <div className="flex flex-wrap gap-2" role="group" aria-label="Filter schools by tier or status">
                    {filterOptions.map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        aria-pressed={filter === option.value}
                        onClick={() => setFilter(option.value)}
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                          filter === option.value
                            ? 'bg-[#00236F] text-white'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {option.label} <span className="ml-1 opacity-75">{option.count}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {isLoading ? (
                  <div className="p-10 text-center text-sm text-slate-500">Loading tenant directory…</div>
                ) : filteredSchools.length === 0 ? (
                  <div className="flex flex-col items-center px-6 py-12 text-center">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
                      <Search className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 text-sm font-bold text-slate-900">No schools match these filters</h3>
                    <p className="mt-1 max-w-sm text-xs leading-5 text-slate-500">
                      Try a different search or reset the filters to view all school tenants.
                    </p>
                    <Button
                      type="button"
                      size="sm"
                      className="mt-4"
                      onClick={() => {
                        setSearch('');
                        setFilter('all');
                      }}
                    >
                      Reset filters
                    </Button>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[760px] text-left text-sm">
                      <thead>
                        <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase tracking-wide text-slate-500">
                          <th scope="col" className="px-5 py-3">School</th>
                          <th scope="col" className="px-5 py-3">Domain</th>
                          <th scope="col" className="px-5 py-3">Tier</th>
                          <th scope="col" className="px-5 py-3">Status</th>
                          <th scope="col" className="px-5 py-3 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filteredSchools.map((school) => {
                          const domain =
                            school.custom_domain ||
                            `${school.subdomain || school.slug}.schoolportal.ng`;
                          return (
                            <tr key={school.id} className="transition-colors hover:bg-slate-50">
                              <td className="px-5 py-4">
                                <div className="flex items-center gap-3">
                                  <span
                                    className="h-9 w-9 shrink-0 rounded-xl border border-black/5"
                                    style={{ backgroundColor: school.primary_color || '#00236F' }}
                                    aria-hidden="true"
                                  />
                                  <div className="min-w-0">
                                    <p className="truncate font-semibold text-slate-900">{school.name}</p>
                                    <p className="mt-0.5 text-xs text-slate-500">
                                      {school.motif || 'School tenant'}
                                    </p>
                                  </div>
                                </div>
                              </td>
                              <td className="max-w-56 truncate px-5 py-4 font-mono text-xs text-slate-600" title={domain}>
                                {domain}
                              </td>
                              <td className="px-5 py-4">
                                <span
                                  className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                                    school.tier === 2
                                      ? 'bg-indigo-50 text-indigo-800'
                                      : 'bg-amber-50 text-amber-800'
                                  }`}
                                >
                                  Tier {school.tier} {school.tier === 2 ? 'Complete' : 'Starter'}
                                </span>
                              </td>
                              <td className="px-5 py-4">
                                {school.is_active ? (
                                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                                    <CheckCircle2 className="h-4 w-4" /> Active
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700">
                                    <CircleAlert className="h-4 w-4" /> Needs attention
                                  </span>
                                )}
                              </td>
                              <td className="px-5 py-4 text-right">
                                <div className="inline-flex items-center justify-end gap-2">
                                  <Link
                                    href={`/?tenant=${encodeURIComponent(school.slug)}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label={`Preview ${school.name}`}
                                    className="inline-flex h-8 items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-medium text-slate-700 transition hover:bg-slate-100"
                                  >
                                    <ExternalLink className="h-3.5 w-3.5" />
                                    View
                                  </Link>
                                  <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    isLoading={updatingId === school.id}
                                    onClick={() => handleToggleTier(school)}
                                  >
                                    <ArrowUpDown className="h-3.5 w-3.5" />
                                    {school.tier === 1 ? 'Upgrade' : 'Set Tier 1'}
                                  </Button>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </Card>
            </section>

            <aside className="xl:col-span-4">
              <Card className="p-5">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-sm font-bold text-slate-950">Recent tenant activity</h2>
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-semibold text-slate-500">
                    Activity log
                  </span>
                </div>
                <div className="flex min-h-56 flex-col items-center justify-center py-8 text-center">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-50 text-indigo-700">
                    <Activity className="h-5 w-5" />
                  </span>
                  <p className="mt-3 text-sm font-semibold text-slate-800">No activity events yet</p>
                  <p className="mt-1 max-w-xs text-xs leading-5 text-slate-500">
                    Tenant events will appear here when the activity feed is available.
                  </p>
                </div>
              </Card>
            </aside>
          </div>
        </main>
      </div>
    </div>
  );
}
