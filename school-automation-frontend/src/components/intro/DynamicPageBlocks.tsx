// src/components/intro/DynamicPageBlocks.tsx
'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { PageBlock, DerivedPalette } from '@/types/theme';
import { ChevronRight, ChevronDown, FileDown } from 'lucide-react';

interface DynamicPageBlocksProps {
  blocks: PageBlock[];
  palette: DerivedPalette;
  accentColor?: string;
}

export const DynamicPageBlocks: React.FC<DynamicPageBlocksProps> = ({
  blocks,
  palette,
  accentColor = '#D97706',
}) => {
  const [openFaqKey, setOpenFaqKey] = useState<string | null>(null);

  return (
    <div className="divide-y divide-slate-100">
      {blocks.map((block, idx) => {
        if (block.type === 'RICH_TEXT') {
          return (
            <section key={idx} className="max-w-4xl mx-auto px-4 sm:px-6 py-14 space-y-4">
              {block.heading && (
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900">
                  {block.heading}
                </h2>
              )}
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed whitespace-pre-line">
                {block.body}
              </p>
            </section>
          );
        }

        if (block.type === 'STATS_ROW') {
          return (
            <section key={idx} className="bg-[#F8FAFC] py-12 px-4 sm:px-6">
              <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
                {block.items.map((item, i) => (
                  <div key={i} className="space-y-1">
                    <p
                      className="font-serif text-3xl sm:text-4xl font-bold"
                      style={{ color: palette.primary }}
                    >
                      {item.value}
                    </p>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          );
        }

        if (block.type === 'SPLIT_MEDIA') {
          return (
            <section key={idx} className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div
                  className={`lg:col-span-6 ${
                    block.imageSide === 'RIGHT' ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="relative h-72 sm:h-96 bg-slate-100 overflow-hidden">
                    <Image
                      src={block.imageUrl}
                      alt={block.heading}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  </div>
                </div>
                <div
                  className={`lg:col-span-6 space-y-4 ${
                    block.imageSide === 'RIGHT' ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <h2 className="font-serif text-3xl font-bold text-slate-900">
                    {block.heading}
                  </h2>
                  <div className="h-0.5 w-14" style={{ backgroundColor: accentColor }} />
                  <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                    {block.body}
                  </p>
                  {block.ctaLabel && block.ctaHref && (
                    <div className="pt-2">
                      <Link
                        href={block.ctaHref}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-wider border"
                        style={{ borderColor: palette.primary, color: palette.primary }}
                      >
                        <span>{block.ctaLabel}</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </section>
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
            <section key={idx} className="max-w-7xl mx-auto px-4 sm:px-6 py-16 space-y-8">
              {block.heading && (
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900">
                  {block.heading}
                </h2>
              )}
              <div className={`grid grid-cols-1 ${cols} gap-6`}>
                {block.items.map((card, i) => (
                  <div
                    key={i}
                    className="bg-white border border-slate-200/80 overflow-hidden flex flex-col justify-between"
                  >
                    {card.imageUrl && (
                      <div className="relative h-48 bg-slate-100">
                        <Image
                          src={card.imageUrl}
                          alt={card.title}
                          fill
                          className="object-cover"
                          unoptimized
                        />
                      </div>
                    )}
                    <div className="p-6 space-y-2 flex-1">
                      {card.meta && (
                        <p
                          className="text-[11px] font-bold uppercase tracking-wider"
                          style={{ color: palette.primary }}
                        >
                          {card.meta}
                        </p>
                      )}
                      <h3 className="font-serif text-xl font-bold text-slate-900">
                        {card.title}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {card.description}
                      </p>
                    </div>
                    {card.href && (
                      <Link
                        href={card.href}
                        className="px-6 py-3 border-t border-slate-100 inline-flex items-center gap-1 text-xs font-bold hover:underline"
                        style={{ color: palette.primary }}
                      >
                        Explore <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            </section>
          );
        }

        if (block.type === 'GALLERY') {
          return (
            <section key={idx} className="max-w-7xl mx-auto px-4 sm:px-6 py-16 space-y-6">
              {block.heading && (
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900">
                  {block.heading}
                </h2>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {block.images.map((img, i) => (
                  <figure key={i} className="space-y-2">
                    <div className="relative h-56 bg-slate-100 overflow-hidden">
                      <Image
                        src={img.url}
                        alt={img.caption || `Gallery photo ${i + 1}`}
                        fill
                        className="object-cover"
                        unoptimized
                      />
                    </div>
                    {img.caption && (
                      <figcaption className="text-xs text-slate-500">{img.caption}</figcaption>
                    )}
                  </figure>
                ))}
              </div>
            </section>
          );
        }

        if (block.type === 'FAQ') {
          return (
            <section key={idx} className="max-w-4xl mx-auto px-4 sm:px-6 py-16 space-y-6">
              {block.heading && (
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900">
                  {block.heading}
                </h2>
              )}
              <div className="divide-y divide-slate-200 border-y border-slate-200">
                {block.items.map((item, i) => {
                  const key = `${idx}-${i}`;
                  const isOpen = openFaqKey === key;
                  return (
                    <div key={key} className="py-4">
                      <button
                        type="button"
                        onClick={() => setOpenFaqKey(isOpen ? null : key)}
                        className="w-full flex items-center justify-between gap-4 text-left text-sm font-bold text-slate-900 cursor-pointer"
                      >
                        <span>{item.question}</span>
                        <ChevronDown
                          className={`w-4 h-4 shrink-0 transition-transform ${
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
            </section>
          );
        }

        if (block.type === 'DOWNLOADS') {
          return (
            <section key={idx} className="max-w-4xl mx-auto px-4 sm:px-6 py-14 space-y-5">
              {block.heading && (
                <h2 className="font-serif text-2xl font-bold text-slate-900">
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
                    className="flex items-center justify-between gap-4 p-4 border border-slate-200 bg-white hover:bg-slate-50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <FileDown className="w-5 h-5" style={{ color: palette.primary }} />
                      <div>
                        <p className="text-sm font-bold text-slate-900">{file.label}</p>
                        {file.meta && <p className="text-[11px] text-slate-500">{file.meta}</p>}
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </a>
                ))}
              </div>
            </section>
          );
        }

        if (block.type === 'QUOTE') {
          return (
            <section key={idx} className="max-w-3xl mx-auto px-4 sm:px-6 py-16 text-center space-y-4">
              <blockquote className="font-serif italic text-xl sm:text-2xl text-slate-800 leading-relaxed">
                &ldquo;{block.text}&rdquo;
              </blockquote>
              {block.attribution && (
                <p
                  className="text-xs font-bold uppercase tracking-widest"
                  style={{ color: palette.primary }}
                >
                  — {block.attribution}
                </p>
              )}
            </section>
          );
        }

        if (block.type === 'CTA') {
          return (
            <section key={idx} className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
              <div
                className="p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-5"
                style={{
                  backgroundColor: palette.primary,
                  color: palette.textOnPrimary || '#FFFFFF',
                }}
              >
                <div>
                  <h2 className="font-serif text-2xl font-bold">{block.title}</h2>
                  {block.subtitle && <p className="text-xs sm:text-sm opacity-85 mt-1">{block.subtitle}</p>}
                </div>
                <Link
                  href={block.buttonHref}
                  className="px-6 py-3 text-xs font-bold uppercase tracking-wider bg-white/15 hover:bg-white/25 border border-white/30 shrink-0"
                >
                  {block.buttonLabel}
                </Link>
              </div>
            </section>
          );
        }

        return null;
      })}
    </div>
  );
};