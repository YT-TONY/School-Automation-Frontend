// src/components/intro/PageSkeleton.tsx
'use client';

import React from 'react';

export const HeroTextSkeleton: React.FC = () => (
  <div className="max-w-xl space-y-4" aria-hidden="true">
    <div className="space-y-2.5">
      <div className="nx-skeleton-dark h-10 sm:h-12 w-[88%] rounded-2xl" />
      <div className="nx-skeleton-dark h-10 sm:h-12 w-[62%] rounded-2xl" />
    </div>
    <div className="space-y-2 pt-1">
      <div className="nx-skeleton-dark h-4 w-[82%] rounded-full" />
      <div className="nx-skeleton-dark h-4 w-[58%] rounded-full" />
    </div>
    <div className="pt-2">
      <div className="nx-skeleton-dark h-10 w-44 rounded-2xl" />
    </div>
  </div>
);

export const PageSkeleton: React.FC = () => (
  <div
    role="status"
    aria-live="polite"
    aria-label="Loading school website"
    className="min-h-screen bg-[#FBFBFD]"
  >
    {/* Utility + Navbar Placeholder */}
    <div className="h-8 w-full nx-skeleton opacity-70 hidden sm:block" />
    <div className="bg-white border-b border-slate-200/60">
      <div className="w-full max-w-[1540px] mx-auto px-5 sm:px-8 lg:px-12 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3.5">
          <div className="nx-skeleton h-11 w-11 rounded-2xl" />
          <div className="space-y-2">
            <div className="nx-skeleton h-4 w-40 rounded-full" />
            <div className="nx-skeleton h-2.5 w-28 rounded-full" />
          </div>
        </div>
        <div className="hidden lg:flex items-center gap-6">
          {[52, 54, 72, 74, 52, 56].map((w, i) => (
            <div key={i} className="nx-skeleton h-3.5 rounded-full" style={{ width: w }} />
          ))}
        </div>
      </div>
    </div>

    {/* Hero Skeleton */}
    <div className="w-full max-w-[1540px] mx-auto px-5 sm:px-8 lg:px-12 pt-5 sm:pt-7 pb-8">
      <div className="relative h-107.5 sm:h-125 lg:h-140 rounded-[28px] sm:rounded-[34px] overflow-hidden nx-skeleton flex items-center px-6 sm:px-12 lg:px-16">
        <HeroTextSkeleton />
      </div>

      {/* Trust Strip Skeleton */}
      <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="nx-surface p-5 space-y-2">
            <div className="nx-skeleton h-2.5 w-24 rounded-full" />
            <div className="nx-skeleton h-4 w-36 rounded-full" />
          </div>
        ))}
      </div>

      {/* 3-Column Pillar Cards Skeleton */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-7">
        {[0, 1, 2].map((i) => (
          <div key={i} className="space-y-3">
            <div className="nx-skeleton h-64 w-full rounded-3xl" />
            <div className="nx-skeleton -mt-10 mx-4 h-20 rounded-2xl border border-white" />
          </div>
        ))}
      </div>
    </div>
  </div>
);