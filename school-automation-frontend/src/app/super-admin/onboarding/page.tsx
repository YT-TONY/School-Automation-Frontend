'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { SuperAdminSidebar } from '@/components/super-admin/SuperAdminSidebar';
import { TenantLivePreviewModal } from '@/components/super-admin/TenantLivePreviewModal';
import {
  superAdminService,
  OnboardTenantResponse,
} from '@/services/superAdminService';
import { BrandMotif, SchoolBranding } from '@/types/theme';
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  CreditCard,
  Eye,
  Globe2,
  Image as ImageIcon,
  LockKeyhole,
  MessageSquare,
  Palette,
  Rocket,
  Sparkles,
} from 'lucide-react';

const BRAND_PRESETS: Array<{
  name: string;
  primaryColor: string;
  accentColor: string;
  motif: BrandMotif;
}> = [
  { name: 'St. Gregory’s Navy & Gold', primaryColor: '#0F294A', accentColor: '#C9972C', motif: 'collegiate-stripe' },
  { name: 'Unity Emerald', primaryColor: '#065F46', accentColor: '#0284C7', motif: 'tech-grid' },
  { name: 'Heritage Crimson', primaryColor: '#881337', accentColor: '#B45309', motif: 'heritage-quatrefoil' },
  { name: 'Montessori Teal', primaryColor: '#0F766E', accentColor: '#EA580C', motif: 'organic-topo' },
];

const inputClass =
  'w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50';
const labelClass = 'mb-1.5 block text-xs font-semibold text-slate-700';

export default function SuperAdminOnboardingPage() {
  const [schoolName, setSchoolName] = useState("St. Gregory's College");
  const [slug, setSlug] = useState('stgregory');
  const [customDomain, setCustomDomain] = useState('');
  const [tier, setTier] = useState<1 | 2>(2);
  const [adminFullName, setAdminFullName] = useState('Rev. Fr. Emmanuel Adeyemi');
  const [adminEmail, setAdminEmail] = useState('admin@stgregory.edu.ng');
  const [adminPassword, setAdminPassword] = useState('');
  const [primaryColor, setPrimaryColor] = useState('#0F294A');
  const [accentColor, setAccentColor] = useState('#C9972C');
  const [motif, setMotif] = useState<BrandMotif>('collegiate-stripe');
  const [motto, setMotto] = useState('Pro Deo et Patria — Knowledge & Virtue');
  const [logoUrl, setLogoUrl] = useState('/watermarks/default_crest_watermark.svg');
  const [hasIntroWebsite, setHasIntroWebsite] = useState(true);
  const [heroTitle, setHeroTitle] = useState('Excellence in Character & Academic Rigor');
  const [heroSubtitle, setHeroSubtitle] = useState(
    'Nurturing future leaders through holistic moral and technological formation.'
  );
  const [heroImage, setHeroImage] = useState(
    'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&q=80&w=1600'
  );
  const [overviewBody, setOverviewBody] = useState(
    'Our serene campus, modern science laboratories, and disciplined pastoral mentorship equip students to excel in national and international examinations.'
  );
  const [contactEmail, setContactEmail] = useState('admissions@stgregory.edu.ng');
  const [contactPhone, setContactPhone] = useState('+234 803 123 4567');
  const [address, setAddress] = useState('14 College Road, Ikoyi, Lagos');
  const [bankName, setBankName] = useState('Guaranty Trust Bank');
  const [bankCode, setBankCode] = useState('058');
  const [accountNumber, setAccountNumber] = useState('0123456789');
  const [whatsappPhoneId, setWhatsappPhoneId] = useState('');
  const [whatsappToken, setWhatsappToken] = useState('');
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isDeploying, setIsDeploying] = useState(false);
  const [deployedResult, setDeployedResult] = useState<OnboardTenantResponse | null>(null);
  const [submitError, setSubmitError] = useState('');
  const [copied, setCopied] = useState(false);

  const liveBrandingPayload: SchoolBranding = {
    schoolName,
    motto,
    logoUrl,
    watermarkUrl: logoUrl,
    primaryColor,
    accentColor,
    motif,
    tier,
    hasIntroWebsite,
    introConfig: {
      heroTitle,
      heroSubtitle,
      heroImage,
      overviewStory: {
        title: `Why ${schoolName}?`,
        body: overviewBody,
        storyImage: heroImage,
      },
      featureCards: [],
      contactEmail,
      contactPhone,
      address,
    },
  };

  const handleSchoolNameChange = (value: string) => {
    setSchoolName(value);
    setSlug(value.toLowerCase().replace(/[^a-z0-9]/g, ''));
  };

  const submitForm = () => {
    const form = document.getElementById('school-onboarding-form');
    if (form instanceof HTMLFormElement) form.requestSubmit();
  };

  const handleDeploy = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError('');
    setIsDeploying(true);

    try {
      const result = await superAdminService.onboardSchool({
        school_name: schoolName.trim(),
        slug: slug.trim(),
        custom_domain: customDomain.trim() || undefined,
        tier,
        admin_full_name: adminFullName.trim(),
        admin_email: adminEmail.trim(),
        admin_password: adminPassword,
        bank_code: bankCode,
        bank_name: bankName,
        account_number: accountNumber.trim(),
        whatsapp_phone_number_id: tier === 2 ? whatsappPhoneId.trim() || undefined : undefined,
        whatsapp_access_token: tier === 2 ? whatsappToken.trim() || undefined : undefined,
        branding: {
          primaryColor,
          accentColor,
          motif,
          motto,
          logoUrl,
          watermarkUrl: logoUrl,
        },
        settings: {
          has_intro_website: hasIntroWebsite,
          intro_site_config: liveBrandingPayload.introConfig!,
        },
      });
      setDeployedResult(result);
      setIsPreviewOpen(false);
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? `Could not create the school tenant: ${error.message}`
          : 'Could not create the school tenant. Check the server connection and try again.'
      );
    } finally {
      setIsDeploying(false);
    }
  };

  const copyHandoffDetails = async () => {
    if (!deployedResult) return;
    const summary = [
      `School Portal: ${deployedResult.portal_url}`,
      `Tier: Tier ${deployedResult.school.tier}`,
      `Admin Email: ${deployedResult.admin_email}`,
      `Paystack Subaccount: ${deployedResult.paystack_subaccount_code}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setSubmitError('Unable to copy the handoff summary. Please copy the portal details manually.');
    }
  };

  return (
    <div className="flex min-h-screen bg-[#f7f8fc]">
      <SuperAdminSidebar activePage="onboarding" />

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Link
                href="/super-admin"
                className="rounded-lg px-2.5 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-950"
              >
                Overview
              </Link>
              <div className="hidden h-8 w-px bg-slate-200 sm:block" />
              <div>
                <h1 className="text-sm font-bold text-slate-950">Onboard a new school</h1>
                <p className="text-[11px] text-slate-500">Configure tenant, branding, and portal access</p>
              </div>
              <span className="hidden rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-semibold text-slate-500 sm:inline-flex">
                Draft
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Button type="button" variant="outline" size="sm" onClick={() => setIsPreviewOpen(true)}>
                <Eye className="h-4 w-4 text-indigo-700" />
                <span className="hidden sm:inline">Preview school site</span>
                <span className="sm:hidden">Preview</span>
              </Button>
              <Button type="button" size="sm" isLoading={isDeploying} onClick={submitForm}>
                <Rocket className="h-4 w-4" />
                <span className="hidden sm:inline">Create &amp; deploy</span>
                <span className="sm:hidden">Deploy</span>
              </Button>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1440px] flex-1 space-y-6 p-4 sm:p-6 lg:p-8">
          <nav
            aria-label="Onboarding sections"
            className="grid grid-cols-2 gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm lg:grid-cols-4"
          >
            {[
              { label: 'Identity & tier', href: '#identity', number: '1' },
              { label: 'Branding & motif', href: '#branding', number: '2' },
              { label: 'Public website', href: '#website', number: '3' },
              { label: 'Payments & API', href: '#integrations', number: '4' },
            ].map((step) => (
              <a
                key={step.href}
                href={step.href}
                className="flex items-center gap-2.5 rounded-xl bg-slate-50 px-3 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-900"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#00236F] text-[11px] text-white">
                  {step.number}
                </span>
                {step.label}
              </a>
            ))}
          </nav>

          {deployedResult && (
            <section
              role="status"
              className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 sm:p-6"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700" />
                  <div>
                    <h2 className="text-base font-bold text-emerald-950">
                      {deployedResult.school.name} was deployed successfully
                    </h2>
                    <p className="mt-1 text-sm text-emerald-900">
                      The tenant has been created. The initial password is not included in this handoff summary.
                    </p>
                  </div>
                </div>
                <Button type="button" variant="outline" size="sm" onClick={copyHandoffDetails}>
                  {copied ? 'Copied' : 'Copy handoff details'}
                </Button>
              </div>
              <div className="mt-5 grid gap-4 border-t border-emerald-200 pt-4 sm:grid-cols-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-emerald-800">Portal URL</p>
                  <p className="mt-1 break-all font-mono text-sm font-semibold text-emerald-950">
                    {deployedResult.portal_url}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-emerald-800">Subscription tier</p>
                  <p className="mt-1 text-sm font-semibold text-emerald-950">
                    Tier {deployedResult.school.tier} — {deployedResult.school.tier === 2 ? 'Complete' : 'Starter'}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-emerald-800">Admin email</p>
                  <p className="mt-1 break-all font-mono text-sm font-semibold text-emerald-950">
                    {deployedResult.admin_email}
                  </p>
                </div>
              </div>
            </section>
          )}

          {submitError && (
            <div
              role="alert"
              className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
            >
              {submitError}
            </div>
          )}

          <div className="grid items-start gap-6 lg:grid-cols-12">
            <form
              id="school-onboarding-form"
              onSubmit={handleDeploy}
              className="space-y-5 lg:col-span-8"
            >
              <Card id="identity" className="scroll-mt-28 space-y-5 p-5 sm:p-6">
                <div className="flex items-start gap-3 border-b border-slate-100 pb-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-800">
                    <Building2 className="h-4 w-4" />
                  </span>
                  <div>
                    <h2 className="text-base font-bold text-slate-950">1. School identity &amp; subscription</h2>
                    <p className="mt-1 text-xs text-slate-500">
                      Set up the tenant domain, plan, and initial administrator.
                    </p>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="sm:col-span-2">
                    <span className={labelClass}>School name</span>
                    <input
                      type="text"
                      required
                      value={schoolName}
                      onChange={(event) => handleSchoolNameChange(event.target.value)}
                      className={inputClass}
                    />
                  </label>
                  <label>
                    <span className={labelClass}>Subdomain</span>
                    <span className="flex overflow-hidden rounded-xl border border-slate-200 shadow-sm focus-within:border-indigo-400 focus-within:ring-4 focus-within:ring-indigo-50">
                      <input
                        type="text"
                        required
                        pattern="[a-z0-9]+"
                        title="Use lowercase letters and numbers only."
                        value={slug}
                        onChange={(event) => setSlug(event.target.value.toLowerCase().replace(/[^a-z0-9]/g, ''))}
                        className="min-w-0 flex-1 border-0 px-3.5 py-2.5 text-sm outline-none focus:ring-0"
                      />
                      <span className="flex items-center border-l border-slate-200 bg-slate-50 px-3 font-mono text-[11px] text-slate-500">
                        .schoolportal.ng
                      </span>
                    </span>
                  </label>
                  <label>
                    <span className={labelClass}>Custom domain <span className="font-normal text-slate-400">(optional)</span></span>
                    <input
                      type="text"
                      placeholder="portal.school.edu.ng"
                      value={customDomain}
                      onChange={(event) => setCustomDomain(event.target.value)}
                      className={inputClass}
                    />
                  </label>
                </div>

                <fieldset>
                  <legend className={`${labelClass} mb-2`}>Subscription tier</legend>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {([
                      {
                        value: 1,
                        title: 'Tier 1 — Starter',
                        description: 'PIN-based result checking and online scratch-PIN sales.',
                      },
                      {
                        value: 2,
                        title: 'Tier 2 — Complete',
                        description: 'Full role-based portal, parent access, broadsheets, hostels, and WhatsApp.',
                      },
                    ] as const).map((option) => (
                      <label
                        key={option.value}
                        className={`flex cursor-pointer gap-3 rounded-xl border p-4 transition ${
                          tier === option.value
                            ? 'border-indigo-700 bg-indigo-50/70 ring-1 ring-indigo-700'
                            : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        <input
                          type="radio"
                          name="tier"
                          value={option.value}
                          checked={tier === option.value}
                          onChange={() => setTier(option.value)}
                          className="mt-1 accent-indigo-800"
                        />
                        <span>
                          <span className="block text-sm font-bold text-slate-900">{option.title}</span>
                          <span className="mt-1 block text-xs leading-5 text-slate-600">{option.description}</span>
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="grid gap-4 border-t border-slate-100 pt-4 sm:grid-cols-2">
                  <label>
                    <span className={labelClass}>Initial school administrator</span>
                    <input
                      type="text"
                      required
                      value={adminFullName}
                      onChange={(event) => setAdminFullName(event.target.value)}
                      className={inputClass}
                    />
                  </label>
                  <label>
                    <span className={labelClass}>Administrator email</span>
                    <input
                      type="email"
                      required
                      value={adminEmail}
                      onChange={(event) => setAdminEmail(event.target.value)}
                      className={inputClass}
                    />
                  </label>
                  <label className="sm:col-span-2">
                    <span className={labelClass}>Initial admin password</span>
                    <span className="relative block">
                      <LockKeyhole className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        type="password"
                        required
                        autoComplete="new-password"
                        value={adminPassword}
                        onChange={(event) => setAdminPassword(event.target.value)}
                        className={`${inputClass} pl-10`}
                      />
                    </span>
                    <span className="mt-1.5 block text-[11px] text-slate-500">
                      The password is masked and will not be included in the copied handoff details.
                    </span>
                  </label>
                </div>
              </Card>

              <Card id="branding" className="scroll-mt-28 space-y-5 p-5 sm:p-6">
                <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-start">
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-800">
                      <Palette className="h-4 w-4" />
                    </span>
                    <div>
                      <h2 className="text-base font-bold text-slate-950">2. School branding &amp; motif</h2>
                      <p className="mt-1 text-xs text-slate-500">
                        Apply the school’s crest, colors, motto, and visual pattern.
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
                    <Sparkles className="h-3.5 w-3.5" /> Starter presets
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {BRAND_PRESETS.map((preset) => (
                    <button
                      key={preset.name}
                      type="button"
                      onClick={() => {
                        setPrimaryColor(preset.primaryColor);
                        setAccentColor(preset.accentColor);
                        setMotif(preset.motif);
                      }}
                      className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
                    >
                      <span className="h-3 w-3 rounded-full" style={{ backgroundColor: preset.primaryColor }} />
                      {preset.name}
                    </button>
                  ))}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label>
                    <span className={labelClass}>School crest / logo URL</span>
                    <span className="flex items-center gap-2">
                      <ImageIcon className="h-4 w-4 shrink-0 text-slate-400" />
                      <input
                        type="text"
                        value={logoUrl}
                        onChange={(event) => setLogoUrl(event.target.value)}
                        className={inputClass}
                      />
                    </span>
                  </label>
                  <label>
                    <span className={labelClass}>School motto</span>
                    <input
                      type="text"
                      value={motto}
                      onChange={(event) => setMotto(event.target.value)}
                      className={inputClass}
                    />
                  </label>
                  <label>
                    <span className={labelClass}>Primary brand color</span>
                    <span className="flex items-center gap-2">
                      <input
                        type="color"
                        aria-label="Choose primary brand color"
                        value={primaryColor}
                        onChange={(event) => setPrimaryColor(event.target.value)}
                        className="h-11 w-12 shrink-0 cursor-pointer rounded-lg border border-slate-200 bg-white p-1"
                      />
                      <input
                        type="text"
                        required
                        pattern="#[0-9A-Fa-f]{6}"
                        title="Enter a 6-digit hex color, such as #0F294A."
                        value={primaryColor}
                        onChange={(event) => setPrimaryColor(event.target.value)}
                        className={`${inputClass} font-mono uppercase`}
                      />
                    </span>
                  </label>
                  <label>
                    <span className={labelClass}>Accent color</span>
                    <span className="flex items-center gap-2">
                      <input
                        type="color"
                        aria-label="Choose accent color"
                        value={accentColor}
                        onChange={(event) => setAccentColor(event.target.value)}
                        className="h-11 w-12 shrink-0 cursor-pointer rounded-lg border border-slate-200 bg-white p-1"
                      />
                      <input
                        type="text"
                        required
                        pattern="#[0-9A-Fa-f]{6}"
                        title="Enter a 6-digit hex color, such as #C9972C."
                        value={accentColor}
                        onChange={(event) => setAccentColor(event.target.value)}
                        className={`${inputClass} font-mono uppercase`}
                      />
                    </span>
                  </label>
                  <label className="sm:col-span-2">
                    <span className={labelClass}>Background motif</span>
                    <select
                      value={motif}
                      onChange={(event) => setMotif(event.target.value as BrandMotif)}
                      className={inputClass}
                    >
                      <option value="collegiate-stripe">Collegiate pinstripe</option>
                      <option value="heritage-quatrefoil">Heritage quatrefoil</option>
                      <option value="tech-grid">Blueprint tech grid</option>
                      <option value="organic-topo">Organic contour</option>
                      <option value="minimal-dots">Minimal micro-dots</option>
                    </select>
                  </label>
                </div>
              </Card>

              <Card id="website" className="scroll-mt-28 space-y-5 p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-800">
                      <Globe2 className="h-4 w-4" />
                    </span>
                    <div>
                      <h2 className="text-base font-bold text-slate-950">3. Public website &amp; admissions</h2>
                      <p className="mt-1 text-xs text-slate-500">
                        Configure the school’s public-facing introduction site.
                      </p>
                    </div>
                  </div>
                  <label className="inline-flex cursor-pointer items-center gap-2">
                    <input
                      type="checkbox"
                      checked={hasIntroWebsite}
                      onChange={(event) => setHasIntroWebsite(event.target.checked)}
                      className="h-4 w-4 rounded accent-indigo-800"
                    />
                    <span className={`text-xs font-semibold ${hasIntroWebsite ? 'text-emerald-700' : 'text-slate-500'}`}>
                      {hasIntroWebsite ? 'Website enabled' : 'Website disabled'}
                    </span>
                  </label>
                </div>

                {hasIntroWebsite ? (
                  <div className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <label>
                        <span className={labelClass}>Hero headline</span>
                        <input
                          type="text"
                          value={heroTitle}
                          onChange={(event) => setHeroTitle(event.target.value)}
                          className={inputClass}
                        />
                      </label>
                      <label>
                        <span className={labelClass}>Hero image URL</span>
                        <input
                          type="url"
                          value={heroImage}
                          onChange={(event) => setHeroImage(event.target.value)}
                          className={inputClass}
                        />
                      </label>
                    </div>
                    <label className="block">
                      <span className={labelClass}>Hero subtitle</span>
                      <input
                        type="text"
                        value={heroSubtitle}
                        onChange={(event) => setHeroSubtitle(event.target.value)}
                        className={inputClass}
                      />
                    </label>
                    <label className="block">
                      <span className={labelClass}>“Why choose us?” overview</span>
                      <textarea
                        rows={3}
                        value={overviewBody}
                        onChange={(event) => setOverviewBody(event.target.value)}
                        className={`${inputClass} resize-y`}
                      />
                    </label>
                    <div className="grid gap-4 sm:grid-cols-3">
                      <label>
                        <span className={labelClass}>Admissions email</span>
                        <input
                          type="email"
                          value={contactEmail}
                          onChange={(event) => setContactEmail(event.target.value)}
                          className={inputClass}
                        />
                      </label>
                      <label>
                        <span className={labelClass}>Admissions phone</span>
                        <input
                          type="tel"
                          value={contactPhone}
                          onChange={(event) => setContactPhone(event.target.value)}
                          className={inputClass}
                        />
                      </label>
                      <label>
                        <span className={labelClass}>Campus address</span>
                        <input
                          type="text"
                          value={address}
                          onChange={(event) => setAddress(event.target.value)}
                          className={inputClass}
                        />
                      </label>
                    </div>
                  </div>
                ) : (
                  <p className="rounded-xl bg-slate-50 px-4 py-3 text-xs leading-5 text-slate-600">
                    Visitors will go straight to the Tier {tier} {tier === 1 ? 'PIN result checker' : 'portal login'}.
                  </p>
                )}
              </Card>

              <Card id="integrations" className="scroll-mt-28 space-y-5 p-5 sm:p-6">
                <div className="flex items-start gap-3 border-b border-slate-100 pb-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-800">
                    <CreditCard className="h-4 w-4" />
                  </span>
                  <div>
                    <h2 className="text-base font-bold text-slate-950">4. Payments &amp; integrations</h2>
                    <p className="mt-1 text-xs text-slate-500">
                      Configure Naira settlement details and optional Tier 2 messaging.
                    </p>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <label>
                    <span className={labelClass}>Settlement bank</span>
                    <select
                      value={bankCode}
                      onChange={(event) => {
                        setBankCode(event.target.value);
                        setBankName(event.target.options[event.target.selectedIndex].text);
                      }}
                      className={inputClass}
                    >
                      <option value="058">Guaranty Trust Bank</option>
                      <option value="011">First Bank of Nigeria</option>
                      <option value="057">Zenith Bank</option>
                      <option value="044">Access Bank</option>
                      <option value="033">United Bank for Africa (UBA)</option>
                    </select>
                  </label>
                  <label className="sm:col-span-2">
                    <span className={labelClass}>School NUBAN account number</span>
                    <input
                      type="text"
                      inputMode="numeric"
                      required
                      minLength={10}
                      maxLength={10}
                      pattern="[0-9]{10}"
                      value={accountNumber}
                      onChange={(event) => setAccountNumber(event.target.value.replace(/\D/g, '').slice(0, 10))}
                      className={`${inputClass} font-mono`}
                    />
                  </label>
                </div>

                {tier === 2 && (
                  <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50/80 p-4">
                    <div className="flex items-center gap-2">
                      <MessageSquare className="h-4 w-4 text-emerald-700" />
                      <h3 className="text-sm font-semibold text-slate-900">WhatsApp Cloud API</h3>
                      <span className="ml-auto rounded-full bg-white px-2 py-1 text-[10px] font-semibold text-slate-500">
                        Tier 2 only
                      </span>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <label>
                        <span className={labelClass}>Phone number ID</span>
                        <input
                          type="text"
                          value={whatsappPhoneId}
                          onChange={(event) => setWhatsappPhoneId(event.target.value)}
                          className={`${inputClass} font-mono`}
                        />
                      </label>
                      <label>
                        <span className={labelClass}>Permanent access token</span>
                        <input
                          type="password"
                          autoComplete="new-password"
                          value={whatsappToken}
                          onChange={(event) => setWhatsappToken(event.target.value)}
                          className={`${inputClass} font-mono`}
                        />
                      </label>
                    </div>
                  </div>
                )}
              </Card>

              <div className="flex flex-col justify-end gap-3 pt-1 sm:flex-row">
                <Button type="button" variant="outline" size="lg" onClick={() => setIsPreviewOpen(true)}>
                  <Eye className="h-4 w-4 text-indigo-700" />
                  Preview school site
                </Button>
                <Button type="submit" size="lg" isLoading={isDeploying}>
                  <Rocket className="h-4 w-4" />
                  Create &amp; deploy school
                </Button>
              </div>
            </form>

            <aside className="space-y-4 lg:sticky lg:top-24 lg:col-span-4">
              <Card className="overflow-hidden">
                <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-4 py-3">
                  <div>
                    <p className="text-xs font-bold text-slate-900">Live school site preview</p>
                    <p className="mt-0.5 truncate font-mono text-[10px] text-slate-500">
                      {customDomain || `${slug || 'school'}.schoolportal.ng`}
                    </p>
                  </div>
                  <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-[10px] font-semibold text-indigo-800">
                    Tier {tier}
                  </span>
                </div>

                <div className="m-4 overflow-hidden rounded-xl border border-slate-200 bg-[#FCFBF7]">
                  <div
                    className="flex items-center justify-between gap-3 px-4 py-3 text-white"
                    style={{ backgroundColor: primaryColor }}
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border-2 bg-white/90" style={{ borderColor: accentColor }}>
                        <Image
                          src={logoUrl || '/watermarks/default_crest_watermark.svg'}
                          alt={`${schoolName || 'School'} crest`}
                          fill
                          unoptimized
                          sizes="40px"
                          className="object-contain p-1"
                        />
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-xs font-bold">{schoolName || 'School name'}</span>
                        <span className="block truncate text-[10px] opacity-80">{motto || 'School motto'}</span>
                      </span>
                    </div>
                    <span className="shrink-0 rounded-lg px-2.5 py-1 text-[10px] font-bold" style={{ backgroundColor: accentColor, color: '#152238' }}>
                      Portal
                    </span>
                  </div>

                  {hasIntroWebsite ? (
                    <>
                      <div className="relative flex h-36 items-end overflow-hidden bg-slate-700 p-4 text-white">
                        {heroImage && (
                          <Image
                            src={heroImage}
                            alt={`${schoolName || 'School'} campus`}
                            fill
                            unoptimized
                            sizes="400px"
                            className="object-cover opacity-60"
                          />
                        )}
                        <div className="relative z-10">
                          <h3 className="line-clamp-2 text-lg font-bold leading-tight">
                            {heroTitle || 'Welcome to our school'}
                          </h3>
                          <p className="mt-1 line-clamp-2 text-[11px] text-white/90">
                            {heroSubtitle || 'A place to learn and grow.'}
                          </p>
                        </div>
                      </div>
                      <div className="space-y-2 p-4">
                        <span className="text-[10px] font-bold uppercase tracking-wider" style={{ color: primaryColor }}>
                          Why {schoolName || 'choose us'}?
                        </span>
                        <p className="line-clamp-3 text-xs leading-5 text-slate-600">
                          {overviewBody || 'Your school overview will appear here.'}
                        </p>
                        <div className="flex items-center gap-1 pt-1 text-[10px] font-semibold" style={{ color: primaryColor }}>
                          Admissions information <ArrowUpRight className="h-3 w-3" />
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="flex flex-col items-center px-4 py-8 text-center">
                      <LockKeyhole className="h-6 w-6" style={{ color: primaryColor }} />
                      <p className="mt-2 text-sm font-bold text-slate-900">
                        {tier === 1 ? 'PIN result checker' : 'School portal login'}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">{schoolName}</p>
                    </div>
                  )}
                </div>
              </Card>

              <div className="rounded-xl border border-indigo-100 bg-indigo-50/70 p-4">
                <p className="text-xs font-bold text-indigo-950">Preview updates as you configure</p>
                <p className="mt-1 text-xs leading-5 text-indigo-900/80">
                  Changes to school identity, colors, and website content are reflected here before deployment.
                </p>
              </div>
            </aside>
          </div>
        </main>
      </div>

      <TenantLivePreviewModal
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        branding={liveBrandingPayload}
        onDeployClick={submitForm}
        isDeploying={isDeploying}
      />
    </div>
  );
}
