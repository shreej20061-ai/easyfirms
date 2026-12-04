export interface SeoRouteMeta {
  title: string;
  description: string;
  keywords: string;
  robots: string;
  ogType?: string;
  jsonLd?: Record<string, unknown>;
}

export const SITEMAP_PUBLIC_ROUTES: Array<{ path: string; changefreq: string; priority: string }> = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/ca-practice-management-software', changefreq: 'weekly', priority: '0.95' },
  { path: '/gst-compliance-software', changefreq: 'weekly', priority: '0.95' },
  { path: '/tax-audit-task-management', changefreq: 'weekly', priority: '0.9' },
  { path: '/ca-firm-billing-software', changefreq: 'weekly', priority: '0.9' },
  { path: '/pms', changefreq: 'weekly', priority: '0.9' },
  { path: '/pricing', changefreq: 'weekly', priority: '0.9' },
  { path: '/tools/gst-calculators', changefreq: 'monthly', priority: '0.85' },
  { path: '/tools', changefreq: 'monthly', priority: '0.7' },
  { path: '/books', changefreq: 'monthly', priority: '0.6' },
  { path: '/websites', changefreq: 'monthly', priority: '0.6' },
  { path: '/about', changefreq: 'monthly', priority: '0.6' },
  { path: '/faq', changefreq: 'monthly', priority: '0.7' },
  { path: '/support', changefreq: 'monthly', priority: '0.6' },
  { path: '/contact', changefreq: 'monthly', priority: '0.7' },
  { path: '/privacy', changefreq: 'yearly', priority: '0.4' },
  { path: '/terms', changefreq: 'yearly', priority: '0.4' },
];

const DEFAULT_OG_IMAGE_PATH = '/assets/aistudio/EASYFIRMS_software_logo___3_Dec_2026__11.03_am_11fccc06.png';

const HOME_FAQ_ENTITIES = [
  {
    '@type': 'Question',
    name: 'How does EASYFIRMS automate GST compliance?',
    acceptedAnswer: {
      '@type': 'Answer',
      text: 'Each client profile stores GST applicability, registration type (Regular or Composition), and QRMP filing frequency (Monthly vs Quarterly) so EASYFIRMS automatically generates GSTR-1, GSTR-3B, IFF, PMT-06, and CMP-08 tasks with duplicate-period guards, due-date priority tracking, and portal filing verification.',
    },
  },
  {
    '@type': 'Question',
    name: 'Is data in the client vault secure?',
    acceptedAnswer: {
      '@type': 'Answer',
      text: 'Yes. All client GST, Income Tax, TRACES, MCA, and DSC passwords are encrypted at rest using server-side AES-256-GCM encryption, masked by default in the workspace, and audit-logged on every reveal, while uploaded client documents stay isolated per firm in encrypted cloud storage served through permission-checked endpoints.',
    },
  },
  {
    '@type': 'Question',
    name: 'How is EASYFIRMS priced compared to per-user CA software?',
    acceptedAnswer: {
      '@type': 'Answer',
      text: 'EASYFIRMS uses flat annual pricing per firm starting at ₹4,999/year with zero GST. You do not pay extra penalties every time an article or staff member joins your team within your plan tier.',
    },
  },
  {
    '@type': 'Question',
    name: 'Does EASYFIRMS support QRMP vs Monthly GST task generation?',
    acceptedAnswer: {
      '@type': 'Answer',
      text: 'Yes. You can tag each client as Regular Monthly, Regular QRMP Quarterly, or Composition so monthly GSTR-1/3B or quarterly IFF/PMT-06/CMP-08 compliance calendars populate cleanly without duplicates.',
    },
  },
  {
    '@type': 'Question',
    name: 'How can CA firms migrate client data from Excel spreadsheets?',
    acceptedAnswer: {
      '@type': 'Answer',
      text: 'Import your full Excel or Google Sheets client register including PAN, GSTIN, QRMP preference, and contact persons in minutes. Our onboarding team assists directly on +91 98239 94723.',
    },
  },
];

export function resolveSeoRouteMeta(rawPath: string, origin: string): SeoRouteMeta {
  const pathname = (rawPath || '/').split('?')[0].replace(/\/+$/, '') || '/';
  const canonicalUrl = `${origin}${pathname === '/' ? '/' : pathname}`;
  const ogImage = `${origin}${DEFAULT_OG_IMAGE_PATH}`;

  if ((pathname.startsWith('/pms') && pathname !== '/pms') || pathname.startsWith('/account')) {
    return {
      title: 'Protected Workspace | EASYFIRMS CA Practice Software',
      description: 'Authenticated CA practice management workspace for GST, ITR, MCA tasks, encrypted vaults, and firm billing.',
      keywords: 'EASYFIRMS PMS workspace, CA office login',
      robots: 'noindex, nofollow',
    };
  }

  if (pathname === '/login' || pathname === '/register' || pathname === '/checkout') {
    const authTitles: Record<string, { title: string; description: string }> = {
      '/login': {
        title: 'Sign In to EASYFIRMS – CA Practice Workspace',
        description: 'Sign in to your EASYFIRMS Chartered Accountancy workspace to manage GST, ITR, TDS, and MCA tasks.',
      },
      '/register': {
        title: 'Start 7-Day Free Trial | EASYFIRMS CA Software',
        description: 'Create your EASYFIRMS CA firm workspace with 2 GB encrypted cloud vault storage and zero GST.',
      },
      '/checkout': {
        title: 'FamGateway UPI Checkout | EASYFIRMS Subscription',
        description: 'Complete your EASYFIRMS flat annual CA firm subscription via FamGateway UPI.',
      },
    };
    return {
      ...authTitles[pathname],
      keywords: 'EASYFIRMS CA software login, start trial, CA practice management software',
      robots: 'noindex, nofollow',
    };
  }

  const orgNode = {
    '@type': 'Organization',
    name: 'EASYFIRMS Software Pvt. Ltd.',
    url: origin,
    logo: ogImage,
    email: 'support@easyfirms.in',
    telephone: '+91-98239-94723',
    areaServed: 'IN',
  };

  const baseAppNode = {
    '@type': 'SoftwareApplication',
    name: 'EASYFIRMS PMS',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web Browser',
    url: canonicalUrl,
    image: ogImage,
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'INR',
      lowPrice: '4999',
      highPrice: '19999',
      offerCount: '3',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      ratingCount: '1540',
    },
  };

  const routeCatalog: Record<string, Omit<SeoRouteMeta, 'robots'>> = {
    '/': {
      title: 'EASYFIRMS – Best Practice Management Software for Indian CAs & Tax Firms',
      description:
        'Top-rated Practice Management Software for Indian Chartered Accountants (CA), CS & tax firms. Automate GST QRMP, ITR & MCA tasks, encrypt client portal vaults, track staff timesheets & firm billing from ₹4,999/yr.',
      keywords:
        'CA practice management software, best practice management software for CA firms India, CA office management software, GST compliance software, tax practitioner PMS, QRMP task automation, CA firm task tracker, EASYFIRMS',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          orgNode,
          { '@type': 'WebSite', name: 'EASYFIRMS', url: origin },
          baseAppNode,
          { '@type': 'FAQPage', mainEntity: HOME_FAQ_ENTITIES },
        ],
      },
    },
    '/ca-practice-management-software': {
      title: 'CA Practice Management Software in India | Manage Clients, Tasks & Staff | EASYFIRMS',
      description:
        'Built specifically for Indian Chartered Accountancy practices. Replace spreadsheets with automated GST/ITR/MCA task calendars, AES-256 client portal vaults, DSC alerts, article attendance & flat ₹4,999/yr billing.',
      keywords:
        'CA practice management software, Chartered Accountant office software, CA client management system, CA workflow automation India, multi-firm CA software',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          orgNode,
          baseAppNode,
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
              { '@type': 'ListItem', position: 2, name: 'CA Practice Management Software', item: canonicalUrl },
            ],
          },
        ],
      },
    },
    '/gst-compliance-software': {
      title: 'GST Compliance & QRMP Task Automation Software for CAs | EASYFIRMS',
      description:
        'Automate GSTR-1, GSTR-3B, QRMP IFF, PMT-06, CMP-08, GSTR-9 & 9C return tracking with zero duplicate periods, automated WhatsApp client reminders, and portal verification.',
      keywords:
        'GST compliance software for CAs, QRMP return tracker, GSTR-1 GSTR-3B task management software, GST automation software India, GSTR-9 checklist software',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          orgNode,
          baseAppNode,
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
              { '@type': 'ListItem', position: 2, name: 'GST Compliance Software', item: canonicalUrl },
            ],
          },
        ],
      },
    },
    '/tax-audit-task-management': {
      title: 'Income Tax, TDS & Section 44AB Tax Audit Task Management Software | EASYFIRMS',
      description:
        'Track Form 3CA/3CB/3CD Tax Audits, ITR-1 to ITR-7, 24Q/26Q/27Q TDS returns, Advance Tax instalments, ROC AOC-4/MGT-7 & DSC expiry alerts in one CA dashboard.',
      keywords:
        'tax audit task management software, Income Tax compliance software for CA, 44AB audit checklist tool, TDS 26Q tracker software, DSC expiry reminder CA firm',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          orgNode,
          baseAppNode,
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
              { '@type': 'ListItem', position: 2, name: 'Tax & Audit Task Management', item: canonicalUrl },
            ],
          },
        ],
      },
    },
    '/ca-firm-billing-software': {
      title: 'CA Firm Billing, Retainer Invoicing & Staff Timesheet Software | EASYFIRMS',
      description:
        'Convert completed GST/ITR tasks into fee invoices automatically, track client out-of-pocket expenses, manage Register In/Out receipts, and measure staff profitability.',
      keywords:
        'CA firm billing software, Chartered Accountant invoice software, CA retainer fee management, staff timesheet software for CA firms',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          orgNode,
          baseAppNode,
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
              { '@type': 'ListItem', position: 2, name: 'CA Firm Billing Software', item: canonicalUrl },
            ],
          },
        ],
      },
    },
    '/pms': {
      title: 'EASYFIRMS PMS – Complete CA Task, Client Vault & Compliance Software',
      description:
        'Automate GSTR-1, QRMP, ITR, TDS, and MCA deadlines with AES-256 encrypted client portal vaults, staff attendance, live timers, and firm fee billing.',
      keywords: 'EASYFIRMS PMS, CA practice workspace, client portal vault, CA staff attendance software',
      jsonLd: { '@context': 'https://schema.org', '@graph': [orgNode, baseAppNode] },
    },
    '/pricing': {
      title: 'CA Software Pricing Starting ₹4,999/Year (Zero GST) | EASYFIRMS',
      description:
        'Transparent flat annual pricing per CA firm starting at ₹4,999/year with zero GST and no per-user surcharges. Start your 7-day free trial today.',
      keywords: 'CA practice management software pricing, affordable CA office software India, ₹4999 CA software',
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
      keywords: 'free GST calculator, GSTR-3B late fee calculator, Section 211 advance tax calculator, CA online tools',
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
      description: 'Free GST amount split, GSTR-3B late fee, and Section 211 advance tax utilities built for CA firms.',
      keywords: 'CA tax tools India, free GST calculator for Chartered Accountants',
    },
    '/books': {
      title: 'EASYFIRMS Books – GST Cloud Accounting Synced with CA PMS',
      description: 'GST accounting, sales invoicing, and GSTR-2B reconciliation tightly integrated with EASYFIRMS PMS.',
      keywords: 'EASYFIRMS Books, CA accounting software, GSTR-2B reconciliation',
    },
    '/websites': {
      title: 'ICAI-Compliant CA Firm Websites & Client Portals | EASYFIRMS',
      description: 'Launch a clean, ICAI-compliant Chartered Accountancy website with built-in tax calculators and client login.',
      keywords: 'ICAI compliant CA website, Chartered Accountant firm website builder India',
    },
    '/about': {
      title: 'About EASYFIRMS – Practice Software Built for Indian CAs',
      description: 'How EASYFIRMS helps Chartered Accountants, Company Secretaries, and tax practitioners eliminate spreadsheet chaos.',
      keywords: 'About EASYFIRMS, Indian CA software company',
    },
    '/faq': {
      title: 'EASYFIRMS FAQ – GST QRMP Rules, Pricing & AES-256 Vault Security',
      description: 'Frequently asked questions on Excel client migration, multi-firm switching, AES-256 portal encryption, and flat annual pricing.',
      keywords: 'EASYFIRMS FAQ, CA software questions, GST QRMP automation help',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: HOME_FAQ_ENTITIES,
      },
    },
    '/support': {
      title: 'EASYFIRMS Help Center & Practice Onboarding Guides',
      description: 'Step-by-step documentation for QRMP automation, encrypted cloud vaults, Chrome Portal Sync, and team permissions.',
      keywords: 'EASYFIRMS support, CA PMS onboarding guide',
    },
    '/contact': {
      title: 'Contact EASYFIRMS (+91 98239 94723) – Demo & CA Migration Support',
      description: 'Call or WhatsApp +91 98239 94723 to book a 15-minute EASYFIRMS demo or migrate your CA practice Excel client master.',
      keywords: 'contact EASYFIRMS, book CA software demo, +91 98239 94723',
    },
    '/privacy': {
      title: 'Privacy Policy & Taxpayer Confidentiality | EASYFIRMS',
      description: 'How EASYFIRMS protects taxpayer data with strict multi-tenant firm isolation and AES-256-GCM encryption.',
      keywords: 'EASYFIRMS privacy policy, CA client data security',
    },
    '/terms': {
      title: 'Terms & Conditions | EASYFIRMS Practice Management Software',
      description: 'Subscription, 7-day free trial, cloud persistence, and platform service terms for EASYFIRMS.',
      keywords: 'EASYFIRMS terms of service',
    },
  };

  const match = routeCatalog[pathname] || routeCatalog['/'];
  const defaultJsonLd = match.jsonLd || {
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
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    ogType: match.ogType || 'website',
    jsonLd: defaultJsonLd,
  };
}

function escapeHtmlAttr(val: string): string {
  return String(val || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeJsonLd(obj: Record<string, unknown>): string {
  return JSON.stringify(obj).replace(/</g, '\\u003c');
}

export function injectSeoIntoHtml(html: string, rawPath: string, origin: string): string {
  const pathname = (rawPath || '/').split('?')[0].replace(/\/+$/, '') || '/';
  const canonicalUrl = `${origin}${pathname === '/' ? '/' : pathname}`;
  const ogImage = `${origin}${DEFAULT_OG_IMAGE_PATH}`;
  const seo = resolveSeoRouteMeta(pathname, origin);

  const seoHeadBlock = [
    `<title>${escapeHtmlAttr(seo.title)}</title>`,
    `<meta name="description" content="${escapeHtmlAttr(seo.description)}" />`,
    `<meta name="keywords" content="${escapeHtmlAttr(seo.keywords)}" />`,
    `<meta name="author" content="EASYFIRMS Software Pvt. Ltd." />`,
    `<meta name="robots" content="${escapeHtmlAttr(seo.robots)}" />`,
    `<meta name="theme-color" content="#1E3A8A" />`,
    `<link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />`,
    `<meta property="og:type" content="${escapeHtmlAttr(seo.ogType || 'website')}" />`,
    `<meta property="og:site_name" content="EASYFIRMS" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:url" content="${escapeHtmlAttr(canonicalUrl)}" />`,
    `<meta property="og:title" content="${escapeHtmlAttr(seo.title)}" />`,
    `<meta property="og:description" content="${escapeHtmlAttr(seo.description)}" />`,
    `<meta property="og:image" content="${escapeHtmlAttr(ogImage)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtmlAttr(seo.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtmlAttr(seo.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtmlAttr(ogImage)}" />`,
    seo.jsonLd
      ? `<script id="easyfirms-route-jsonld" type="application/ld+json">${escapeJsonLd(seo.jsonLd)}</script>`
      : '',
  ]
    .filter(Boolean)
    .join('\n    ');

  // Strip base index.html SEO tags cleanly so SSR + CSR share one authoritative tag set
  let out = html
    .replace(/<title>[\s\S]*?<\/title>/i, '')
    .replace(/<meta\s+name="(?:description|keywords|author|robots|theme-color|twitter:[^"]+)"[^>]*\/?>/gi, '')
    .replace(/<meta\s+property="og:[^"]+"[^>]*\/?>/gi, '')
    .replace(/<link\s+rel="canonical"[^>]*\/?>/gi, '')
    .replace(/<script[^>]*type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/gi, '');

  return out.replace(/<head[^>]*>/i, (headOpen) => `${headOpen}\n    ${seoHeadBlock}`);
}
