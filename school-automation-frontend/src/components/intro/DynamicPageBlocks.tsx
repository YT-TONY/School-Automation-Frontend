// src/components/intro/DynamicPageBlocks.tsx
'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { PageBlock, DerivedPalette } from '@/types/theme';
import { ScrollReveal } from '@/components/intro/ScrollReveal';
import { ChevronRight, ChevronDown, FileDown } from 'lucide-react';

interface DynamicPageBlocksProps {
  blocks: PageBlock[];
  palette: DerivedPalette;
  accentColor?: string;
}

export const DynamicPageBlocks: React.FC<DynamicPageBlocksProps> = ({
  blocks,
  palette,
}) => {
  const [openFaqKey, setOpenFaqKey] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <div className="py-8 sm:py-12 space-y-6">
      {blocks.map((block, idx) => {
        if (block.type === 'RICH_TEXT') {
          return (
            <ScrollReveal key={idx} className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-4">
              {block.heading && (
                <h2 className="font-sans text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
                  {block.heading}
                </h2>
              )}
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed whitespace-pre-line">
                {block.body}
              </p>
            </ScrollReveal>
          );
        }

        if (block.type === 'STATS_ROW') {
          return (
            <ScrollReveal key={idx} className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
              <div className="rounded-3xl bg-white border border-slate-200/70 shadow-xs p-8 sm:p-10 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
                {block.items.map((item, i) => (
                  <div key={i} className="space-y-1.5">
                    <p
                      className="font-sans tabular-nums text-3xl sm:text-4xl font-semibold tracking-tight"
                      style={{ color: palette.primary }}
                    >
                      {item.value}
                    </p>
                    <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          );
        }

        if (block.type === 'SPLIT_MEDIA') {
          const imgKey = `split-${idx}`;
          return (
            <ScrollReveal key={idx} className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
              <div className="rounded-4xl bg-white border border-slate-200/70 shadow-xs overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
                <div
                  className={`lg:col-span-6 relative h-72 sm:h-100 bg-slate-100 ${
                    block.imageSide === 'RIGHT' ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  {!failedImages[imgKey] ? (
                    <Image
                      src={block.imageUrl}
                      alt={block.heading}
                      fill
                      className="object-cover"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [imgKey]: true }))
                      }
                      unoptimized
                    />
                  ) : (
                    <div
                      className="absolute inset-0"
                      style={{ backgroundColor: palette.primarySubtle }}
                    />
                  )}
                </div>
                <div
                  className={`lg:col-span-6 p-7 sm:p-12 space-y-4 ${
                    block.imageSide === 'RIGHT' ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <h2 className="font-sans text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
                    {block.heading}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                    {block.body}
                  </p>
                  {block.ctaLabel && block.ctaHref && (
                    <div className="pt-2">
                      <Link
                        href={block.ctaHref}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs font-semibold transition-transform hover:-translate-y-0.5"
                        style={{
                          backgroundColor: palette.primary,
                          color: palette.textOnPrimary || '#FFFFFF',
                        }}
                      >
                        <span>{block.ctaLabel}</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </ScrollReveal>
          );
        }

        if (block.type === 'CARDS_GRID') {
          const cols =
            block.columns === 4
              ? 'lg:grid-cols-4'
              : block.columns === 2
              ? 'md:grid-cols-2'
              : 'md:grid-cols-3';

          return (
            <ScrollReveal key={idx} className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
              {block.heading && (
                <h2 className="font-sans text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
                  {block.heading}
                </h2>
              )}
              <div className={`grid grid-cols-1 ${cols} gap-6`}>
                {block.items.map((card, i) => {
                  const imgKey = `card-${idx}-${i}`;
                  return (
                    <div
                      key={i}
                      className="rounded-3xl bg-white border border-slate-200/70 shadow-xs overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                    >
                      {card.imageUrl && !failedImages[imgKey] && (
                        <div className="relative h-48 bg-slate-100">
                          <Image
                            src={card.imageUrl}
                            alt={card.title}
                            fill
                            className="object-cover"
                            onError={() =>
                              setFailedImages((prev) => ({ ...prev, [imgKey]: true }))
                            }
                            unoptimized
                          />
                        </div>
                      )}
                      <div className="p-6 sm:p-7 space-y-2 flex-1">
                        {card.meta && (
                          <p
                            className="text-[11px] font-semibold uppercase tracking-wider tabular-nums"
                            style={{ color: palette.primary }}
                          >
                            {card.meta}
                          </p>
                        )}
                        <h3 className="font-sans text-lg font-semibold tracking-tight text-slate-900">
                          {card.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {card.description}
                        </p>
                      </div>
                      {card.href && (
                        <Link
                          href={card.href}
                          className="px-6 py-3.5 border-t border-slate-100 inline-flex items-center gap-1 text-xs font-semibold hover:underline"
                          style={{ color: palette.primary }}
                        >
                          Explore <ChevronRight className="w-3.5 h-3.5" />
                        </Link>
                      )}
                    </div>
                  );
                })}
              </div>
            </ScrollReveal>
          );
        }

        if (block.type === 'GALLERY') {
          return (
            <ScrollReveal key={idx} className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
              {block.heading && (
                <h2 className="font-sans text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
                  {block.heading}
                </h2>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {block.images.map((img, i) => (
                  <figure key={i} className="space-y-2">
                    <div className="relative h-56 rounded-3xl bg-slate-100 overflow-hidden shadow-xs">
                      <Image
                        src={img.url}
                        alt={img.caption || `Gallery photo ${i + 1}`}
                        fill
                        className="object-cover"
                        unoptimized
                      />
                    </div>
                    {img.caption && (
                      <figcaption className="text-xs text-slate-500 px-1">{img.caption}</figcaption>
                    )}
                  </figure>
                ))}
              </div>
            </ScrollReveal>
          );
        }

        if (block.type === 'FAQ') {
          return (
            <ScrollReveal key={idx} className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-5">
              {block.heading && (
                <h2 className="font-sans text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
                  {block.heading}
                </h2>
              )}
              <div className="rounded-3xl bg-white border border-slate-200/70 divide-y divide-slate-100 px-6">
                {block.items.map((item, i) => {
                  const key = `${idx}-${i}`;
                  const isOpen = openFaqKey === key;
                  return (
                    <div key={key} className="py-5">
                      <button
                        type="button"
                        onClick={() => setOpenFaqKey(isOpen ? null : key)}
                        className="w-full flex items-center justify-between gap-4 text-left text-sm font-semibold text-slate-900 cursor-pointer"
                      >
                        <span>{item.question}</span>
                        <ChevronDown
                          className={`w-4 h-4 shrink-0 text-slate-500 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-2.5">
                          {item.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </ScrollReveal>
          );
        }

        if (block.type === 'DOWNLOADS') {
          return (
            <ScrollReveal key={idx} className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-5">
              {block.heading && (
                <h2 className="font-sans text-2xl font-semibold tracking-tight text-slate-900">
                  {block.heading}
                </h2>
              )}
              <div className="space-y-3">
                {block.files.map((file, i) => (
                  <a
                    key={i}
                    href={file.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl border border-slate-200/70 bg-white hover:bg-slate-50 transition-all hover:-translate-y-0.5 shadow-xs"
                  >
                    <div className="flex items-center gap-3.5">
                      <div
                        className="h-10 w-10 rounded-xl flex items-center justify-center shrink-0"
                        style={{ backgroundColor: palette.primarySubtle, color: palette.primary }}
                      >
                        <FileDown className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-900">{file.label}</p>
                        {file.meta && <p className="text-[11px] text-slate-500">{file.meta}</p>}
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </a>
                ))}
              </div>
            </ScrollReveal>
          );
        }

        if (block.type === 'QUOTE') {
          return (
            <ScrollReveal key={idx} className="max-w-3xl mx-auto px-4 sm:px-6 py-10 text-center">
              <div className="rounded-3xl bg-white border border-slate-200/70 p-10 space-y-4">
                <blockquote className="font-sans text-xl sm:text-2xl font-medium text-slate-800 leading-snug tracking-tight">
                  &ldquo;{block.text}&rdquo;
                </blockquote>
                {block.attribution && (
                  <p
                    className="text-xs font-semibold uppercase tracking-widest"
                    style={{ color: palette.primary }}
                  >
                    {block.attribution}
                  </p>
                )}
              </div>
            </ScrollReveal>
          );
        }

        if (block.type === 'CTA') {
          return (
            <ScrollReveal key={idx} className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
              <div
                className="rounded-3xl p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-5 shadow-md"
                style={{
                  backgroundColor: palette.primary,
                  color: palette.textOnPrimary || '#FFFFFF',
                }}
              >
                <div>
                  <h2 className="font-sans text-2xl font-semibold tracking-tight">{block.title}</h2>
                  {block.subtitle && <p className="text-xs sm:text-sm opacity-85 mt-1">{block.subtitle}</p>}
                </div>
                <Link
                  href={block.buttonHref}
                  className="px-6 py-3 rounded-2xl text-xs font-semibold bg-white/18 hover:bg-white/28 border border-white/25 shrink-0"
                >
                  {block.buttonLabel}
                </Link>
              </div>
            </ScrollReveal>
          );
        }

        return null;
      })}
    </div>
  );
};