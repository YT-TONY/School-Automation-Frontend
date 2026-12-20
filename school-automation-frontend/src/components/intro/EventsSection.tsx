// src/components/intro/EventsSection.tsx
'use client';

import React from 'react';
import Link from 'next/link';
import { SchoolEvent, DerivedPalette } from '@/types/theme';
import { Calendar, MapPin, ChevronRight } from 'lucide-react';

interface EventsSectionProps {
  events: SchoolEvent[];
  palette: DerivedPalette;
}

function formatEventDate(iso: string) {
  const parsed = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return iso;
  return parsed.toLocaleDateString('en-NG', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export const EventsSection: React.FC<EventsSectionProps> = ({ events, palette }) => {
  const displayEvents = events.slice(0, 3);
  if (displayEvents.length === 0) return null;

  return (
    <section className="py-16 sm:py-20 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {/* Primary-Color Left Anchor Block (Matches Reference) */}
          <div
            className="p-7 sm:p-8 flex flex-col justify-between min-h-52.5 shadow-sm"
            style={{
              backgroundColor: palette.primary,
              color: palette.textOnPrimary || '#FFFFFF',
            }}
          >
            <div className="space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-widest opacity-80">
                School Calendar
              </p>
              <h2 className="font-serif text-3xl font-bold leading-tight">
                News and Events
              </h2>
            </div>

            <Link
              href="/events"
              className="inline-flex items-center gap-1.5 text-xs font-semibold opacity-95 hover:opacity-100 hover:underline pt-6"
            >
              <span>View all events & recaps</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Crisp Dynamic Event Cards */}
          {displayEvents.map((evt) => (
            <Link
              key={evt.id}
              href={`/events?event=${encodeURIComponent(evt.slug)}`}
              className="group bg-slate-50/70 hover:bg-white border border-slate-200/80 hover:border-slate-300 p-6 flex flex-col justify-between transition-all duration-200 hover:shadow-md"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full"
                    style={{
                      backgroundColor: palette.primarySubtle,
                      color: palette.primary,
                    }}
                  >
                    {evt.category}
                  </span>
                  <span className="text-[11px] font-semibold text-slate-500 inline-flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {formatEventDate(evt.dateIso)}
                  </span>
                </div>

                <h3 className="font-serif text-lg font-bold text-slate-900 leading-snug group-hover:underline">
                  {evt.title}
                </h3>

                <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                  {evt.summary}
                </p>
              </div>

              <div className="pt-5 mt-4 border-t border-slate-200/70 flex items-center justify-between text-[11px] text-slate-500">
                <span className="inline-flex items-center gap-1 truncate pr-2">
                  <MapPin className="w-3 h-3 shrink-0" />
                  <span className="truncate">{evt.venue || 'School Campus'}</span>
                </span>
                <ChevronRight
                  className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                  style={{ color: palette.primary }}
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};