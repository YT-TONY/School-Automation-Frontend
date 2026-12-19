import React, { useState, useMemo } from 'react';
import {
  Building2,
  Users,
  KeyRound,
  Wallet,
  Plus,
  Search,
  Eye,
  CheckCircle2,
  XCircle,
  Sparkles,
  Palette,
  LayoutDashboard,
  ShieldCheck,
  ExternalLink,
  ArrowRight,
  ArrowLeft,
  Check,
  Sliders,
  Layers,
  Globe,
  CreditCard,
  Award,
  BookOpen,
  X
} from 'lucide-react';

const INITIAL_TENANTS = [
  {
    id: 'sch-01',
    name: 'Veritas International Academy',
    slug: 'veritas-abuja',
    domain: 'veritas.nixora.edu.ng',
    location: 'Abuja, FCT',
    tier: 'Enterprise',
    status: 'Active',
    students: 1420,
    pinsSold: 3890,
    revenue: 1945000,
    primaryColor: '#0F4C81',
    accentColor: '#F59E0B',
    motif: 'Royal Crest',
    motto: 'Excellence Through Knowledge & Character',
    adminEmail: 'admin@veritasacademy.edu.ng',
    onboardedAt: '2026-09-14'
  },
  {
    id: 'sch-02',
    name: 'Meadowlands British College',
    slug: 'meadowlands-lekki',
    domain: 'meadowlands.nixora.edu.ng',
    location: 'Lekki, Lagos',
    tier: 'Pro',
    status: 'Active',
    students: 960,
    pinsSold: 2410,
    revenue: 1205000,
    primaryColor: '#065F46',
    accentColor: '#10B981',
    motif: 'Geometric',
    motto: 'Nurturing Global Leaders Today',
    adminEmail: 'principal@meadowlands.ng',
    onboardedAt: '2026-10-02'
  },
  {
    id: 'sch-03',
    name: 'St. Jude Science & Tech High',
    slug: 'stjude-enugu',
    domain: 'stjude.nixora.edu.ng',
    location: 'Enugu, EN',
    tier: 'Pro',
    status: 'Active',
    students: 785,
    pinsSold: 1920,
    revenue: 960000,
    primaryColor: '#4C1D95',
    accentColor: '#EC4899',
    motif: 'Academic Wave',
    motto: 'Innovation, Integrity, Impact',
    adminEmail: 'ict@stjudehigh.org',
    onboardedAt: '2026-10-19'
  },
  {
    id: 'sch-04',
    name: 'Crescent Heights Model School',
    slug: 'crescent-kano',
    domain: 'crescent.nixora.edu.ng',
    location: 'Kano, KN',
    tier: 'Starter',
    status: 'Suspended',
    students: 410,
    pinsSold: 640,
    revenue: 320000,
    primaryColor: '#991B1B',
    accentColor: '#F97316',
    motif: 'Minimal Grid',
    motto: 'Striving for Distinction',
    adminEmail: 'office@crescentmodel.ng',
    onboardedAt: '2026-11-05'
  }
];

const PIN_TRANSACTIONS = [
  { id: 'PSK-992841', school: 'Veritas International Academy', batch: '500 Scratch PINs', amount: 250000, channel: 'Paystack Transfer', status: 'Settled', date: '2026-12-14 14:22' },
  { id: 'PSK-992819', school: 'Meadowlands British College', batch: '300 Scratch PINs', amount: 150000, channel: 'Paystack Card', status: 'Settled', date: '2026-12-14 11:05' },
  { id: 'PSK-992790', school: 'St. Jude Science & Tech High', batch: '250 Scratch PINs', amount: 125000, channel: 'Paystack USSD', status: 'Settled', date: '2026-12-13 17:48' },
  { id: 'PSK-992744', school: 'Veritas International Academy', batch: '400 Scratch PINs', amount: 200000, channel: 'Paystack Transfer', status: 'Pending', date: '2026-12-13 09:12' },
  { id: 'PSK-992701', school: 'Crescent Heights Model School', batch: '100 Scratch PINs', amount: 50000, channel: 'Paystack Card', status: 'Settled', date: '2026-12-11 16:30' }
];

function MotifWatermark({ motif, color }) {
  if (motif === 'Geometric') {
    return (
      <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="geo" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M20 0L40 20L20 40L0 20Z" fill="none" stroke={color} strokeWidth="1.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#geo)" />
      </svg>
    );
  }
  if (motif === 'Royal Crest') {
    return (
      <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="crest" width="60" height="60" patternUnits="userSpaceOnUse">
            <circle cx="30" cy="30" r="18" fill="none" stroke={color} strokeWidth="1.5" />
            <path d="M30 12V48M12 30H48" stroke={color} strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#crest)" />
      </svg>
    );
  }
  if (motif === 'Academic Wave') {
    return (
      <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="wave" width="80" height="24" patternUnits="userSpaceOnUse">
            <path d="M0 12 Q 20 0, 40 12 T 80 12" fill="none" stroke={color} strokeWidth="2" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#wave)" />
      </svg>
    );
  }
  return (
    <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M 28 0 L 0 0 0 28" fill="none" stroke={color} strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid)" />
    </svg>
  );
}

function TenantLivePreviewModal({ tenant, onClose }) {
  const [previewTab, setPreviewTab] = useState('intro');
  const [regNo, setRegNo] = useState('VUG/2026/0419');
  const [pinCode, setPinCode] = useState('8841-9023-4410');
  const [resultChecked, setResultChecked] = useState(false);

  if (!tenant) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-4xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span
              className="w-3.5 h-3.5 rounded-full ring-2 ring-white/30"
              style={{ backgroundColor: tenant.primaryColor }}
            />
            <div>
              <h3 className="font-semibold text-sm flex items-center gap-2">
                Tenant Sandbox Preview: {tenant.name}
                <span className="text-xs px-2 py-0.5 rounded bg-white/10 text-slate-200 font-mono">
                  {tenant.domain}
                </span>
              </h3>
              <p className="text-xs text-slate-400">
                Motif: {tenant.motif} • Primary {tenant.primaryColor} • Accent {tenant.accentColor}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="bg-slate-800 p-1 rounded-lg flex text-xs">
              <button
                onClick={() => { setPreviewTab('intro'); setResultChecked(false); }}
                className={`px-3 py-1.5 rounded-md font-medium transition ${
                  previewTab === 'intro' ? 'bg-white text-slate-900' : 'text-slate-300 hover:text-white'
                }`}
              >
                Intro Landing Site
              </button>
              <button
                onClick={() => setPreviewTab('result')}
                className={`px-3 py-1.5 rounded-md font-medium transition ${
                  previewTab === 'result' ? 'bg-white text-slate-900' : 'text-slate-300 hover:text-white'
                }`}
              >
                Result Checker Gate
              </button>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="relative flex-1 overflow-y-auto bg-slate-50 p-6">
          <MotifWatermark motif={tenant.motif} color={tenant.primaryColor} />

          {previewTab === 'intro' ? (
            <div className="relative z-10 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div
                className="px-8 py-4 text-white flex items-center justify-between"
                style={{ backgroundColor: tenant.primaryColor }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center font-bold text-slate-900"
                    style={{ backgroundColor: tenant.accentColor }}
                  >
                    {tenant.name.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <div className="font-bold text-base">{tenant.name}</div>
                    <div className="text-xs opacity-85">{tenant.motto}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-xs font-medium">
                  <span>Admissions</span>
                  <span>Academics</span>
                  <button
                    onClick={() => setPreviewTab('result')}
                    className="px-3 py-1.5 rounded-lg font-semibold text-slate-950"
                    style={{ backgroundColor: tenant.accentColor }}
                  >
                    Check Term Result
                  </button>
                </div>
              </div>

              <div className="p-8 grid md:grid-cols-2 gap-8 items-center">
                <div className="space-y-4">
                  <span
                    className="inline-block text-xs font-semibold px-3 py-1 rounded-full"
                    style={{
                      backgroundColor: `${tenant.primaryColor}15`,
                      color: tenant.primaryColor
                    }}
                  >
                    2026/2027 Session Admissions Open
                  </span>
                  <h2 className="text-2xl font-bold text-slate-900 leading-tight">
                    Welcome to {tenant.name}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    "{tenant.motto}" — Delivering structured academic excellence, automated report sheets, and seamless parent-school engagement in {tenant.location}.
                  </p>
                  <div className="flex gap-3 pt-2">
                    <button
                      onClick={() => setPreviewTab('result')}
                      className="px-4 py-2.5 rounded-lg text-sm font-semibold text-white shadow-sm"
                      style={{ backgroundColor: tenant.primaryColor }}
                    >
                      Parent Result Portal
                    </button>
                    <button className="px-4 py-2.5 rounded-lg text-sm font-semibold border border-slate-300 text-slate-700 bg-white">
                      Book Assessment
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/80">
                    <div className="text-xs text-slate-500">Enrolled Students</div>
                    <div className="text-xl font-bold text-slate-900 mt-1">{tenant.students.toLocaleString()}</div>
                  </div>
                  <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/80">
                    <div className="text-xs text-slate-500">Portal Status</div>
                    <div className="text-sm font-semibold text-emerald-700 mt-1.5 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" /> Online & SSL Ready
                    </div>
                  </div>
                  <div className="col-span-2 p-4 rounded-xl border border-slate-200 bg-white">
                    <div className="text-xs font-semibold text-slate-700 mb-1">Active Brand Tokens</div>
                    <div className="flex items-center gap-4 text-xs text-slate-500">
                      <span>Primary: <strong>{tenant.primaryColor}</strong></span>
                      <span>Accent: <strong>{tenant.accentColor}</strong></span>
                      <span>Motif: <strong>{tenant.motif}</strong></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="relative z-10 max-w-md mx-auto bg-white rounded-xl border border-slate-200 shadow-md p-6">
              <div className="text-center mb-5">
                <div
                  className="w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center text-white font-bold"
                  style={{ backgroundColor: tenant.primaryColor }}
                >
                  <Award className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-slate-900">{tenant.name}</h4>
                <p className="text-xs text-slate-500">e-Result Verification Gate (Simulated)</p>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Student Admission Number</label>
                  <input
                    type="text"
                    value={regNo}
                    onChange={(e) => setRegNo(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Scratch Card PIN</label>
                  <input
                    type="text"
                    value={pinCode}
                    onChange={(e) => setPinCode(e.target.value)}
                    className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-lg"
                  />
                </div>
                <button
                  onClick={() => setResultChecked(true)}
                  className="w-full py-2.5 rounded-lg text-sm font-semibold text-white transition"
                  style={{ backgroundColor: tenant.primaryColor }}
                >
                  Verify & Load Result Sheet
                </button>
              </div>

              {resultChecked && (
                <div className="mt-4 p-3.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-900">
                  <div className="font-semibold flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    PIN Validated for {regNo}
                  </div>
                  <p className="mt-1 text-emerald-800">
                    First Term 2026/2027 Report Card ready • Average: 84.6% (1st Position).
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [activeNav, setActiveNav] = useState('overview');
  const [tenants, setTenants] = useState(INITIAL_TENANTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [tierFilter, setTierFilter] = useState('All');
  const [previewTenant, setPreviewTenant] = useState(null);

  // Onboarding wizard state
  const [step, setStep] = useState(1);
  const [wizard, setWizard] = useState({
    name: '',
    slug: '',
    location: 'Abuja, FCT',
    tier: 'Pro',
    adminEmail: '',
    primaryColor: '#0F4C81',
    accentColor: '#F59E0B',
    motif: 'Geometric',
    motto: 'Raising Tomorrow’s Innovators'
  });

  // Theme & Motif Studio state
  const [studioTheme, setStudioTheme] = useState({
    schoolName: 'Nixora Flagship Model College',
    primaryColor: '#1E3A8A',
    accentColor: '#F59E0B',
    motif: 'Royal Crest'
  });

  const stats = useMemo(() => {
    const activeCount = tenants.filter((t) => t.status === 'Active').length;
    const totalStudents = tenants.reduce((acc, t) => acc + t.students, 0);
    const totalPins = tenants.reduce((acc, t) => acc + t.pinsSold, 0);
    const totalRevenue = tenants.reduce((acc, t) => acc + t.revenue, 0);
    return { activeCount, totalStudents, totalPins, totalRevenue };
  }, [tenants]);

  const filteredTenants = useMemo(() => {
    return tenants.filter((t) => {
      const matchesSearch =
        t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.domain.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesTier = tierFilter === 'All' || t.tier === tierFilter;
      return matchesSearch && matchesTier;
    });
  }, [tenants, searchQuery, tierFilter]);

  const toggleTenantStatus = (id) => {
    setTenants((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, status: t.status === 'Active' ? 'Suspended' : 'Active' } : t
      )
    );
  };

  const handleProvisionTenant = () => {
    const cleanSlug = (wizard.slug || wizard.name)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') || 'new-school';

    const newSchool = {
      id: `sch-0${tenants.length + 1}`,
      name: wizard.name || 'New Horizon Academy',
      slug: cleanSlug,
      domain: `${cleanSlug}.nixora.edu.ng`,
      location: wizard.location || 'Lagos, NG',
      tier: wizard.tier,
      status: 'Active',
      students: 320,
      pinsSold: 500,
      revenue: 250000,
      primaryColor: wizard.primaryColor,
      accentColor: wizard.accentColor,
      motif: wizard.motif,
      motto: wizard.motto,
      adminEmail: wizard.adminEmail || `admin@${cleanSlug}.edu.ng`,
      onboardedAt: '2026-12-14'
    };

    setTenants((prev) => [newSchool, ...prev]);
    setStep(1);
    setWizard({
      name: '',
      slug: '',
      location: 'Abuja, FCT',
      tier: 'Pro',
      adminEmail: '',
      primaryColor: '#0F4C81',
      accentColor: '#F59E0B',
      motif: 'Geometric',
      motto: 'Raising Tomorrow’s Innovators'
    });
    setActiveNav('overview');
  };

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-900">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-950 text-slate-300 flex flex-col shrink-0">
        <div className="p-6 border-b border-slate-800/80">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold shadow-lg shadow-indigo-600/30">
              NX
            </div>
            <div>
              <div className="font-bold text-white tracking-tight">NIXORA</div>
              <div className="text-[11px] text-slate-400 uppercase tracking-wider">Super Admin Plane</div>
            </div>
          </div>
        </div>

        <div className="p-4">
          <button
            onClick={() => { setActiveNav('onboarding'); setStep(1); }}
            className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm flex items-center justify-center gap-2 transition shadow-sm"
          >
            <Plus className="w-4 h-4" />
            Onboard New School
          </button>
        </div>

        <nav className="flex-1 px-3 space-y-1">
          {[
            { id: 'overview', label: 'Overview & Tenants', icon: LayoutDashboard },
            { id: 'onboarding', label: 'School Onboarding', icon: Building2 },
            { id: 'ledger', label: 'PIN & Revenue Ledger', icon: CreditCard },
            { id: 'studio', label: 'Theme & Motif Engine', icon: Palette }
          ].map((item) => {
            const Icon = item.icon;
            const active = activeNav === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveNav(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                  active
                    ? 'bg-slate-800/90 text-white shadow-inner'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="p-4 m-3 rounded-xl bg-slate-900 border border-slate-800">
          <div className="flex items-center gap-2 text-xs font-medium text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            All Cluster Nodes Operational
          </div>
          <p className="text-[11px] text-slate-400 mt-1">
            Paystack Webhook & Multi-Tenant SSL Gateway synced.
          </p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-slate-900">
              {activeNav === 'overview' && 'Platform Overview & Tenant Directory'}
              {activeNav === 'onboarding' && 'Multi-Tenant School Provisioning Wizard'}
              {activeNav === 'ledger' && 'Scratch PIN & Paystack Settlement Ledger'}
              {activeNav === 'studio' && 'Platform Theme & SVG Motif Engine'}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" /> Root Super Admin
            </span>
          </div>
        </header>

        <div className="p-8 space-y-6 max-w-7xl w-full mx-auto">
          {activeNav === 'overview' && (
            <>
              {/* KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                  <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
                    <span>ACTIVE SCHOOLS</span>
                    <Building2 className="w-4 h-4 text-indigo-600" />
                  </div>
                  <div className="text-2xl font-bold text-slate-900 mt-2">
                    {stats.activeCount} <span className="text-xs font-normal text-slate-400">/ {tenants.length} total</span>
                  </div>
                  <div className="text-xs text-emerald-600 font-medium mt-1">+2 provisioned this term</div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                  <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
                    <span>ENROLLED STUDENTS</span>
                    <Users className="w-4 h-4 text-emerald-600" />
                  </div>
                  <div className="text-2xl font-bold text-slate-900 mt-2">
                    {stats.totalStudents.toLocaleString()}
                  </div>
                  <div className="text-xs text-slate-500 mt-1">Across all active portals</div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                  <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
                    <span>RESULT PINS SOLD</span>
                    <KeyRound className="w-4 h-4 text-amber-600" />
                  </div>
                  <div className="text-2xl font-bold text-slate-900 mt-2">
                    {stats.totalPins.toLocaleString()}
                  </div>
                  <div className="text-xs text-emerald-600 font-medium mt-1">99.4% instant redemption</div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                  <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
                    <span>PLATFORM REVENUE</span>
                    <Wallet className="w-4 h-4 text-violet-600" />
                  </div>
                  <div className="text-2xl font-bold text-slate-900 mt-2">
                    ₦{stats.totalRevenue.toLocaleString()}
                  </div>
                  <div className="text-xs text-slate-500 mt-1">PIN & SaaS subscriptions</div>
                </div>
              </div>

              {/* Tenant Directory */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="relative flex-1 max-w-md">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Search schools by name, domain, or city..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    {['All', 'Enterprise', 'Pro', 'Starter'].map((tier) => (
                      <button
                        key={tier}
                        onClick={() => setTierFilter(tier)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                          tierFilter === tier
                            ? 'bg-slate-900 text-white'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {tier}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        <th className="py-3.5 px-5">School & Subdomain</th>
                        <th className="py-3.5 px-5">Brand & Motif</th>
                        <th className="py-3.5 px-5">Plan</th>
                        <th className="py-3.5 px-5">Students</th>
                        <th className="py-3.5 px-5">Status</th>
                        <th className="py-3.5 px-5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 text-sm">
                      {filteredTenants.map((tenant) => (
                        <tr key={tenant.id} className="hover:bg-slate-50/80 transition">
                          <td className="py-4 px-5">
                            <div className="font-semibold text-slate-900">{tenant.name}</div>
                            <div className="text-xs text-slate-500 flex items-center gap-1.5 mt-0.5">
                              <Globe className="w-3 h-3" /> {tenant.domain} • {tenant.location}
                            </div>
                          </td>
                          <td className="py-4 px-5">
                            <div className="flex items-center gap-2">
                              <span
                                className="w-4 h-4 rounded-full border border-black/10"
                                style={{ backgroundColor: tenant.primaryColor }}
                                title={`Primary: ${tenant.primaryColor}`}
                              />
                              <span
                                className="w-4 h-4 rounded-full border border-black/10"
                                style={{ backgroundColor: tenant.accentColor }}
                                title={`Accent: ${tenant.accentColor}`}
                              />
                              <span className="text-xs text-slate-600 font-medium">{tenant.motif}</span>
                            </div>
                          </td>
                          <td className="py-4 px-5">
                            <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-slate-100 text-slate-700">
                              {tenant.tier}
                            </span>
                          </td>
                          <td className="py-4 px-5 font-medium text-slate-700">
                            {tenant.students.toLocaleString()}
                          </td>
                          <td className="py-4 px-5">
                            <button
                              onClick={() => toggleTenantStatus(tenant.id)}
                              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${
                                tenant.status === 'Active'
                                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                  : 'bg-rose-50 text-rose-700 border border-rose-200'
                              }`}
                            >
                              {tenant.status === 'Active' ? (
                                <CheckCircle2 className="w-3.5 h-3.5" />
                              ) : (
                                <XCircle className="w-3.5 h-3.5" />
                              )}
                              {tenant.status}
                            </button>
                          </td>
                          <td className="py-4 px-5 text-right">
                            <button
                              onClick={() => setPreviewTenant(tenant)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-50 text-indigo-700 hover:bg-indigo-100 transition"
                            >
                              <Eye className="w-3.5 h-3.5" /> Live Preview
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {activeNav === 'onboarding' && (
            <div className="grid lg:grid-cols-5 gap-6">
              {/* Wizard Form */}
              <div className="lg:col-span-3 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-6">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  {[
                    { num: 1, label: 'Identity' },
                    { num: 2, label: 'Brand & Motif' },
                    { num: 3, label: 'Plan & Admin' },
                    { num: 4, label: 'Review' }
                  ].map((s) => (
                    <div key={s.num} className="flex items-center gap-2">
                      <span
                        className={`w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center ${
                          step >= s.num ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        {step > s.num ? <Check className="w-4 h-4" /> : s.num}
                      </span>
                      <span className={`text-xs font-semibold ${step >= s.num ? 'text-slate-900' : 'text-slate-400'}`}>
                        {s.label}
                      </span>
                    </div>
                  ))}
                </div>

                {step === 1 && (
                  <div className="space-y-4">
                    <h3 className="font-bold text-slate-900">Step 1: School Identity & Subdomain</h3>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Institution Full Name</label>
                      <input
                        type="text"
                        placeholder="e.g. Royal Oak Comprehensive High School"
                        value={wizard.name}
                        onChange={(e) => setWizard({ ...wizard, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                      />
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Subdomain Slug</label>
                        <div className="flex items-center border border-slate-300 rounded-xl overflow-hidden">
                          <input
                            type="text"
                            placeholder="royaloak"
                            value={wizard.slug}
                            onChange={(e) => setWizard({ ...wizard, slug: e.target.value })}
                            className="w-full px-3 py-2 text-sm focus:outline-none"
                          />
                          <span className="px-2.5 py-2 bg-slate-100 text-xs text-slate-500 border-l border-slate-300">
                            .nixora.edu.ng
                          </span>
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">City & State</label>
                        <input
                          type="text"
                          value={wizard.location}
                          onChange={(e) => setWizard({ ...wizard, location: e.target.value })}
                          className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">School Motto</label>
                      <input
                        type="text"
                        value={wizard.motto}
                        onChange={(e) => setWizard({ ...wizard, motto: e.target.value })}
                        className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl"
                      />
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-4">
                    <h3 className="font-bold text-slate-900">Step 2: Theme Colors & Watermark Motif</h3>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Primary Brand Color</label>
                        <div className="flex items-center gap-3">
                          <input
                            type="color"
                            value={wizard.primaryColor}
                            onChange={(e) => setWizard({ ...wizard, primaryColor: e.target.value })}
                            className="w-12 h-10 rounded cursor-pointer border border-slate-300"
                          />
                          <span className="text-xs font-mono text-slate-600">{wizard.primaryColor}</span>
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Accent Highlight Color</label>
                        <div className="flex items-center gap-3">
                          <input
                            type="color"
                            value={wizard.accentColor}
                            onChange={(e) => setWizard({ ...wizard, accentColor: e.target.value })}
                            className="w-12 h-10 rounded cursor-pointer border border-slate-300"
                          />
                          <span className="text-xs font-mono text-slate-600">{wizard.accentColor}</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-2">Background SVG Motif</label>
                      <div className="grid grid-cols-2 gap-3">
                        {['Geometric', 'Royal Crest', 'Academic Wave', 'Minimal Grid'].map((m) => (
                          <button
                            key={m}
                            onClick={() => setWizard({ ...wizard, motif: m })}
                            className={`p-3 rounded-xl border text-left text-xs font-semibold transition ${
                              wizard.motif === m
                                ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                                : 'border-slate-200 hover:border-slate-300 text-slate-700'
                            }`}
                          >
                            {m}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-4">
                    <h3 className="font-bold text-slate-900">Step 3: Subscription Plan & Principal Account</h3>
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { tier: 'Starter', desc: 'Up to 500 students' },
                        { tier: 'Pro', desc: 'Up to 1,500 students + PINs' },
                        { tier: 'Enterprise', desc: 'Unlimited + Custom Domain' }
                      ].map((p) => (
                        <button
                          key={p.tier}
                          onClick={() => setWizard({ ...wizard, tier: p.tier })}
                          className={`p-3.5 rounded-xl border text-left transition ${
                            wizard.tier === p.tier
                              ? 'border-indigo-600 bg-indigo-50'
                              : 'border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <div className="font-bold text-sm text-slate-900">{p.tier}</div>
                          <div className="text-[11px] text-slate-500 mt-1">{p.desc}</div>
                        </button>
                      ))}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">School Admin Email</label>
                      <input
                        type="email"
                        placeholder="principal@school.edu.ng"
                        value={wizard.adminEmail}
                        onChange={(e) => setWizard({ ...wizard, adminEmail: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                      />
                    </div>
                  </div>
                )}

                {step === 4 && (
                  <div className="space-y-4">
                    <h3 className="font-bold text-slate-900">Step 4: Confirm & Provision Tenant</h3>
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
                      <div className="flex justify-between">
                        <span className="text-slate-500">Institution:</span>
                        <span className="font-semibold text-slate-900">{wizard.name || 'New Horizon Academy'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Location:</span>
                        <span className="font-semibold text-slate-900">{wizard.location}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Plan Tier:</span>
                        <span className="font-semibold text-indigo-600">{wizard.tier}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Motif & Palette:</span>
                        <span className="font-semibold text-slate-900">
                          {wizard.motif} ({wizard.primaryColor} / {wizard.accentColor})
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <button
                    disabled={step === 1}
                    onClick={() => setStep((s) => Math.max(1, s - 1))}
                    className="px-4 py-2 rounded-xl text-xs font-semibold border border-slate-300 text-slate-700 disabled:opacity-40 flex items-center gap-1.5"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> Back
                  </button>

                  {step < 4 ? (
                    <button
                      onClick={() => setStep((s) => Math.min(4, s + 1))}
                      className="px-5 py-2 rounded-xl text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-500 flex items-center gap-1.5"
                    >
                      Continue <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <button
                      onClick={handleProvisionTenant}
                      className="px-5 py-2.5 rounded-xl text-xs font-semibold bg-emerald-600 text-white hover:bg-emerald-500 flex items-center gap-1.5 shadow-sm"
                    >
                      <Sparkles className="w-3.5 h-3.5" /> Provision School Live
                    </button>
                  )}
                </div>
              </div>

              {/* Side-by-Side Live Preview Card */}
              <div className="lg:col-span-2">
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden sticky top-6">
                  <div className="px-4 py-3 bg-slate-900 text-white text-xs font-semibold flex items-center justify-between">
                    <span>Real-Time Tenant Preview</span>
                    <span className="text-slate-400">{wizard.motif}</span>
                  </div>
                  <div className="relative p-6 min-h-[280px] flex flex-col justify-between bg-slate-50">
                    <MotifWatermark motif={wizard.motif} color={wizard.primaryColor} />
                    <div className="relative z-10">
                      <div
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-white text-xs font-bold shadow-sm"
                        style={{ backgroundColor: wizard.primaryColor }}
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        {wizard.name || 'New Horizon Academy'}
                      </div>
                      <h4 className="text-lg font-bold text-slate-900 mt-4">
                        {wizard.motto || 'Raising Tomorrow’s Innovators'}
                      </h4>
                      <p className="text-xs text-slate-500 mt-1">{wizard.location}</p>
                    </div>

                    <div className="relative z-10 pt-6 flex items-center gap-2">
                      <span
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white"
                        style={{ backgroundColor: wizard.primaryColor }}
                      >
                        Student Portal
                      </span>
                      <span
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-900"
                        style={{ backgroundColor: wizard.accentColor }}
                      >
                        Check Result
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeNav === 'ledger' && (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-5 border-b border-slate-200 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Paystack PIN Settlement Ledger</h3>
                  <p className="text-xs text-slate-500">Automated scratch card PIN batch settlements across schools</p>
                </div>
                <span className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700">
                  Total Settled: ₦725,000
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase text-slate-500">
                      <th className="py-3 px-5">Reference</th>
                      <th className="py-3 px-5">Tenant School</th>
                      <th className="py-3 px-5">PIN Batch</th>
                      <th className="py-3 px-5">Amount</th>
                      <th className="py-3 px-5">Channel</th>
                      <th className="py-3 px-5">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm">
                    {PIN_TRANSACTIONS.map((tx) => (
                      <tr key={tx.id} className="hover:bg-slate-50">
                        <td className="py-3.5 px-5 font-mono text-xs font-semibold text-slate-700">{tx.id}</td>
                        <td className="py-3.5 px-5 font-medium text-slate-900">{tx.school}</td>
                        <td className="py-3.5 px-5 text-slate-600">{tx.batch}</td>
                        <td className="py-3.5 px-5 font-semibold text-slate-900">₦{tx.amount.toLocaleString()}</td>
                        <td className="py-3.5 px-5 text-xs text-slate-500">{tx.channel}</td>
                        <td className="py-3.5 px-5">
                          <span
                            className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                              tx.status === 'Settled'
                                ? 'bg-emerald-50 text-emerald-700'
                                : 'bg-amber-50 text-amber-700'
                            }`}
                          >
                            {tx.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeNav === 'studio' && (
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
                <div className="flex items-center gap-2 font-bold text-slate-900 text-sm">
                  <Sliders className="w-4 h-4 text-indigo-600" />
                  Theme & Motif Engine Controls
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Preview School Title</label>
                  <input
                    type="text"
                    value={studioTheme.schoolName}
                    onChange={(e) => setStudioTheme({ ...studioTheme, schoolName: e.target.value })}
                    className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Primary Token</label>
                    <input
                      type="color"
                      value={studioTheme.primaryColor}
                      onChange={(e) => setStudioTheme({ ...studioTheme, primaryColor: e.target.value })}
                      className="w-full h-10 rounded cursor-pointer border border-slate-300"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Accent Token</label>
                    <input
                      type="color"
                      value={studioTheme.accentColor}
                      onChange={(e) => setStudioTheme({ ...studioTheme, accentColor: e.target.value })}
                      className="w-full h-10 rounded cursor-pointer border border-slate-300"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">SVG Watermark Pattern</label>
                  <div className="grid grid-cols-2 gap-2.5">
                    {['Geometric', 'Royal Crest', 'Academic Wave', 'Minimal Grid'].map((motif) => (
                      <button
                        key={motif}
                        onClick={() => setStudioTheme({ ...studioTheme, motif })}
                        className={`px-3 py-2 rounded-xl text-xs font-semibold border transition ${
                          studioTheme.motif === motif
                            ? 'bg-indigo-600 text-white border-indigo-600'
                            : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        {motif}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="relative rounded-2xl border border-slate-200 bg-white overflow-hidden p-8 flex flex-col justify-between min-h-[300px]">
                <MotifWatermark motif={studioTheme.motif} color={studioTheme.primaryColor} />
                <div className="relative z-10">
                  <span
                    className="text-xs font-bold px-3 py-1 rounded-full text-white"
                    style={{ backgroundColor: studioTheme.primaryColor }}
                  >
                    {studioTheme.motif} Watermark
                  </span>
                  <h3 className="text-2xl font-bold text-slate-900 mt-4">{studioTheme.schoolName}</h3>
                  <p className="text-xs text-slate-600 mt-2">
                    Dynamic multi-tenant CSS variables and SVG pattern tokens generated in real time.
                  </p>
                </div>
                <div className="relative z-10 flex gap-3">
                  <button
                    className="px-4 py-2 rounded-xl text-xs font-semibold text-white"
                    style={{ backgroundColor: studioTheme.primaryColor }}
                  >
                    Primary CTA Button
                  </button>
                  <button
                    className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-950"
                    style={{ backgroundColor: studioTheme.accentColor }}
                  >
                    Accent Badge CTA
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <TenantLivePreviewModal tenant={previewTenant} onClose={() => setPreviewTenant(null)} />
    </div>
  );
}
