import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface RouteSeoSpec {
  title: string;
  description: string;
  keywords?: string;
  robots: string;
  jsonLd?: Record<string, unknown>;
}

export interface HomeFaqItem {
  q: string;
  a: string;
}

export const HOME_FAQS: HomeFaqItem[] = [
  {
    q: 'How does EASYFIRMS automate GST compliance?',
    a: 'Each client profile stores GST applicability, registration type (Regular or Composition), and QRMP filing frequency (Monthly vs Quarterly) so EASYFIRMS automatically generates GSTR-1, GSTR-3B, IFF, PMT-06, and CMP-08 tasks with duplicate-period guards, due-date priority tracking, and portal filing verification.',
  },
  {
    q: 'Is data in the client vault secure?',
    a: 'Yes. All client GST, Income Tax, TRACES, MCA, and DSC passwords are encrypted at rest using server-side AES-256-GCM encryption, masked by default in the workspace, and audit-logged on every reveal, while uploaded client documents stay isolated per firm in encrypted cloud storage served through permission-checked endpoints.',
  },
  {
    q: 'How is EASYFIRMS priced compared to per-user CA software?',
    a: 'EASYFIRMS uses flat annual pricing per firm starting at ₹4,999/year with zero GST. You do not pay extra penalties every time an article or staff member joins your team within your plan tier.',
  },
  {
    q: 'Does EASYFIRMS support QRMP vs Monthly GST task generation?',
    a: 'Yes. You can tag each client as Regular Monthly, Regular QRMP Quarterly, or Composition so monthly GSTR-1/3B or quarterly IFF/PMT-06/CMP-08 compliance calendars populate cleanly without duplicates.',
  },
  {
    q: 'Where are uploaded client documents and practice databases stored?',
    a: 'All firm records and client documents persist directly in connected cloud storage led by TrigisAPI with automatic Cloudflare R2 and Cloudflare D1 failover — never relying on temporary local browser or disk caches.',
  },
];

const HOME_FAQS_SCHEMA = HOME_FAQS.map((item) => ({
  '@type': 'Question',
  name: item.q,
  acceptedAnswer: {
    '@type': 'Answer',
    text: item.a,
  },
}));

function getRouteSeo(pathname: string, origin: string): RouteSeoSpec {
  const canonicalUrl = `${origin}${pathname}`;

  if ((pathname.startsWith('/pms') && pathname !== '/pms') || pathname.startsWith('/account')) {
    return {
      title: 'Protected Workspace | EASYFIRMS CA Practice Software',
      description: 'Authenticated CA practice management workspace for tasks, clients, vaults, and billing.',
      robots: 'noindex, nofollow',
    };
  }

  if (pathname === '/login') {
    return {
      title: 'Sign In to EASYFIRMS – CA Practice Workspace',
      description: 'Sign in to your EASYFIRMS Chartered Accountancy workspace to manage GST, ITR, and MCA tasks.',
      robots: 'noindex, nofollow',
    };
  }

  if (pathname === '/register') {
    return {
      title: 'Start 7-Day Free Trial | EASYFIRMS CA Software',
      description: 'Create your EASYFIRMS firm workspace with 2 GB encrypted client vault storage and zero GST.',
      robots: 'noindex, nofollow',
    };
  }

  if (pathname === '/checkout') {
    return {
      title: 'FamGateway UPI Checkout | EASYFIRMS Billing',
      description: 'Complete your EASYFIRMS annual firm subscription or storage add-on via FamGateway UPI.',
      robots: 'noindex, nofollow',
    };
  }

  const publicMap: Record<string, Omit<RouteSeoSpec, 'robots'>> = {
    '/': {
      title: 'EASYFIRMS – Best Practice Management Software for Indian CAs & Tax Firms',
      description:
        'Top-rated Practice Management Software for Indian Chartered Accountants (CA), CS & tax firms. Automate GST QRMP, ITR & MCA tasks, encrypt client portal vaults, track staff timesheets & firm billing from ₹4,999/yr.',
      keywords:
        'CA practice management software, best practice management software for CA firms India, CA office management software, GST compliance software, tax practitioner PMS',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebSite',
            name: 'EASYFIRMS',
            url: origin,
          },
          {
            '@type': 'SoftwareApplication',
            name: 'EASYFIRMS PMS',
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'Web Browser',
            url: canonicalUrl,
            description:
              'Practice Management Software for Indian Chartered Accountants, Company Secretaries, and tax practitioners.',
            offers: {
              '@type': 'AggregateOffer',
              priceCurrency: 'INR',
              lowPrice: '4999',
              highPrice: '19999',
              offerCount: '3',
            },
          },
          {
            '@type': 'FAQPage',
            mainEntity: HOME_FAQS_SCHEMA,
          },
        ],
      },
    },
    '/ca-practice-management-software': {
      title: 'CA Practice Management Software in India | Manage Clients, Tasks & Staff | EASYFIRMS',
      description:
        'Built specifically for Indian Chartered Accountancy practices. Replace spreadsheets with automated GST/ITR/MCA task calendars, AES-256 client portal vaults, DSC alerts, article attendance & flat ₹4,999/yr billing.',
      keywords: 'CA practice management software, Chartered Accountant office software, CA client management system',
    },
    '/gst-compliance-software': {
      title: 'GST Compliance & QRMP Task Automation Software for CAs | EASYFIRMS',
      description:
        'Automate GSTR-1, GSTR-3B, QRMP IFF, PMT-06, CMP-08, GSTR-9 & 9C return tracking with zero duplicate periods, automated WhatsApp client reminders, and portal verification.',
      keywords: 'GST compliance software for CAs, QRMP return tracker, GSTR-1 GSTR-3B task management software',
    },
    '/tax-audit-task-management': {
      title: 'Income Tax, TDS & Section 44AB Tax Audit Task Management Software | EASYFIRMS',
      description:
        'Track Form 3CA/3CB/3CD Tax Audits, ITR-1 to ITR-7, 24Q/26Q/27Q TDS returns, Advance Tax instalments, ROC AOC-4/MGT-7 & DSC expiry alerts in one CA dashboard.',
      keywords: 'tax audit task management software, Income Tax compliance software for CA, 44AB audit checklist tool',
    },
    '/ca-firm-billing-software': {
      title: 'CA Firm Billing, Retainer Invoicing & Staff Timesheet Software | EASYFIRMS',
      description:
        'Convert completed GST/ITR tasks into fee invoices automatically, track client out-of-pocket expenses, manage Register In/Out receipts, and measure staff profitability.',
      keywords: 'CA firm billing software, Chartered Accountant invoice software, CA retainer fee management',
    },
    '/pms': {
      title: 'EASYFIRMS PMS – Complete CA Task, Client Vault & Compliance Software',
      description:
        'Automate GSTR-1, QRMP, ITR, TDS, and MCA tasks with AES-256 client portal vaults, staff timers, attendance, and billing.',
    },
    '/pricing': {
      title: 'CA Software Pricing Starting ₹4,999/Year (Zero GST) | EASYFIRMS',
      description:
        'Transparent flat annual firm plans starting at ₹4,999/year with zero GST and no per-user surcharges.',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: 'EASYFIRMS Practice Management Software',
        description: 'Flat annual subscription plans for Indian CA, CS, and tax firms with zero GST.',
        brand: { '@type': 'Brand', name: 'EASYFIRMS' },
        offers: [
          { '@type': 'Offer', name: 'Starter Practice', price: '4999', priceCurrency: 'INR', url: canonicalUrl },
          { '@type': 'Offer', name: 'Growth Firm', price: '10999', priceCurrency: 'INR', url: canonicalUrl },
          { '@type': 'Offer', name: 'Scale Practice', price: '19999', priceCurrency: 'INR', url: canonicalUrl },
        ],
      },
    },
    '/tools/gst-calculators': {
      title: 'Free GST, GSTR-3B Late Fee & Advance Tax Calculators for CAs | EASYFIRMS',
      description:
        'Calculate CGST/SGST/IGST splits, GSTR-3B daily late fees, and Section 211 advance tax instalments instantly with zero login.',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'EASYFIRMS GST & Tax Calculators',
        applicationCategory: 'FinanceApplication',
        operatingSystem: 'All',
        url: canonicalUrl,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
      },
    },
    '/tools': {
      title: 'Free Indian CA & Tax Calculators | EASYFIRMS Tools',
      description: 'Free GST amount split, late fee, and Section 211 advance tax utilities for CA firms.',
    },
    '/books': {
      title: 'EASYFIRMS Books – GST Cloud Accounting Synced with CA PMS',
      description: 'GST accounting, sales invoicing, and GSTR-2B reconciliation synced with EASYFIRMS PMS.',
    },
    '/websites': {
      title: 'ICAI-Compliant Firm Websites for CAs | EASYFIRMS',
      description: 'Launch an ICAI-compliant Chartered Accountancy website with tax tools and client login links.',
    },
    '/about': {
      title: 'About EASYFIRMS – Built for Indian CA & Tax Practices',
      description: 'Learn how EASYFIRMS helps Chartered Accountants and Company Secretaries replace compliance spreadsheets.',
    },
    '/faq': {
      title: 'EASYFIRMS FAQ – Pricing, QRMP Rules & Vault Security',
      description: 'Answers on Excel client import, multi-firm switching, AES-256 vault security, and flat annual billing.',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: HOME_FAQS_SCHEMA,
      },
    },
    '/support': {
      title: 'EASYFIRMS Help Center & Practice Onboarding Guides',
      description: 'Guides for setting up QRMP preferences, encrypted document vaults, and staff RBAC permissions.',
    },
    '/contact': {
      title: 'Contact EASYFIRMS (+91 98239 94723) – Migration & CA Onboarding Support',
      description: 'Get direct help migrating your Excel client master and configuring your EASYFIRMS practice workspace.',
    },
    '/privacy': {
      title: 'Privacy Policy & Taxpayer Confidentiality | EASYFIRMS',
      description: 'How EASYFIRMS enforces strict multi-tenant firm isolation and AES-256-GCM encryption.',
    },
    '/terms': {
      title: 'Terms & Conditions | EASYFIRMS Practice Management Software',
      description: 'Subscription, 7-day trial, and statutory practice terms for EASYFIRMS.',
    },
  };

  const match = publicMap[pathname] || publicMap['/'];
  const defaultBreadcrumb =
    pathname === '/'
      ? match.jsonLd
      : match.jsonLd || {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
            { '@type': 'ListItem', position: 2, name: match.title, item: canonicalUrl },
          ],
        };

  return {
    title: match.title,
    description: match.description,
    keywords: match.keywords,
    robots: 'index, follow, max-image-preview:large, max-snippet:-1',
    jsonLd: defaultBreadcrumb,
  };
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function SeoManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    const origin = window.location.origin;
    const cleanPath = pathname.replace(/\/+$/, '') || '/';
    const canonicalUrl = `${origin}${cleanPath}`;
    const seo = getRouteSeo(cleanPath, origin);

    document.title = seo.title;
    upsertMeta('name', 'description', seo.description);
    if (seo.keywords) {
      upsertMeta('name', 'keywords', seo.keywords);
    }
    upsertMeta('name', 'robots', seo.robots);
    upsertMeta('property', 'og:title', seo.title);
    upsertMeta('property', 'og:description', seo.description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('name', 'twitter:title', seo.title);
    upsertMeta('name', 'twitter:description', seo.description);
    upsertCanonical(canonicalUrl);

    const existingScript = document.getElementById('easyfirms-route-jsonld');
    if (seo.jsonLd) {
      const script = existingScript || document.createElement('script');
      script.id = 'easyfirms-route-jsonld';
      script.setAttribute('type', 'application/ld+json');
      script.textContent = JSON.stringify(seo.jsonLd);
      if (!existingScript) {
        document.head.appendChild(script);
      }
    } else if (existingScript) {
      existingScript.remove();
    }
  }, [pathname]);

  return null;
}
