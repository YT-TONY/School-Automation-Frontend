// src/utils/colorEngine.ts
import { DerivedPalette, GlassTintStrength } from '@/types/theme';

export interface PaletteOptions {
  accentHex?: string;
  glassTintStrength?: GlassTintStrength;
  headlineAccentColor?: string;
  bodyTextColor?: string;
  mutedTextColor?: string;
  eyebrowColor?: string;
  footerTintColor?: string;
  skeletonBaseColor?: string;
  skeletonShimmerColor?: string;
}

function normalizeHex(hex: string | undefined, fallback: string): string {
  if (!hex) return fallback;
  const cleaned = hex.trim().replace('#', '');
  if (/^[0-9a-fA-F]{3}$/.test(cleaned)) {
    return (
      '#' +
      cleaned
        .split('')
        .map((c) => c + c)
        .join('')
        .toUpperCase()
    );
  }
  if (/^[0-9a-fA-F]{6}$/.test(cleaned)) {
    return `#${cleaned.toUpperCase()}`;
  }
  return fallback;
}

function hexToRgb(hex: string): [number, number, number] {
  const safe = normalizeHex(hex, '#1E3A8A').slice(1);
  return [
    parseInt(safe.slice(0, 2), 16),
    parseInt(safe.slice(2, 4), 16),
    parseInt(safe.slice(4, 6), 16),
  ];
}

function rgbToHex(r: number, g: number, b: number): string {
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  return (
    '#' +
    [clamp(r), clamp(g), clamp(b)]
      .map((v) => v.toString(16).padStart(2, '0'))
      .join('')
      .toUpperCase()
  );
}

export function hexToRgba(hex: string, alpha: number): string {
  const [r, g, b] = hexToRgb(hex);
  const clamped = Math.max(0, Math.min(1, alpha));
  return `rgba(${r}, ${g}, ${b}, ${clamped})`;
}

export function mixHex(hexA: string, hexB: string, weightA: number): string {
  const w = Math.max(0, Math.min(1, weightA));
  const [r1, g1, b1] = hexToRgb(hexA);
  const [r2, g2, b2] = hexToRgb(hexB);
  return rgbToHex(
    r1 * w + r2 * (1 - w),
    g1 * w + g2 * (1 - w),
    b1 * w + b2 * (1 - w)
  );
}

export function adjustLuminance(hex: string, delta: number): string {
  const [r, g, b] = hexToRgb(hex);
  const adjust = (c: number) =>
    Math.round(Math.min(Math.max(0, c + c * delta), 255));
  return rgbToHex(adjust(r), adjust(g), adjust(b));
}

function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function getContrastRatio(hexA: string, hexB: string): number {
  const l1 = relativeLuminance(hexA);
  const l2 = relativeLuminance(hexB);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export function getContrastTextColor(hex: string): '#FFFFFF' | '#0F172A' {
  const whiteRatio = getContrastRatio(hex, '#FFFFFF');
  const darkRatio = getContrastRatio(hex, '#0F172A');
  return whiteRatio >= 4.5 || whiteRatio >= darkRatio ? '#FFFFFF' : '#0F172A';
}

const TINT_PRESETS: Record<
  GlassTintStrength,
  { surface: number; border: number; shadow: number; skelBase: number; skelShim: number }
> = {
  subtle: { surface: 0.035, border: 0.1, shadow: 0.12, skelBase: 0.08, skelShim: 0.14 },
  medium: { surface: 0.065, border: 0.16, shadow: 0.18, skelBase: 0.11, skelShim: 0.2 },
  vivid: { surface: 0.11, border: 0.24, shadow: 0.24, skelBase: 0.14, skelShim: 0.26 },
};

export function generateDerivedPalette(
  primaryHex: string,
  options: PaletteOptions = {}
): DerivedPalette {
  const primary = normalizeHex(primaryHex, '#1E3A8A');
  const accent = normalizeHex(options.accentHex, '#D97706');
  const strength = options.glassTintStrength || 'medium';
  const preset = TINT_PRESETS[strength];

  const primaryHover = adjustLuminance(primary, -0.12);
  const primarySubtle = hexToRgba(primary, 0.06);
  const primaryBorder = hexToRgba(primary, 0.18);
  const textOnPrimary = getContrastTextColor(primary);

  // Subtle brand-tinted text tones for letter-level visual cohesion
  const bodyText = normalizeHex(options.bodyTextColor, mixHex(primary, '#0F172A', 0.14));
  const mutedText = normalizeHex(options.mutedTextColor, mixHex(primary, '#64748B', 0.16));
  const eyebrow = normalizeHex(
    options.eyebrowColor,
    getContrastRatio(primary, '#FFFFFF') >= 4.5 ? primary : mixHex(primary, '#0F172A', 0.55)
  );
  const accentText = normalizeHex(
    options.headlineAccentColor,
    getContrastRatio(accent, '#0F172A') >= 3.0 ? accent : mixHex(accent, '#FFFFFF', 0.6)
  );

  // Tinted iOS-style liquid glass variables
  const glassTint = mixHex(primary, '#FFFFFF', preset.surface);
  const glassBg = hexToRgba(glassTint, 0.74);
  const glassBorder = hexToRgba(mixHex(primary, '#FFFFFF', 0.35), preset.border + 0.12);
  const glassShadow = `0 20px 48px -20px ${hexToRgba(primary, preset.shadow)}`;

  // Brand-tinted dark footer derived from primary
  const footerBg = normalizeHex(
    options.footerTintColor,
    mixHex(primary, '#070B14', 0.28)
  );
  const footerSurface = hexToRgba('#FFFFFF', 0.06);
  const footerBorder = hexToRgba(mixHex(accent, '#FFFFFF', 0.65), 0.14);
  const footerText = '#F8FAFC';
  const footerMuted = hexToRgba(mixHex(primary, '#E2E8F0', 0.18), 0.78);

  // Brand-tinted skeleton shimmer tokens
  const skeletonBase =
    options.skeletonBaseColor || hexToRgba(primary, preset.skelBase);
  const skeletonShimmer =
    options.skeletonShimmerColor || hexToRgba(accent, preset.skelShim);

  return {
    primary,
    primaryHover,
    primarySubtle,
    primaryBorder,
    textOnPrimary,
    accent,
    accentText,
    bodyText,
    mutedText,
    eyebrow,
    glassBg,
    glassBorder,
    glassShadow,
    footerBg,
    footerSurface,
    footerBorder,
    footerText,
    footerMuted,
    skeletonBase,
    skeletonShimmer,
  };
}