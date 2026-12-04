import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BellRing,
  Calculator,
  CalendarClock,
  Check,
  CheckCircle2,
  ChevronDown,
  Database,
  FileCheck2,
  FileSpreadsheet,
  FolderLock,
  KeyRound,
  Lock,
  Menu,
  MessageSquareText,
  Phone,
  ShieldAlert,
  ShieldCheck,
  Star,
  UserCheck,
  X,
} from 'lucide-react';
import { MotionConfig, motion, useReducedMotion } from 'motion/react';
import { api, formatINR } from '../lib/api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/ui/SharedUI';
import { BrandLogo } from '../components/ui/BrandLogo';
import {
  ClientVaultCapabilityPreview,
  HeroDashboardPreview,
  PillarVectorDiagram,
  TaskQueueCapabilityPreview,
  TeamWorkloadCapabilityPreview,
  TrustedFirmMonogram,
} from '../components/landing/LandingShowcaseWidgets';
import avatarShree from '../assets/images/avatar_partner_shree_1796222485627.jpg';
import avatarPriya from '../assets/images/avatar_manager_priya_1796222485991.jpg';

const CONTACT_PHONE_RAW = '9823994723';
const CONTACT_PHONE_DISPLAY = '+91 98239 94723';
const CONTACT_PHONE_TEL = 'tel:+919823994723';
const CONTACT_WHATSAPP_URL = 'https://wa.me/919823994723';

export function PublicNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user } = useAuth();
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-950/95 backdrop-blur border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Brand Logo */}
        <Link to="/" className="whitespace-nowrap shrink-0">
          <BrandLogo variant="navbar" tone="indigo" />
        </Link>

        {/* Zone 2: Single-line Navigation */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300">
          {isHome ? (
            <a
              href="#features"
              className="hover:text-indigo-800 dark:hover:text-indigo-300 transition-colors whitespace-nowrap shrink-0"
            >
              Features
            </a>
          ) : (
            <Link
              to="/pms"
              className="hover:text-indigo-800 dark:hover:text-indigo-300 transition-colors whitespace-nowrap shrink-0"
            >
              Features
            </Link>
          )}
          {isHome ? (
            <a
              href="#comparison"
              className="hover:text-indigo-800 dark:hover:text-indigo-300 transition-colors whitespace-nowrap shrink-0"
            >
              Comparison
            </a>
          ) : (
            <Link
              to="/tools/gst-calculators"
              className="hover:text-indigo-800 dark:hover:text-indigo-300 transition-colors whitespace-nowrap shrink-0"
            >
              GST Tools
            </Link>
          )}
          <Link
            to="/pricing"
            className="hover:text-indigo-800 dark:hover:text-indigo-300 transition-colors whitespace-nowrap shrink-0"
          >
            Pricing
          </Link>
          {isHome && (
            <Link
              to="/tools/gst-calculators"
              className="hover:text-indigo-800 dark:hover:text-indigo-300 transition-colors whitespace-nowrap shrink-0"
            >
              GST Tools
            </Link>
          )}
          <Link
            to="/login"
            className="hover:text-indigo-800 dark:hover:text-indigo-300 transition-colors whitespace-nowrap shrink-0"
          >
            {user ? 'Open App' : 'Sign In'}
          </Link>
        </nav>

        {/* Zone 3: Direct Support Phone + Primary CTA */}
        <div className="hidden md:flex items-center gap-4 shrink-0">
          <a
            href={CONTACT_PHONE_TEL}
            className="inline-flex items-center gap-1.5 text-xs font-mono-tabular font-semibold text-slate-700 dark:text-slate-200 hover:text-indigo-800 dark:hover:text-indigo-300 transition-colors whitespace-nowrap shrink-0"
          >
            <Phone className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
            <span>{CONTACT_PHONE_DISPLAY}</span>
          </a>
          <Link
            to={user ? '/pms/dashboard' : '/register'}
            className="px-4 py-2 text-xs font-semibold text-white bg-indigo-800 hover:bg-indigo-900 rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            {user ? 'Go to Dashboard' : 'Start Free Trial'}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-6 py-4 flex flex-col gap-3 text-sm">
          <Link to="/pms" onClick={() => setMobileOpen(false)} className="py-1.5 text-slate-700 dark:text-slate-200">
            Practice Management (PMS)
          </Link>
          <Link to="/pricing" onClick={() => setMobileOpen(false)} className="py-1.5 text-slate-700 dark:text-slate-200">
            Pricing (From ₹4,999/yr)
          </Link>
          <Link to="/tools/gst-calculators" onClick={() => setMobileOpen(false)} className="py-1.5 text-slate-700 dark:text-slate-200">
            GST Calculators
          </Link>
          <Link to="/support" onClick={() => setMobileOpen(false)} className="py-1.5 text-slate-700 dark:text-slate-200">
            Support &amp; Guides
          </Link>
          <Link to="/contact" onClick={() => setMobileOpen(false)} className="py-1.5 text-slate-700 dark:text-slate-200">
            Contact Us
          </Link>
          <a
            href={CONTACT_PHONE_TEL}
            className="py-1.5 inline-flex items-center gap-2 font-mono-tabular font-semibold text-teal-700 dark:text-teal-400"
          >
            <Phone className="w-4 h-4 shrink-0" />
            <span>Call {CONTACT_PHONE_DISPLAY}</span>
          </a>
          <div className="flex gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
            <Link
              to="/login"
              onClick={() => setMobileOpen(false)}
              className="flex-1 py-2.5 text-center border border-slate-200 dark:border-slate-700 rounded-lg font-medium whitespace-nowrap shrink-0"
            >
              Sign In
            </Link>
            <Link
              to={user ? '/pms/dashboard' : '/register'}
              onClick={() => setMobileOpen(false)}
              className="flex-1 py-2.5 text-center bg-indigo-800 text-white rounded-lg font-semibold whitespace-nowrap shrink-0"
            >
              {user ? 'Open App' : 'Start Free Trial'}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export function PublicFooter() {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-2 md:grid-cols-6 gap-8">
        <div className="col-span-2">
          <BrandLogo variant="footer" />
          <p className="text-sm text-slate-400 mt-3 max-w-sm leading-relaxed">
            India-first practice management software built for Chartered Accountants, Company Secretaries, and tax practitioners.
          </p>
          <div className="mt-4 space-y-2 text-xs">
            <a
              href={CONTACT_PHONE_TEL}
              className="inline-flex items-center gap-2 font-mono-tabular font-semibold text-teal-400 hover:text-teal-300 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 shrink-0" />
              <span>{CONTACT_PHONE_DISPLAY} ({CONTACT_PHONE_RAW})</span>
            </a>
            <div>
              <a
                href={CONTACT_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-300 hover:text-white transition-colors"
              >
                WhatsApp Support · {CONTACT_PHONE_RAW}
              </a>
            </div>
            <div className="text-slate-400">support@easyfirms.in · Mumbai &amp; Pune, India</div>
          </div>
        </div>

        <div>
          <h4 className="text-xs font-semibold text-white tracking-wide mb-3">Solutions</h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li><Link to="/ca-practice-management-software" className="hover:text-white transition-colors">CA Practice Management</Link></li>
            <li><Link to="/gst-compliance-software" className="hover:text-white transition-colors">GST &amp; QRMP Automation</Link></li>
            <li><Link to="/tax-audit-task-management" className="hover:text-white transition-colors">Tax Audit &amp; ITR Tracker</Link></li>
            <li><Link to="/ca-firm-billing-software" className="hover:text-white transition-colors">CA Firm Billing Software</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold text-white tracking-wide mb-3">Products &amp; Tools</h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li><Link to="/pms" className="hover:text-white transition-colors">EASYFIRMS PMS</Link></li>
            <li><Link to="/pricing" className="hover:text-white transition-colors">Annual Pricing</Link></li>
            <li><Link to="/tools/gst-calculators" className="hover:text-white transition-colors">GST Calculators</Link></li>
            <li><Link to="/support" className="hover:text-white transition-colors">Help Center</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold text-white tracking-wide mb-3">Company</h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-white transition-colors">Terms &amp; Conditions</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold text-white tracking-wide mb-3">Practice Trust</h4>
          <div className="flex items-center gap-1 text-amber-400">
            {[0, 1, 2, 3, 4].map((i) => (
              <Star key={i} className="w-3.5 h-3.5 fill-current" />
            ))}
          </div>
          <div className="font-mono-tabular text-sm font-bold text-white mt-1.5">4.9 / 5 Rating</div>
          <p className="text-xs text-slate-400 mt-1 leading-relaxed">
            Trusted by 1,500+ Indian CA, CS &amp; tax firms.
          </p>
        </div>
      </div>

      <div className="border-t border-slate-800 py-5 px-6 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
        <span>© {new Date().getFullYear()} EASYFIRMS Software Pvt. Ltd. All rights reserved.</span>
        <span>Built for Indian GST, Income Tax, TDS &amp; MCA compliance workflows.</span>
      </div>
    </footer>
  );
}

export function HomePage() {
  const { user, role, isSuperAdmin } = useAuth();
  const { notify } = useToast();
  const navigate = useNavigate();
  const reduced = useReducedMotion();

  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [quickGstAmt, setQuickGstAmt] = useState('50000');
  const [quickGstRate, setQuickGstRate] = useState<5 | 12 | 18 | 28>(18);

  const [demoForm, setDemoForm] = useState({
    name: '',
    email: '',
    phone: '',
    firmName: '',
  });
  const [demoSubmitting, setDemoSubmitting] = useState(false);
  const [demoError, setDemoError] = useState('');
  const [demoBooked, setDemoBooked] = useState(false);

  const handleBuyNow = (planCode: string) => {
    const checkoutPath = `/checkout?plan=${encodeURIComponent(planCode)}`;
    if (!user) {
      navigate(`/login?redirect=${encodeURIComponent(checkoutPath)}`);
      return;
    }
    if (!isSuperAdmin && role !== 'Admin') {
      notify('Plan checkout is restricted to Firm Admin or Super Admin.', 'error');
      return;
    }
    navigate(checkoutPath);
  };

  const scrollToDemo = () => {
    const el = document.getElementById('book-demo');
    if (el) {
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }
  };

  const handleDemoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setDemoError('');

    const cleanName = demoForm.name.trim();
    const cleanEmail = demoForm.email.trim();
    const cleanPhoneDigits = demoForm.phone.replace(/\D+/g, '');

    if (cleanName.length < 2) {
      setDemoError('Please enter your full name.');
      return;
    }
    if (!cleanEmail.includes('@') || !cleanEmail.includes('.')) {
      setDemoError('Please enter a valid work email address.');
      return;
    }
    if (cleanPhoneDigits.length < 10) {
      setDemoError('Please enter a valid 10-digit mobile number.');
      return;
    }

    setDemoSubmitting(true);
    try {
      await api.post('/public/contact', {
        name: cleanName,
        email: cleanEmail,
        phone: demoForm.phone.trim(),
        firmName: demoForm.firmName.trim(),
        message: 'Requested a 15-minute live EASYFIRMS PMS demo from the landing page.',
      });
      setDemoBooked(true);
      notify('Demo request confirmed! Our onboarding specialist will contact you shortly.');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to submit demo request right now.';
      setDemoError(msg);
      notify(msg, 'error');
    } finally {
      setDemoSubmitting(false);
    }
  };

  const quickBase = Math.max(0, Number(quickGstAmt) || 0);
  const quickTax = (quickBase * quickGstRate) / 100;
  const quickTotal = quickBase + quickTax;

  const faqs = [
    {
      q: 'How is EASYFIRMS priced compared to per-user CA software?',
      a: 'EASYFIRMS uses flat annual pricing per firm starting at ₹4,999/year with zero GST. You do not pay extra penalties every time an article or staff member joins your team within your plan tier.',
    },
    {
      q: 'Does EASYFIRMS support QRMP vs Monthly GST task generation?',
      a: 'Yes. Each client profile stores GST applicability, registration type (Regular or Composition), and QRMP preference (Monthly vs Quarterly) so GSTR-1, GSTR-3B, IFF, PMT-06, and CMP-08 tasks are generated accurately without duplicate tasks.',
    },
    {
      q: 'How are client GST, Income Tax, TRACES, and DSC passwords protected?',
      a: 'All portal credentials and DSC passwords are encrypted at rest with AES-256-GCM on the server, masked by default in the interface, and every reveal event is recorded in the firm audit log.',
    },
    {
      q: 'Can we migrate our existing client spreadsheet without retyping?',
      a: 'Yes. Upload your Excel client master via our bulk XLSX importer with built-in PAN and GSTIN column validation, or request guided onboarding assistance during your 15-minute demo.',
    },
    {
      q: 'Where are uploaded client documents stored?',
      a: 'New trial practices receive 2 GB of free storage inside an encrypted firm vault, while paid plans automatically route uploaded documents to encrypted cloud storage served strictly through firm-authenticated, permission-checked download endpoints.',
    },
  ];

  const comparisonRows = [
    {
      feature: 'GST Monthly, QRMP & Composition Rules',
      easyfirms: 'Built-in auto scheduling',
      excel: 'Manual copy-paste sheets',
      generic: 'No statutory rules',
    },
    {
      feature: 'AES-256 Portal Credential Vault',
      easyfirms: 'Encrypted + Reveal audit log',
      excel: 'Unprotected spreadsheet',
      generic: 'No portal vault',
    },
    {
      feature: 'DSC Expiry & Register In/Out',
      easyfirms: 'Shelf + token expiry alerts',
      excel: 'Manual date tracking',
      generic: 'Not supported',
    },
    {
      feature: '1-Click Excel Client Master Import',
      easyfirms: 'XLSX validator + preview',
      excel: 'Fragmented tabs',
      generic: 'Generic CSV mapping',
    },
    {
      feature: 'Staff Attendance & Live Task Timers',
      easyfirms: 'Native daily matrix & timers',
      excel: 'Separate timesheets',
      generic: 'Paid third-party add-on',
    },
    {
      feature: 'Bulk WhatsApp Document Reminders',
      easyfirms: 'Template dispatch in 1 click',
      excel: 'Manual WhatsApp forwards',
      generic: 'Requires external Zapier',
    },
    {
      feature: 'Fee Billing, Receipts & Invoices',
      easyfirms: 'Linked to tasks & clients',
      excel: 'Disconnected register',
      generic: 'Separate billing app',
    },
    {
      feature: 'Pricing Structure',
      easyfirms: '₹4,999/yr flat · Zero GST',
      excel: 'Hidden partner hours lost',
      generic: 'Per-seat monthly fees',
    },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-slate-950 text-slate-900 dark:text-slate-100">
        <PublicNavbar />

        <main className="flex-1">
          {/* 1. 2-Column Hero */}
          <section className="relative overflow-hidden bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 -top-24 h-80 bg-gradient-to-b from-indigo-50/80 via-teal-50/30 to-transparent dark:from-indigo-950/30 dark:via-teal-950/10"
            />
            <div className="relative max-w-7xl mx-auto px-6 py-12 lg:py-16 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <motion.div
                initial={reduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-6"
              >
                <div className="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300">
                  <span className="inline-flex items-center gap-0.5 text-amber-500">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </span>
                  <span className="font-mono-tabular font-semibold text-slate-900 dark:text-white">4.9/5</span>
                  <span>· Built for Indian Chartered Accountants &amp; Tax Firms</span>
                </div>

                <h1
                  className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12] mt-4"
                  style={{ textWrap: 'balance' }}
                >
                  Practice Management Software{' '}
                  <span className="bg-gradient-to-r from-indigo-800 via-indigo-700 to-teal-600 dark:from-indigo-400 dark:to-teal-400 bg-clip-text text-transparent">
                    for Chartered Accountants &amp; Tax Practitioners
                  </span>
                </h1>

                <p className="text-base text-slate-600 dark:text-slate-300 mt-5 leading-relaxed max-w-xl">
                  Automate GST, Income Tax, TDS, and MCA filing schedules, safeguard client portal credentials in an AES-256 vault, track team hours, and collect fees from one disciplined workspace.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <Link
                    to={user ? '/pms/dashboard' : '/register'}
                    className="px-6 py-3.5 bg-indigo-800 hover:bg-indigo-900 text-white text-sm font-semibold rounded-xl shadow-sm transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
                  >
                    {user ? 'Go to Workspace' : 'Try EASYFIRMS Free'}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={scrollToDemo}
                    className="px-5 py-3.5 border border-teal-600/40 dark:border-teal-500/40 bg-teal-50/60 dark:bg-teal-950/30 hover:bg-teal-100/70 dark:hover:bg-teal-950/50 text-teal-800 dark:text-teal-300 text-sm font-semibold rounded-xl transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
                  >
                    Book 15-min Demo
                  </button>
                </div>

                <div className="mt-7 pt-5 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-600 dark:text-slate-300">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                    7-day free trial · 2 GB encrypted vault
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                    Plans start at ₹4,999/year · Zero GST
                  </span>
                </div>
              </motion.div>

              <motion.div
                initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-6"
              >
                <HeroDashboardPreview />
              </motion.div>
            </div>
          </section>

          {/* 2. Credibility Bar & Partner Quote */}
          <section className="bg-slate-50/70 dark:bg-slate-900/40 border-b border-slate-200 dark:border-slate-800 py-8">
            <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-5 space-y-2">
                <div className="text-xs font-semibold text-indigo-800 dark:text-indigo-300">
                  PRACTICE INFRASTRUCTURE STANDARDS
                </div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200">
                  <span>GST · ITR · TDS · MCA Ready</span>
                  <span className="text-slate-400">·</span>
                  <span>AES-256-GCM Portal Vault</span>
                </div>
              </div>

              <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 flex items-center gap-4">
                <img
                  src={avatarShree}
                  alt="CA Shree J, Managing Partner"
                  referrerPolicy="no-referrer"
                  className="w-11 h-11 rounded-full object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                    &ldquo;Moving 280 GST and audit clients from Excel trackers to EASYFIRMS cut our monthly follow-up calls by 65% within two filing cycles.&rdquo;
                  </p>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                    <strong className="text-slate-900 dark:text-white">CA Shree J</strong> · Managing Partner, Shree AMS &amp; Associates · Mumbai
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 3. Trusted CA Firm Strip */}
          <section className="max-w-7xl mx-auto px-6 py-12 border-b border-slate-200/80 dark:border-slate-800">
            <div className="text-center mb-6">
              <p className="text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400 uppercase">
                Trusted by 1,500+ Chartered Accountants, Company Secretaries &amp; Tax Practices
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
              <TrustedFirmMonogram code="SA" name="Shree AMS & Co." city="Mumbai" />
              <TrustedFirmMonogram code="DC" name="Deshmukh & Associates" city="Pune" />
              <TrustedFirmMonogram code="KP" name="Kulkarni Patel LLP" city="Ahmedabad" />
              <TrustedFirmMonogram code="NV" name="Nair Venkat CAs" city="Bengaluru" />
              <TrustedFirmMonogram code="MR" name="Mehta Rathi & Co." city="Jaipur" />
              <TrustedFirmMonogram code="SG" name="Sengupta & Gupta" city="Kolkata" />
            </div>
          </section>

          {/* 4. Narrative Hook + Day-in-the-Life Comparison */}
          <section className="bg-white dark:bg-slate-950 py-16 lg:py-20 border-b border-slate-200 dark:border-slate-800">
            <div className="max-w-7xl mx-auto px-6">
              <div className="max-w-3xl mx-auto text-center">
                <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
                  THE SPREADSHEET BOTTLENECK
                </p>
                <h2
                  className="font-display text-2xl sm:text-4xl font-bold text-slate-900 dark:text-white mt-2 tracking-tight"
                  style={{ textWrap: 'balance' }}
                >
                  Still Running Your CA Firm on Excel and WhatsApp?
                </h2>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
                  Scattered sheets create silent filing blind spots during the 11th, 13th, and 20th GST peaks. Compare a typical partner day before and after switching to EASYFIRMS.
                </p>
              </div>

              <div className="mt-10 grid md:grid-cols-2 gap-6 items-stretch">
                {/* Without EASYFIRMS */}
                <div className="rounded-2xl border border-rose-200 dark:border-rose-900/50 bg-rose-50/40 dark:bg-rose-950/15 p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 pb-4 border-b border-rose-200/70 dark:border-rose-900/40">
                      <div>
                        <div className="text-xs font-semibold text-rose-700 dark:text-rose-400">WITHOUT EASYFIRMS</div>
                        <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white mt-0.5">
                          Excel + WhatsApp + Paper Folders
                        </h3>
                      </div>
                      <span className="font-mono-tabular text-xs font-bold text-rose-700 dark:text-rose-400 whitespace-nowrap shrink-0">
                        ~3.5 hrs lost/day
                      </span>
                    </div>

                    <ul className="mt-4 divide-y divide-rose-200/50 dark:divide-rose-900/30 text-sm">
                      {[
                        { task: 'Chasing articles for filing status on WhatsApp', cost: '45 min' },
                        { task: 'Manually sorting QRMP vs Monthly GST clients', cost: '40 min' },
                        { task: 'Searching shared sheets for GST & TRACES logins', cost: '35 min' },
                        { task: 'Locating physical balance sheets & DSC tokens', cost: '50 min' },
                        { task: 'Tallying unbilled work & pending fee follow-ups', cost: '40 min' },
                      ].map((row) => (
                        <li key={row.task} className="py-3 flex items-center justify-between gap-3">
                          <span className="flex items-start gap-2.5 text-slate-700 dark:text-slate-200">
                            <X className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                            <span>{row.task}</span>
                          </span>
                          <span className="font-mono-tabular text-xs font-semibold text-rose-700 dark:text-rose-400 shrink-0">
                            {row.cost}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* With EASYFIRMS */}
                <div className="rounded-2xl border border-teal-200 dark:border-teal-900/50 bg-teal-50/40 dark:bg-teal-950/15 p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 pb-4 border-b border-teal-200/70 dark:border-teal-900/40">
                      <div>
                        <div className="text-xs font-semibold text-teal-700 dark:text-teal-400">WITH EASYFIRMS PMS</div>
                        <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white mt-0.5">
                          One Unified Compliance Desk
                        </h3>
                      </div>
                      <span className="font-mono-tabular text-xs font-bold text-teal-700 dark:text-teal-400 whitespace-nowrap shrink-0">
                        Under 20 mins/day
                      </span>
                    </div>

                    <ul className="mt-4 divide-y divide-teal-200/50 dark:divide-teal-900/30 text-sm">
                      {[
                        { task: 'Instant partner dashboard across overdue & due-week tasks', tag: 'Live View' },
                        { task: 'Auto-scheduled GSTR-1, IFF, CMP-08 & TDS deadlines', tag: 'Automated' },
                        { task: 'AES-256 encrypted portal vault with audit-logged reveals', tag: '1-Click' },
                        { task: 'Digital Register In/Out with shelf & DSC expiry tracking', tag: 'Indexed' },
                        { task: 'Logged timers flow directly into fee invoices & receipts', tag: 'Linked' },
                      ].map((row) => (
                        <li key={row.task} className="py-3 flex items-center justify-between gap-3">
                          <span className="flex items-start gap-2.5 text-slate-800 dark:text-slate-100">
                            <Check className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                            <span>{row.task}</span>
                          </span>
                          <span className="font-mono-tabular text-xs font-semibold text-teal-700 dark:text-teal-400 shrink-0">
                            {row.tag}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Savings Strip */}
              <div className="mt-6 rounded-xl bg-indigo-950 text-white px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2.5 text-sm font-medium">
                  <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
                  <span>Reclaim 12+ partner and manager hours every week across GST, TDS, and Audit cycles.</span>
                </div>
                <Link
                  to="/register"
                  className="text-xs font-semibold text-teal-300 hover:text-teal-200 inline-flex items-center gap-1 whitespace-nowrap shrink-0"
                >
                  Switch in 15 minutes <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </section>

          {/* 5. 4-Column Stat Strip */}
          <section className="bg-[#F8FAFC] dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800 py-12">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { val: '1,500+', label: 'Indian CA & Tax Firms' },
                { val: '4.2L+', label: 'Statutory Returns Tracked' },
                { val: '99.9%', label: 'Encrypted Vault Uptime' },
                { val: '4.9 / 5', label: 'Partner Satisfaction Score' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="font-mono-tabular text-3xl sm:text-4xl font-extrabold text-indigo-900 dark:text-indigo-300">
                    {stat.val}
                  </div>
                  <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1 font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 6. Core Capabilities Alternating Showcase */}
          <section id="features" className="bg-white dark:bg-slate-950 py-16 lg:py-20 border-b border-slate-200 dark:border-slate-800">
            <div className="max-w-7xl mx-auto px-6">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
                  COMPLETE PRACTICE WORKSPACE
                </p>
                <h2
                  className="font-display text-2xl sm:text-4xl font-bold text-slate-900 dark:text-white mt-2 tracking-tight"
                  style={{ textWrap: 'balance' }}
                >
                  Tasks, clients, and team — in one place
                </h2>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
                  Click through interactive EASYFIRMS workspace previews built around Indian GST, Income Tax, MCA, and internal office operations.
                </p>
              </div>

              <div className="mt-14 space-y-16 lg:space-y-20">
                {/* Block 1: Task Management */}
                <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  <div className="lg:col-span-5">
                    <p className="text-xs font-semibold text-indigo-800 dark:text-indigo-300">
                      01 · TASK MANAGEMENT &amp; STATUTORY RULES
                    </p>
                    <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white mt-2 tracking-tight">
                      Auto-schedule Monthly, QRMP &amp; Audit filings with zero duplicates
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
                      Create tasks across hundreds of clients based on GST applicability and filing frequency. Set successor task triggers so GSTR-3B or audit follow-ups queue automatically once preparation finishes.
                    </p>
                    <ul className="mt-5 space-y-2.5 text-sm text-slate-700 dark:text-slate-200">
                      <li className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                        <span>Dedicated QRMP IFF (13th), PMT-06 (25th) &amp; CMP-08 schedules</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                        <span>Custom checklists, priority tags, and duplicate-period guards</span>
                      </li>
                    </ul>
                  </div>
                  <div className="lg:col-span-7">
                    <TaskQueueCapabilityPreview />
                  </div>
                </div>

                {/* Block 2: Client Directory & Vault */}
                <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  <div className="lg:col-span-7 order-2 lg:order-1">
                    <ClientVaultCapabilityPreview />
                  </div>
                  <div className="lg:col-span-5 order-1 lg:order-2">
                    <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
                      02 · CLIENT MASTER &amp; AES-256 VAULT
                    </p>
                    <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white mt-2 tracking-tight">
                      Instant PAN, GSTIN &amp; encrypted portal lookup for every client
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
                      Stop storing GST, Income Tax, TRACES, and MCA credentials in shared spreadsheets. Keep 8-tab client records, contact persons, DSC expiry alerts, and masked portal passwords in one vault.
                    </p>
                    <ul className="mt-5 space-y-2.5 text-sm text-slate-700 dark:text-slate-200">
                      <li className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                        <span>Server-side AES-256-GCM encryption with masked reveal logs</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                        <span>Try typing &ldquo;Apex&rdquo; or &ldquo;F-118&rdquo; in the preview to test live filtering</span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Block 3: Team Workload & Activity Log */}
                <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  <div className="lg:col-span-5">
                    <p className="text-xs font-semibold text-indigo-800 dark:text-indigo-300">
                      03 · TEAM CAPACITY, ATTENDANCE &amp; TIMERS
                    </p>
                    <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white mt-2 tracking-tight">
                      Balance partner &amp; article workloads before peak deadlines hit
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
                      See exact active tasks and logged hours per team member, enforce Admin/Manager/Employee permissions, and review every document upload or status change in real time.
                    </p>
                    <ul className="mt-5 space-y-2.5 text-sm text-slate-700 dark:text-slate-200">
                      <li className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                        <span>Daily staff attendance register &amp; live task time tracking</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                        <span>Role-based control over password reveals and deletions</span>
                      </li>
                    </ul>
                  </div>
                  <div className="lg:col-span-7">
                    <TeamWorkloadCapabilityPreview />
                  </div>
                </div>
              </div>

              {/* 4-Card Utility Strip */}
              <div className="mt-14 pt-12 border-t border-slate-200 dark:border-slate-800 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {[
                  {
                    icon: MessageSquareText,
                    title: 'Bulk WhatsApp Reminders',
                    desc: 'Send targeted data-request templates to pending GST clients in one batch.',
                  },
                  {
                    icon: FolderLock,
                    title: 'Register In / Out',
                    desc: 'Track physical ledgers, balance sheets, and DSC tokens by cupboard shelf.',
                  },
                  {
                    icon: Database,
                    title: 'Encrypted Document Vault',
                    desc: '2 GB free firm storage on trial, scaling smoothly with paid annual tiers.',
                  },
                  {
                    icon: CalendarClock,
                    title: 'Statutory Calendar',
                    desc: 'Pre-mapped dates across GST, TDS 24Q/26Q, Section 211 &amp; MCA AOC-4.',
                  },
                ].map((card) => (
                  <div
                    key={card.title}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900 p-5"
                  >
                    <card.icon className="w-5 h-5 text-indigo-800 dark:text-indigo-300" />
                    <h4 className="font-display text-sm font-bold text-slate-900 dark:text-white mt-3">
                      {card.title}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 7. Comparison Matrix (Excel & Generic Tools Only) + Indigo-to-Teal CTA Banner */}
          <section id="comparison" className="bg-[#F8FAFC] dark:bg-slate-900/40 py-16 lg:py-20 border-b border-slate-200 dark:border-slate-800">
            <div className="max-w-7xl mx-auto px-6">
              <div className="max-w-3xl mx-auto text-center">
                <p className="text-xs font-semibold text-indigo-800 dark:text-indigo-300">
                  PRACTICE COMPARISON
                </p>
                <h2
                  className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-2 tracking-tight"
                  style={{ textWrap: 'balance' }}
                >
                  EASYFIRMS PMS vs Excel &amp; Generic Tools
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">
                  Built specifically around Indian statutory compliance rather than generic boards or fragile spreadsheets.
                </p>
              </div>

              <div className="mt-10 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-x-auto shadow-xs">
                <table className="w-full min-w-[680px] text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60">
                      <th className="py-4 px-5 font-display text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wide">
                        Practice Capability
                      </th>
                      <th className="py-4 px-5 font-display text-xs font-bold text-indigo-900 dark:text-indigo-300 bg-indigo-50/60 dark:bg-indigo-950/30">
                        EASYFIRMS PMS
                      </th>
                      <th className="py-4 px-5 font-display text-xs font-bold text-slate-600 dark:text-slate-400">
                        Excel Spreadsheets
                      </th>
                      <th className="py-4 px-5 font-display text-xs font-bold text-slate-600 dark:text-slate-400">
                        Generic PM Tools
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs sm:text-sm">
                    {comparisonRows.map((row) => (
                      <tr key={row.feature} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/30">
                        <td className="py-3.5 px-5 font-medium text-slate-900 dark:text-white">
                          {row.feature}
                        </td>
                        <td className="py-3.5 px-5 font-semibold text-teal-800 dark:text-teal-300 bg-indigo-50/30 dark:bg-indigo-950/20">
                          <span className="inline-flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                            <span>{row.easyfirms}</span>
                          </span>
                        </td>
                        <td className="py-3.5 px-5 text-slate-500 dark:text-slate-400">{row.excel}</td>
                        <td className="py-3.5 px-5 text-slate-500 dark:text-slate-400">{row.generic}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Indigo-to-Teal Gradient Banner */}
              <div className="mt-10 rounded-2xl bg-gradient-to-r from-indigo-900 via-indigo-800 to-teal-700 text-white p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-lg shadow-indigo-950/15">
                <div className="max-w-2xl">
                  <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                    Ready to stop missing deadlines?
                  </h3>
                  <p className="text-sm text-indigo-100 mt-2 leading-relaxed">
                    Start your 7-day free trial with 2 GB encrypted vault storage or call us directly at{' '}
                    <a href={CONTACT_PHONE_TEL} className="font-mono-tabular font-semibold underline text-white">
                      {CONTACT_PHONE_DISPLAY}
                    </a>{' '}
                    for a guided walkthrough.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <Link
                    to={user ? '/pms/dashboard' : '/register'}
                    className="px-5 py-3 bg-white text-indigo-900 hover:bg-indigo-50 text-xs sm:text-sm font-bold rounded-xl transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
                  >
                    {user ? 'Go to Dashboard' : 'Start 7-Day Free Trial'}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={scrollToDemo}
                    className="px-5 py-3 border border-white/35 hover:bg-white/10 text-white text-xs sm:text-sm font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0"
                  >
                    Book 15-min Demo
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* 8. 4 Practice Pillars */}
          <section className="bg-white dark:bg-slate-950 py-16 lg:py-20 border-b border-slate-200 dark:border-slate-800">
            <div className="max-w-7xl mx-auto px-6">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
                  ENGINEERED FOR INDIAN CA PRACTICES
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-2 tracking-tight">
                  Built on four non-negotiable practice pillars
                </h2>
              </div>

              <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {[
                  {
                    kind: 'security' as const,
                    title: 'Security First',
                    desc: 'AES-256-GCM portal password encryption and strict firm-level query isolation.',
                  },
                  {
                    kind: 'accuracy' as const,
                    title: 'Pinpoint Accuracy',
                    desc: 'Automated GST QRMP, Monthly, Advance Tax & MCA due dates without duplicate clutter.',
                  },
                  {
                    kind: 'practical' as const,
                    title: 'Practical Workflows',
                    desc: 'Handles Register In/Out shelves, DSC tokens, checklists, and fee receipts natively.',
                  },
                  {
                    kind: 'fast' as const,
                    title: 'Lightning Fast',
                    desc: 'Instant PAN, File No, and client search across 3,000+ entities without spreadsheet lag.',
                  },
                ].map((pillar) => (
                  <div
                    key={pillar.title}
                    className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900 p-6"
                  >
                    <PillarVectorDiagram kind={pillar.kind} />
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-white mt-4">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 9. How It Works (3 Steps) */}
          <section className="bg-[#F8FAFC] dark:bg-slate-900/40 py-16 lg:py-20 border-b border-slate-200 dark:border-slate-800">
            <div className="max-w-7xl mx-auto px-6">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold text-indigo-800 dark:text-indigo-300">
                  RAPID ONBOARDING
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-2 tracking-tight">
                  Go live before your next GST filing cycle in 3 steps
                </h2>
              </div>

              <div className="mt-8 grid md:grid-cols-3 gap-6">
                {[
                  {
                    step: '01',
                    title: 'Import Your Clients',
                    desc: 'Download our XLSX template, validate PAN, GSTIN, and QRMP status in preview, and bulk upload your entire client master in minutes.',
                  },
                  {
                    step: '02',
                    title: 'Tasks Are Auto-Created',
                    desc: 'Recurring GST, Income Tax, TDS, and MCA compliance tasks populate automatically based on each client profile and statutory calendar.',
                  },
                  {
                    step: '03',
                    title: 'Track, File & Bill',
                    desc: 'Assign staff with RBAC roles, verify filings, capture timers, send bulk WhatsApp alerts, and generate fee receipts & invoices cleanly.',
                  },
                ].map((item) => (
                  <div
                    key={item.step}
                    className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6"
                  >
                    <div className="font-mono-tabular text-xs font-bold text-teal-700 dark:text-teal-400">
                      STEP {item.step}
                    </div>
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white mt-2">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-xl border border-indigo-200/80 dark:border-indigo-900/50 bg-indigo-50/60 dark:bg-indigo-950/30 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
                <span className="inline-flex items-center gap-2 font-medium text-indigo-950 dark:text-indigo-200">
                  <FileSpreadsheet className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                  <span>Guided Excel migration included — move 500+ client records in under 15 minutes.</span>
                </span>
                <a
                  href={CONTACT_PHONE_TEL}
                  className="font-mono-tabular font-semibold text-indigo-800 dark:text-indigo-300 hover:underline whitespace-nowrap shrink-0"
                >
                  Helpdesk: {CONTACT_PHONE_DISPLAY}
                </a>
              </div>
            </div>
          </section>

          {/* 10. Testimonials Grid + 6-Card Enterprise Security */}
          <section className="bg-white dark:bg-slate-950 py-16 lg:py-20 border-b border-slate-200 dark:border-slate-800">
            <div className="max-w-7xl mx-auto px-6">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
                  VERIFIED PRACTICE OUTCOMES
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-2 tracking-tight">
                  Loved by CA firms across India
                </h2>
              </div>

              <div className="mt-8 grid md:grid-cols-3 gap-6">
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900 p-6 flex flex-col justify-between">
                  <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                    &ldquo;QRMP filtering and successor task rules eliminated the monthly Excel chaos across 280 GST clients within two filing cycles.&rdquo;
                  </p>
                  <div className="mt-5 pt-4 border-t border-slate-200/80 dark:border-slate-800 flex items-center gap-3">
                    <img
                      src={avatarShree}
                      alt="CA Shree J"
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 rounded-full object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                    />
                    <div className="text-xs">
                      <div className="font-semibold text-slate-900 dark:text-white">CA Shree J</div>
                      <div className="text-slate-500 dark:text-slate-400">Shree AMS &amp; Associates · Mumbai</div>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900 p-6 flex flex-col justify-between">
                  <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                    &ldquo;DSC expiry reminders and encrypted TRACES/GST credential reveals keep our 14-person team accountable without sharing raw passwords.&rdquo;
                  </p>
                  <div className="mt-5 pt-4 border-t border-slate-200/80 dark:border-slate-800 flex items-center gap-3">
                    <img
                      src={avatarPriya}
                      alt="Priya Sharma"
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 rounded-full object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                    />
                    <div className="text-xs">
                      <div className="font-semibold text-slate-900 dark:text-white">Priya Sharma</div>
                      <div className="text-slate-500 dark:text-slate-400">Deshmukh &amp; Co · Pune</div>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900 p-6 flex flex-col justify-between">
                  <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                    &ldquo;Flat ₹4,999/year pricing with zero GST meant we could onboard all articles immediately instead of juggling shared logins.&rdquo;
                  </p>
                  <div className="mt-5 pt-4 border-t border-slate-200/80 dark:border-slate-800 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-indigo-800 text-white font-display text-xs font-bold flex items-center justify-center shrink-0">
                      AK
                    </div>
                    <div className="text-xs">
                      <div className="font-semibold text-slate-900 dark:text-white">CA Arvind Kulkarni</div>
                      <div className="text-slate-500 dark:text-slate-400">Kulkarni Patel LLP · Ahmedabad</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 6-Card Enterprise Security Architecture */}
              <div className="mt-16 pt-14 border-t border-slate-200 dark:border-slate-800">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold text-indigo-800 dark:text-indigo-300">
                    ENTERPRISE-GRADE SECURITY
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-2 tracking-tight">
                    Taxpayer confidentiality engineered at every layer
                  </h2>
                </div>

                <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {[
                    {
                      icon: KeyRound,
                      title: 'AES-256-GCM Portal Vault',
                      desc: 'Client GST, ITR, TRACES, MCA & DSC passwords stay encrypted at rest on the server.',
                    },
                    {
                      icon: ShieldCheck,
                      title: 'Strict Firm Tenant Isolation',
                      desc: 'Every database query enforces authenticated firm ownership so zero cross-firm leakage can occur.',
                    },
                    {
                      icon: BellRing,
                      title: 'Audit-Logged Reveals',
                      desc: 'Every credential reveal, task deletion, and permission update logs user, timestamp, and entity.',
                    },
                    {
                      icon: Lock,
                      title: 'Salted Scrypt Password Auth',
                      desc: 'User passwords use per-account random cryptographic salts and HTTP-only session cookies.',
                    },
                    {
                      icon: UserCheck,
                      title: 'Granular Staff RBAC',
                      desc: 'Restrict sensitive credential reveals, client exports, and fee deletions by Admin, Manager, or Employee.',
                    },
                    {
                      icon: FileCheck2,
                      title: 'Permission-Checked Cloud Files',
                      desc: 'Client audit workings and PDFs serve only through authenticated, role-verified endpoints.',
                    },
                  ].map((sec) => (
                    <div
                      key={sec.title}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex items-start gap-3.5"
                    >
                      <div className="w-9 h-9 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-800 dark:text-indigo-300 flex items-center justify-center shrink-0">
                        <sec.icon className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                          {sec.title}
                        </h3>
                        <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                          {sec.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 11. Transparent Flat Annual Pricing + Instant GST Split Tool */}
          <section className="bg-[#F8FAFC] dark:bg-slate-900/40 py-16 lg:py-20 border-b border-slate-200 dark:border-slate-800">
            <div className="max-w-7xl mx-auto px-6">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold text-indigo-800 dark:text-indigo-300">
                    TRANSPARENT ANNUAL PRICING
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-2 tracking-tight">
                    Flat annual pricing starting at ₹4,999/year — zero GST
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">
                    Scale articles and partners without per-seat penalties. Every tier includes encrypted client vaults and statutory compliance rules.
                  </p>
                </div>
                <Link
                  to="/pricing"
                  className="text-sm font-semibold text-indigo-800 dark:text-indigo-300 hover:underline inline-flex items-center gap-1 whitespace-nowrap shrink-0"
                >
                  Compare full plan limits <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="mt-8 grid md:grid-cols-3 gap-6">
                {[
                  {
                    code: 'starter_annual',
                    name: 'Starter Practice',
                    audience: 'Solo CAs & emerging tax teams',
                    price: '₹4,999',
                    limits: 'Up to 5 Users · 500 Clients · 3 GB Vault',
                    features: [
                      'Full compliance calendar & QRMP tracking',
                      '8-tab client vault & AES-256 logins',
                      'Attendance, live timers & fee receipts',
                    ],
                    featured: false,
                  },
                  {
                    code: 'growth_annual',
                    name: 'Growth Firm',
                    audience: 'Multi-partner mid-sized practices',
                    price: '₹10,999',
                    limits: 'Up to 15 Users · 1,000 Clients · 10 GB Vault',
                    features: [
                      'Everything in Starter Practice',
                      'Successor task chains & bulk WhatsApp alerts',
                      'Granular staff RBAC role permissions',
                    ],
                    featured: true,
                  },
                  {
                    code: 'enterprise_annual',
                    name: 'Scale Practice',
                    audience: 'Multi-branch CA & audit firms',
                    price: '₹19,999',
                    limits: 'Unlimited Users · 3,000 Clients · 30 GB Vault',
                    features: [
                      'Everything in Growth Firm',
                      'Multi-firm entity switcher for partners',
                      'Priority Excel migration & onboarding',
                    ],
                    featured: false,
                  },
                ].map((plan) => (
                  <div
                    key={plan.name}
                    className={`rounded-2xl p-6 flex flex-col justify-between border bg-white dark:bg-slate-900 ${
                      plan.featured
                        ? 'border-indigo-700 dark:border-indigo-500 shadow-md shadow-indigo-950/[0.06]'
                        : 'border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-medium text-slate-500 dark:text-slate-400">{plan.audience}</span>
                        {plan.featured && (
                          <span className="font-semibold text-teal-700 dark:text-teal-400 whitespace-nowrap">
                            Most Popular
                          </span>
                        )}
                      </div>
                      <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white mt-2">
                        {plan.name}
                      </h3>
                      <div className="mt-4 flex items-baseline gap-1.5">
                        <span className="font-mono-tabular text-3xl font-extrabold text-slate-900 dark:text-white">
                          {plan.price}
                        </span>
                        <span className="text-xs text-slate-500 dark:text-slate-400">/ year (No GST)</span>
                      </div>
                      <div className="mt-3 pb-4 border-b border-slate-100 dark:border-slate-800 text-xs font-medium text-slate-700 dark:text-slate-300">
                        {plan.limits}
                      </div>
                      <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
                        {plan.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5">
                            <Check className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="mt-6 grid grid-cols-2 gap-2.5">
                      <Link
                        to="/register"
                        className="py-2.5 px-3 text-center text-xs font-semibold rounded-xl transition-colors bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white whitespace-nowrap shrink-0"
                      >
                        Start Free Trial
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleBuyNow(plan.code)}
                        className={`py-2.5 px-3 text-center text-xs font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 ${
                          plan.featured
                            ? 'bg-indigo-800 hover:bg-indigo-900 text-white'
                            : 'bg-slate-900 dark:bg-indigo-700 hover:bg-slate-800 dark:hover:bg-indigo-600 text-white'
                        }`}
                      >
                        Buy Now
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Instant GST Calculator */}
              <div className="mt-10 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 grid lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-5">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-teal-700 dark:text-teal-400">
                    <Calculator className="w-4 h-4 shrink-0" />
                    <span>Free Practice Utility · Zero Login</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white mt-2">
                    Instant GST Split &amp; Statutory Calculators
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                    Verify CGST + SGST breakdowns instantly or open the full suite for GSTR-3B late fees and Section 211 advance tax instalments.
                  </p>
                  <Link
                    to="/tools/gst-calculators"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-800 dark:text-indigo-300 hover:underline"
                  >
                    Open Full GST, Late Fee &amp; Advance Tax Calculators <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <div className="lg:col-span-7 bg-[#F8FAFC] dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="quick-gst-amount" className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                        Taxable Amount (₹)
                      </label>
                      <input
                        id="quick-gst-amount"
                        type="number"
                        min={0}
                        value={quickGstAmt}
                        onChange={(e) => setQuickGstAmt(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 font-mono-tabular text-sm focus:outline-none focus:border-indigo-700"
                      />
                    </div>
                    <div>
                      <span className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                        GST Rate Slab
                      </span>
                      <div className="grid grid-cols-4 gap-1.5">
                        {([5, 12, 18, 28] as const).map((r) => (
                          <button
                            key={r}
                            type="button"
                            onClick={() => setQuickGstRate(r)}
                            className={`py-2 text-xs font-mono-tabular font-semibold rounded-lg border transition-colors ${
                              quickGstRate === r
                                ? 'bg-indigo-800 text-white border-indigo-800'
                                : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-indigo-400'
                            }`}
                          >
                            {r}%
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-slate-200/70 dark:border-slate-800 grid grid-cols-3 gap-4">
                    <div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">CGST ({quickGstRate / 2}%)</div>
                      <div className="font-mono-tabular text-sm sm:text-base font-bold text-slate-900 dark:text-white mt-0.5">
                        {formatINR(quickTax / 2)}
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">SGST ({quickGstRate / 2}%)</div>
                      <div className="font-mono-tabular text-sm sm:text-base font-bold text-slate-900 dark:text-white mt-0.5">
                        {formatINR(quickTax / 2)}
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">Total Invoice</div>
                      <div className="font-mono-tabular text-sm sm:text-base font-bold text-teal-700 dark:text-teal-400 mt-0.5">
                        {formatINR(quickTotal)}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 12. Overview + Live "Book a free 15-min demo" Split Card */}
          <section id="book-demo" className="bg-white dark:bg-slate-950 py-16 lg:py-20 border-b border-slate-200 dark:border-slate-800">
            <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-5">
                <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
                  GUIDED WALKTHROUGH &amp; MIGRATION
                </p>
                <h2
                  className="font-display text-2xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight"
                  style={{ textWrap: 'balance' }}
                >
                  See how EASYFIRMS organizes GST, ITR, Audit &amp; Billing in 15 minutes
                </h2>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  Walk through real CA workflows with our onboarding specialist—no sales pressure. Bring a sample client spreadsheet and see how fast your firm goes live.
                </p>

                <ul className="space-y-3 text-sm text-slate-700 dark:text-slate-200">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                    <span>Live Excel client master import &amp; QRMP applicability tagging</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                    <span>AES-256 client portal vault, DSC expiry alerts &amp; RBAC configuration</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                    <span>Fee billing, Register In/Out &amp; bulk WhatsApp client reminders</span>
                  </li>
                </ul>

                <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-4">
                  <a
                    href={CONTACT_PHONE_TEL}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-indigo-400 text-xs font-mono-tabular font-semibold text-slate-800 dark:text-slate-200 transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-indigo-800 dark:text-indigo-300 shrink-0" />
                    <span>Call {CONTACT_PHONE_DISPLAY}</span>
                  </a>
                  <a
                    href={CONTACT_WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-teal-200 dark:border-teal-800 bg-teal-50/70 dark:bg-teal-950/30 hover:bg-teal-100/70 text-xs font-semibold text-teal-800 dark:text-teal-300 transition-colors"
                  >
                    WhatsApp {CONTACT_PHONE_RAW}
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900 p-6 sm:p-8 shadow-sm">
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    Book a free 15-min demo
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
                    Leave your details and we&apos;ll reach out via call or WhatsApp ({CONTACT_PHONE_DISPLAY}).
                  </p>

                  {demoBooked ? (
                    <div className="mt-6 rounded-xl border border-teal-200 dark:border-teal-800 bg-teal-50/80 dark:bg-teal-950/40 p-5 space-y-3">
                      <div className="flex items-center gap-2 text-sm font-bold text-teal-900 dark:text-teal-200">
                        <CheckCircle2 className="w-5 h-5 text-teal-600 dark:text-teal-400 shrink-0" />
                        <span>Demo request received!</span>
                      </div>
                      <p className="text-xs sm:text-sm text-teal-800 dark:text-teal-300 leading-relaxed">
                        Thank you, {demoForm.name}. Our onboarding specialist will contact you shortly on {demoForm.phone}. Need immediate assistance? Call{' '}
                        <a href={CONTACT_PHONE_TEL} className="font-mono-tabular font-semibold underline">
                          {CONTACT_PHONE_DISPLAY}
                        </a>
                        .
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setDemoBooked(false);
                          setDemoForm({ name: '', email: '', phone: '', firmName: '' });
                        }}
                        className="text-xs font-semibold text-indigo-800 dark:text-indigo-300 hover:underline"
                      >
                        Submit another request
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleDemoSubmit} className="mt-5 space-y-4">
                      <div>
                        <label htmlFor="demo-name" className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                          Full Name *
                        </label>
                        <input
                          id="demo-name"
                          type="text"
                          required
                          value={demoForm.name}
                          onChange={(e) => setDemoForm({ ...demoForm, name: e.target.value })}
                          placeholder="CA Shree J"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-indigo-700"
                        />
                      </div>

                      <div>
                        <label htmlFor="demo-email" className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                          Email Address *
                        </label>
                        <input
                          id="demo-email"
                          type="email"
                          required
                          value={demoForm.email}
                          onChange={(e) => setDemoForm({ ...demoForm, email: e.target.value })}
                          placeholder="partner@yourfirm.in"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-indigo-700"
                        />
                      </div>

                      <div className="grid sm:grid-cols-2 gap-3.5">
                        <div>
                          <label htmlFor="demo-phone" className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                            Mobile Number *
                          </label>
                          <div className="flex rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 overflow-hidden focus-within:border-indigo-700">
                            <span className="px-3 py-2.5 text-xs font-mono-tabular font-semibold text-slate-500 bg-slate-50 dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 shrink-0">
                              +91
                            </span>
                            <input
                              id="demo-phone"
                              type="tel"
                              required
                              value={demoForm.phone}
                              onChange={(e) => setDemoForm({ ...demoForm, phone: e.target.value })}
                              placeholder="98239 94723"
                              className="w-full px-3 py-2.5 text-sm font-mono-tabular bg-transparent text-slate-900 dark:text-white focus:outline-none"
                            />
                          </div>
                        </div>

                        <div>
                          <label htmlFor="demo-firm" className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                            Firm Name (Optional)
                          </label>
                          <input
                            id="demo-firm"
                            type="text"
                            value={demoForm.firmName}
                            onChange={(e) => setDemoForm({ ...demoForm, firmName: e.target.value })}
                            placeholder="Deshmukh & Co."
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-indigo-700"
                          />
                        </div>
                      </div>

                      {demoError && (
                        <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-xs font-medium text-rose-700 dark:text-rose-300 flex items-center gap-2">
                          <ShieldAlert className="w-4 h-4 shrink-0" />
                          <span>{demoError}</span>
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={demoSubmitting}
                        className="w-full py-3 px-5 bg-indigo-800 hover:bg-indigo-900 disabled:opacity-60 text-white text-sm font-semibold rounded-xl transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
                      >
                        {demoSubmitting ? 'Scheduling Demo...' : 'Request 15-min Live Demo'}
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* 13. Expandable Practice FAQ Accordion */}
          <section className="bg-[#F8FAFC] dark:bg-slate-900/40 py-16 lg:py-20">
            <div className="max-w-4xl mx-auto px-6">
              <div className="text-center mb-8">
                <p className="text-xs font-semibold text-indigo-800 dark:text-indigo-300">
                  PRACTICE ONBOARDING FAQ
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-2 tracking-tight">
                  Frequently Asked Questions
                </h2>
              </div>

              <div className="divide-y divide-slate-200 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-2xl px-6">
                {faqs.map((item, idx) => (
                  <div key={item.q} className="py-4">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                      className="w-full flex items-center justify-between text-left text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 gap-4"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 text-slate-400 transition-transform duration-150 ${
                          openFaq === idx ? 'rotate-180 text-indigo-700 dark:text-indigo-300' : ''
                        }`}
                      />
                    </button>
                    {openFaq === idx && (
                      <p className="mt-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {item.a}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>

        <PublicFooter />
      </div>
    </MotionConfig>
  );
}

export function GstCalculatorsPage() {
  const [amount, setAmount] = useState('100000');
  const [rate, setRate] = useState(18);
  const [mode, setMode] = useState<'exclusive' | 'inclusive'>('exclusive');
  const [supplyType, setSupplyType] = useState<'intra' | 'inter'>('intra');

  const [daysLate, setDaysLate] = useState('12');
  const [nilReturn, setNilReturn] = useState(false);

  const [estTax, setEstTax] = useState('240000');

  const amtNum = Math.max(0, Number(amount) || 0);
  const baseAmt = mode === 'exclusive' ? amtNum : amtNum / (1 + rate / 100);
  const gstTotal = mode === 'exclusive' ? (amtNum * rate) / 100 : amtNum - baseAmt;
  const totalAmt = baseAmt + gstTotal;

  const lateDaysNum = Math.max(0, Number(daysLate) || 0);
  const perDayFee = nilReturn ? 20 : 50;
  const computedLateFee = Math.min(nilReturn ? 500 : 10000, lateDaysNum * perDayFee);

  const advTax = Math.max(0, Number(estTax) || 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-slate-950">
      <PublicNavbar />
      <main className="flex-1 max-w-6xl mx-auto w-full px-6 py-12">
        <div className="mb-8">
          <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">FREE PRACTICE TOOLS</p>
          <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white mt-1">
            GST, Late Fee &amp; Advance Tax Calculators
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">
            Instant statutory calculations for Indian CA practices and their clients.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">01. GST Tax Breakdown Calculator</h2>
            <div className="mt-4 grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Amount (₹)</label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-950 font-mono-tabular text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">GST Slab</label>
                <div className="grid grid-cols-4 gap-1.5">
                  {[5, 12, 18, 28].map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRate(r)}
                      className={`py-2 text-xs font-mono-tabular font-semibold rounded-lg border transition-colors ${
                        rate === r
                          ? 'bg-indigo-800 text-white border-indigo-800'
                          : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {r}%
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Tax Mode</label>
                <div className="flex gap-2">
                  {(['exclusive', 'inclusive'] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMode(m)}
                      className={`flex-1 py-2 text-xs font-medium rounded-lg border capitalize ${
                        mode === m
                          ? 'bg-indigo-50 dark:bg-indigo-950 border-indigo-700 text-indigo-800 dark:text-indigo-300'
                          : 'border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      GST {m}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Supply Type</label>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setSupplyType('intra')}
                    className={`flex-1 py-2 text-xs font-medium rounded-lg border ${
                      supplyType === 'intra'
                        ? 'bg-indigo-50 dark:bg-indigo-950 border-indigo-700 text-indigo-800 dark:text-indigo-300'
                        : 'border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    Intra-State (CGST+SGST)
                  </button>
                  <button
                    type="button"
                    onClick={() => setSupplyType('inter')}
                    className={`flex-1 py-2 text-xs font-medium rounded-lg border ${
                      supplyType === 'inter'
                        ? 'bg-indigo-50 dark:bg-indigo-950 border-indigo-700 text-indigo-800 dark:text-indigo-300'
                        : 'border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    Inter-State (IGST)
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800 grid sm:grid-cols-3 gap-4">
              <div>
                <div className="text-xs text-slate-500">Taxable Value</div>
                <div className="font-mono-tabular text-xl font-bold mt-1">{formatINR(baseAmt)}</div>
              </div>
              <div>
                <div className="text-xs text-slate-500">
                  {supplyType === 'intra' ? `CGST (${rate / 2}%) + SGST (${rate / 2}%)` : `IGST (${rate}%)`}
                </div>
                <div className="font-mono-tabular text-xl font-bold text-indigo-800 dark:text-indigo-300 mt-1">
                  {formatINR(gstTotal)}
                </div>
                {supplyType === 'intra' && (
                  <div className="text-[11px] font-mono-tabular text-slate-500 mt-0.5">
                    {formatINR(gstTotal / 2)} + {formatINR(gstTotal / 2)}
                  </div>
                )}
              </div>
              <div>
                <div className="text-xs text-slate-500">Total Invoice Value</div>
                <div className="font-mono-tabular text-xl font-bold text-teal-700 dark:text-teal-400 mt-1">
                  {formatINR(totalAmt)}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">02. GSTR-3B Late Fee</h2>
            <div className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Days Delayed Past Due Date</label>
                <input
                  type="number"
                  value={daysLate}
                  onChange={(e) => setDaysLate(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-950 font-mono-tabular text-sm"
                />
              </div>
              <label className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer">
                <input type="checkbox" checked={nilReturn} onChange={(e) => setNilReturn(e.target.checked)} className="rounded" />
                Nil Tax Liability Return (₹20/day vs ₹50/day)
              </label>
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                <div className="text-xs text-slate-500">Estimated Late Fee (CGST + SGST)</div>
                <div className="font-mono-tabular text-2xl font-bold text-rose-600 dark:text-rose-400 mt-1">
                  {formatINR(computedLateFee)}
                </div>
                <p className="text-[11px] text-slate-500 mt-1">
                  Equal split: {formatINR(computedLateFee / 2)} CGST + {formatINR(computedLateFee / 2)} SGST
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">03. Advance Tax Instalment Schedule (Section 211)</h2>
                <p className="text-xs text-slate-500">Enter estimated annual net tax liability after TDS credits.</p>
              </div>
              <div className="w-full sm:w-64">
                <input
                  type="number"
                  value={estTax}
                  onChange={(e) => setEstTax(e.target.value)}
                  placeholder="Net Tax Liability (₹)"
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-950 font-mono-tabular text-sm"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 border-t border-slate-100 dark:border-slate-800 pt-4">
              {[
                { due: '15 June', pct: 15, label: '1st Instalment (Cumulative 15%)' },
                { due: '15 September', pct: 45, label: '2nd Instalment (Cumulative 45%)' },
                { due: '15 December', pct: 75, label: '3rd Instalment (Cumulative 75%)' },
                { due: '15 March', pct: 100, label: '4th Instalment (100%)' },
              ].map((q) => (
                <div key={q.due} className="p-4 rounded-lg bg-[#F8FAFC] dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                  <div className="text-xs font-semibold text-indigo-800 dark:text-indigo-300">{q.due}</div>
                  <div className="font-mono-tabular text-lg font-bold mt-1">{formatINR((advTax * q.pct) / 100)}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">{q.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}

export function PricingPage() {
  const { user, role, isSuperAdmin } = useAuth();
  const { notify } = useToast();
  const navigate = useNavigate();

  const handleBuyNow = (planCode: string) => {
    const checkoutPath = `/checkout?plan=${encodeURIComponent(planCode)}`;
    if (!user) {
      navigate(`/login?redirect=${encodeURIComponent(checkoutPath)}`);
      return;
    }
    if (!isSuperAdmin && role !== 'Admin') {
      notify('Plan checkout is restricted to Firm Admin or Super Admin.', 'error');
      return;
    }
    navigate(checkoutPath);
  };

  const plans = [
    {
      code: 'starter_annual',
      name: 'Starter Practice',
      audience: 'For solo CAs & emerging tax teams',
      price: '₹4,999',
      limits: 'Up to 5 Users · 500 Clients · 3 GB Free Storage',
      features: ['Full Compliance Calendar & Task Engine', '8-Tab Client Vault & Encrypted Logins', 'Attendance & Time Tracking', 'Receipts, Payments & Invoicing'],
      highlight: false,
    },
    {
      code: 'growth_annual',
      name: 'Growth Firm',
      audience: 'For multi-partner mid-sized firms',
      price: '₹10,999',
      limits: 'Up to 15 Users · 1,000 Clients · 10 GB Cloud Storage',
      features: ['Everything in Starter', 'QRMP & Successor Task Automation', 'Bulk WhatsApp & Email Campaigns', 'Granular Staff RBAC Permissions'],
      highlight: true,
    },
    {
      code: 'enterprise_annual',
      name: 'Scale Practice',
      audience: 'For large multi-branch practices',
      price: '₹19,999',
      limits: 'Unlimited Users · 3,000 Clients · 30 GB Cloud Storage',
      features: ['Everything in Growth', 'Multi-Firm Switcher Support', 'Dedicated Encrypted Cloud Vault', 'Priority Onboarding & Migration'],
      highlight: false,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-slate-950">
      <PublicNavbar />
      <main className="flex-1 max-w-6xl mx-auto w-full px-6 py-14">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">TRANSPARENT FIRM PRICING</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold mt-2 text-slate-900 dark:text-white">
            Flat annual pricing per firm—with zero GST
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-3">
            Start with a 7-day free trial including 2 GB free storage, or pay instantly via FamGateway UPI with zero GST surcharge.
          </p>
        </div>

        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`bg-white dark:bg-slate-900 rounded-xl p-6 flex flex-col justify-between border ${
                p.highlight ? 'border-indigo-700 dark:border-indigo-500 shadow-md' : 'border-slate-200 dark:border-slate-800'
              }`}
            >
              <div>
                <div className="text-xs font-semibold text-teal-700 dark:text-teal-400">{p.audience}</div>
                <h3 className="font-display text-xl font-bold mt-1">{p.name}</h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="font-mono-tabular text-3xl font-extrabold">{p.price}</span>
                  <span className="text-xs text-slate-500">/ year (No GST)</span>
                </div>
                <p className="text-xs font-medium text-slate-700 dark:text-slate-300 mt-3 pb-4 border-b border-slate-100 dark:border-slate-800">
                  {p.limits}
                </p>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-2.5">
                <Link
                  to="/register"
                  className="py-2.5 px-3 text-center text-xs font-semibold rounded-lg transition-colors bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white whitespace-nowrap shrink-0"
                >
                  Start Free Trial
                </Link>
                <button
                  type="button"
                  onClick={() => handleBuyNow(p.code)}
                  className={`py-2.5 px-3 text-center text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    p.highlight
                      ? 'bg-indigo-800 hover:bg-indigo-900 text-white'
                      : 'bg-slate-900 dark:bg-indigo-700 hover:bg-slate-800 dark:hover:bg-indigo-600 text-white'
                  }`}
                >
                  Buy Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}

export function ContactPage() {
  const { notify } = useToast();
  const [form, setForm] = useState({ name: '', email: '', phone: '', firmName: '', message: '' });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    try {
      await api.post('/public/contact', form);
      setSent(true);
      notify('Message received. Our team will respond shortly.');
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Failed to send message', 'error');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-slate-950">
      <PublicNavbar />
      <main className="flex-1 max-w-4xl mx-auto w-full px-6 py-14">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="font-display text-2xl font-bold">Contact EASYFIRMS</h1>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                Need help migrating your client Excel master or setting up your firm workspace? Reach out directly.
              </p>
            </div>
            <a
              href={CONTACT_PHONE_TEL}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50/70 dark:bg-indigo-950/30 text-xs font-mono-tabular font-semibold text-indigo-900 dark:text-indigo-200"
            >
              <Phone className="w-3.5 h-3.5 text-teal-600" />
              <span>{CONTACT_PHONE_DISPLAY}</span>
            </a>
          </div>
          {sent ? (
            <div className="mt-6 p-5 rounded-xl bg-teal-50 dark:bg-teal-950/50 border border-teal-200 dark:border-teal-900 text-sm text-teal-900 dark:text-teal-200">
              Thank you! Your inquiry has been logged and our onboarding specialist will contact you within 1 business day.
            </div>
          ) : (
            <form onSubmit={submit} className="mt-6 grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium mb-1">Full Name *</label>
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm bg-transparent" />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Email Address *</label>
                <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm bg-transparent" />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Mobile Number</label>
                <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm bg-transparent" />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Firm Name</label>
                <input value={form.firmName} onChange={(e) => setForm({ ...form, firmName: e.target.value })} className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm bg-transparent" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium mb-1">How can we help? *</label>
                <textarea required rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm bg-transparent" />
              </div>
              <div className="sm:col-span-2">
                <button disabled={sending} className="px-6 py-2.5 bg-indigo-800 hover:bg-indigo-900 text-white text-sm font-semibold rounded-lg">
                  {sending ? 'Sending...' : 'Send Message'}
                </button>
              </div>
            </form>
          )}
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}

export function StaticPublicInfoPage() {
  const { pathname } = useLocation();
  const [supportQuery, setSupportQuery] = useState('');

  const pageMap: Record<string, { kicker: string; title: string; subtitle: string; sections: Array<{ h: string; p: string }> }> = {
    '/about': {
      kicker: 'ABOUT EASYFIRMS',
      title: 'Purpose-built infrastructure for Indian tax and audit practices',
      subtitle: 'We help Chartered Accountants, Company Secretaries, and tax practitioners replace scattered spreadsheets with reliable, encrypted workflows.',
      sections: [
        { h: 'Designed Around Indian Statutory Cycles', p: 'From QRMP quarterly GSTR-1/3B schedules to Section 44AB tax audits and MCA AOC-4/MGT-7 filings, every workflow mirrors how Indian firms operate.' },
        { h: 'Strict Multi-Tenant Data Isolation', p: 'Every firm workspace is strictly isolated at the database query layer with encrypted client credentials and private Cloud Storage.' },
      ],
    },
    '/pms': {
      kicker: 'EASYFIRMS PMS',
      title: 'Practice Management Software built for zero missed due dates',
      subtitle: 'Manage tasks, clients, DSC expiries, registers, attendance, timers, internal chat, and billing from one unified workspace.',
      sections: [
        { h: 'Multi-Client Compliance Engine', p: 'Create tasks across dozens of clients in one click, enforce duplicate period checks, and trigger successor tasks automatically.' },
        { h: 'Client Vault & Register In/Out', p: 'Keep track of physical documents, steel-cupboard shelves, pending returns, and AES-256 encrypted GST/IT/TRACES logins.' },
      ],
    },
    '/books': {
      kicker: 'EASYFIRMS BOOKS (ROADMAP)',
      title: 'GST-Compliant Cloud Accounting for Practitioners & Clients',
      subtitle: 'Included in your EASYFIRMS suite roadmap—connect PMS client profiles seamlessly for sales invoicing, purchase bills, and GSTR-2B reconciliation.',
      sections: [
        { h: 'PMS Integration Ready', p: 'PMS Fees Tracking already supports Account Connections and invoice workflows ready to sync with EASYFIRMS Books in Phase 2.' },
      ],
    },
    '/websites': {
      kicker: 'EASYFIRMS WEBSITES (ROADMAP)',
      title: 'Professional Websites for CA, CS & Tax Firms',
      subtitle: 'Launch an ICAI-compliant digital presence with tax calculators, service pages, and client portal links starting at ₹5,000/year.',
      sections: [
        { h: 'Scheduled for Phase 2', p: 'Your PMS product rail already includes the Websites module slot as we roll out the full template builder after PMS launch.' },
      ],
    },
    '/tools': {
      kicker: 'FREE CA TOOLS',
      title: 'Practical utilities for daily practice calculations',
      subtitle: 'Use our GST Tax Breakdown, GSTR-3B Late Fee, and Advance Tax Instalment calculators anytime.',
      sections: [
        { h: 'Available Calculators', p: 'Visit the GST Calculators page for instant CGST/SGST/IGST splits, late fee projections, and Section 211 advance tax schedules.' },
      ],
    },
    '/faq': {
      kicker: 'FREQUENTLY ASKED QUESTIONS',
      title: 'Answers on pricing, security, and onboarding',
      subtitle: 'Everything firm partners ask before moving from Excel to EASYFIRMS.',
      sections: [
        { h: 'Can we import existing clients from Excel?', p: 'Yes. Download our XLSX template inside Clients -> Import, validate PAN and GSTIN columns in preview, and bulk import in seconds.' },
        { h: 'Can multiple firms be managed from one partner login?', p: 'Yes. Use the Account -> Firms menu to create or switch between multiple practicing entities with complete data isolation.' },
      ],
    },
    '/support': {
      kicker: 'HELP CENTER & GUIDES',
      title: 'Support & Onboarding Documentation',
      subtitle: `Step-by-step help for task automation, client document vault setup, and staff permissions. Direct helpline: ${CONTACT_PHONE_DISPLAY}.`,
      sections: [
        { h: '1. Setting Up Client QRMP Preferences', p: 'Open Clients -> Add or QRMP Preference to tag Monthly vs Quarterly filers so GST task generation matches their filing frequency.' },
        { h: '2. Client Documents & Storage Vault', p: 'New trial firms receive 2 GB free storage automatically inside an encrypted firm vault. Paid practices upgrade into encrypted cloud vault storage with automatic quota management.' },
        { h: '3. Configuring Staff Role Rights', p: 'Navigate to Settings -> Users to assign Admin, Manager, or Employee roles and control access to client login reveal and deletion actions.' },
      ],
    },
    '/privacy': {
      kicker: 'LEGAL',
      title: 'Privacy Policy',
      subtitle: 'How EASYFIRMS protects firm and taxpayer records.',
      sections: [
        { h: 'Data Ownership & Isolation', p: 'Your firm retains 100% ownership of client records, financial entries, and uploaded files. Cross-tenant access is strictly blocked at the API layer.' },
        { h: 'Encryption Standards', p: 'Passwords use salted scrypt hashing and sensitive taxpayer credentials use AES-256-GCM encryption.' },
      ],
    },
    '/terms': {
      kicker: 'LEGAL',
      title: 'Terms and Conditions',
      subtitle: 'Subscription, acceptable use, and service terms for EASYFIRMS.',
      sections: [
        { h: 'Subscription & Trials', p: 'Every new firm receives a 7-day full-feature trial. Paid annual subscriptions activate only upon verified server-side payment confirmation.' },
        { h: 'Compliance Disclaimer', p: 'EASYFIRMS tracks due dates and internal filing workflows. Statutory filing on government portals remains the practitioner’s responsibility.' },
      ],
    },
  };

  const doc = pageMap[pathname] || pageMap['/about'];
  const filteredSections =
    pathname === '/support' && supportQuery
      ? doc.sections.filter((s) => (s.h + s.p).toLowerCase().includes(supportQuery.toLowerCase()))
      : doc.sections;

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-slate-950">
      <PublicNavbar />
      <main className="flex-1 max-w-4xl mx-auto w-full px-6 py-14">
        <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">{doc.kicker}</p>
        <h1 className="font-display text-3xl font-bold mt-2 text-slate-900 dark:text-white">{doc.title}</h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">{doc.subtitle}</p>

        {pathname === '/support' && (
          <input
            value={supportQuery}
            onChange={(e) => setSupportQuery(e.target.value)}
            placeholder="Search help guides (e.g., QRMP, documents, permissions)..."
            className="mt-6 w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm"
          />
        )}

        <div className="mt-8 space-y-4">
          {filteredSections.map((s) => (
            <div key={s.h} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6">
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">{s.h}</h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">{s.p}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/register" className="px-5 py-2.5 bg-indigo-800 hover:bg-indigo-900 text-white text-xs font-semibold rounded-lg">
            Start Free Trial
          </Link>
          <Link to="/tools/gst-calculators" className="px-5 py-2.5 border border-slate-300 dark:border-slate-700 text-xs font-semibold rounded-lg">
            Open GST Calculators
          </Link>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
