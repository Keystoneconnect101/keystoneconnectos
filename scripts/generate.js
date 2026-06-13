#!/usr/bin/env node
'use strict';

const fs   = require('fs');
const path = require('path');

const { CITIES }       = require('./data/cities.js');
const { PROJECTS }     = require('./data/projects.js');
const { GUIDES }       = require('./data/guides.js');
const { PERMIT_CITIES }= require('./data/permits.js');
const { FAQS }         = require('./data/faqs.js');

const PROJECT_ROOT = path.join(__dirname, '..');
// All generated output goes into a clean dist/ directory that Netlify publishes.
// This keeps .git, scripts/, and source files out of the deployed bundle.
const ROOT   = path.join(PROJECT_ROOT, 'dist');
const SITE   = 'https://www.keystoneconnect.us';
const BRAND  = 'Keystone Connect';
const TAGLINE= 'Find Verified Contractors in Southern California';
const YEAR   = new Date().getFullYear();
const ISO_DATE = new Date().toISOString().split('T')[0];

// ── helpers ─────────────────────────────────────────────────────────────────

const $ = n => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const m = (base, mult) => Math.round(base * mult / 1000) * 1000;

function ensure(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function write(filePath, html) {
  fs.writeFileSync(filePath, html, 'utf8');
}

// ── shared layout fragments ──────────────────────────────────────────────────

function head({ title, desc, canonical, type = 'website', image = '/og-default.png' }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${title}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${canonical}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:type" content="${type}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${SITE}${image}">
<meta property="og:site_name" content="${BRAND}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${desc}">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<script src="https://cdn.tailwindcss.com"></script>
<script>
  tailwind.config = {
    theme: {
      extend: {
        colors: {
          brand: { DEFAULT: '#1e3a5f', light: '#2d5282', dark: '#0f2540' },
          accent: { DEFAULT: '#f59e0b', dark: '#d97706' }
        }
      }
    }
  }
</script>
<style>
  body { font-family: system-ui, -apple-system, sans-serif; }
  .prose h2 { font-size:1.5rem; font-weight:700; margin:2rem 0 .75rem; color:#1e3a5f; }
  .prose h3 { font-size:1.15rem; font-weight:600; margin:1.5rem 0 .5rem; color:#1e3a5f; }
  .prose p  { line-height:1.75; margin-bottom:1rem; color:#374151; }
  .prose ul { list-style:disc; padding-left:1.5rem; margin-bottom:1rem; }
  .prose ul li { margin-bottom:.4rem; color:#374151; }
  .prose table { width:100%; border-collapse:collapse; margin:1.5rem 0; }
  .prose table th { background:#1e3a5f; color:#fff; padding:.6rem 1rem; text-align:left; font-size:.9rem; }
  .prose table td { border:1px solid #e5e7eb; padding:.6rem 1rem; font-size:.9rem; color:#374151; }
  .prose table tr:nth-child(even) td { background:#f9fafb; }
  details summary { cursor:pointer; font-weight:600; color:#1e3a5f; padding:.75rem 0; border-bottom:1px solid #e5e7eb; list-style:none; }
  details summary::-webkit-details-marker { display:none; }
  details summary::before { content:'+ '; color:#f59e0b; }
  details[open] summary::before { content:'− '; }
  details[open] { padding-bottom:.75rem; }
  details p { margin:.75rem 0 0; color:#374151; line-height:1.7; }
</style>`;
}

function nav() {
  return `<header class="bg-brand shadow-md sticky top-0 z-50">
  <div class="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
    <a href="/" class="text-white font-bold text-xl tracking-tight">${BRAND}</a>
    <nav class="hidden md:flex gap-6 text-sm text-blue-100">
      <a href="/cities/" class="hover:text-white">Find Contractors</a>
      <a href="/pricing/" class="hover:text-white">Project Costs</a>
      <a href="/guides/" class="hover:text-white">Guides</a>
      <a href="/permits/" class="hover:text-white">Permits</a>
      <a href="/faq/" class="hover:text-white">FAQ</a>
    </nav>
    <a href="/#verify" class="bg-accent hover:bg-accent-dark text-white text-sm font-semibold px-4 py-2 rounded-lg">Verify a Contractor</a>
  </div>
</header>`;
}

function footer(breadcrumbs = []) {
  const bc = breadcrumbs.length
    ? `<nav aria-label="breadcrumb" class="text-sm text-blue-100 mb-2">
      ${breadcrumbs.map((b, i) => i < breadcrumbs.length - 1
        ? `<a href="${b.url}" class="hover:text-white">${b.label}</a> <span class="mx-1">›</span>`
        : `<span class="text-white">${b.label}</span>`).join('')}
    </nav>`
    : '';
  return `<footer class="bg-brand-dark text-blue-100 mt-16 py-12">
  <div class="max-w-6xl mx-auto px-4">
    ${bc}
    <div class="grid md:grid-cols-4 gap-8 text-sm">
      <div>
        <p class="text-white font-bold text-lg mb-2">${BRAND}</p>
        <p>Connecting Southern California homeowners with verified, licensed contractors since 2022.</p>
      </div>
      <div>
        <p class="text-white font-semibold mb-2">Project Costs</p>
        <ul class="space-y-1">
          <li><a href="/pricing/adu-cost-los-angeles.html" class="hover:text-white">ADU Cost LA</a></li>
          <li><a href="/pricing/kitchen-remodel-cost-los-angeles.html" class="hover:text-white">Kitchen Remodel Cost LA</a></li>
          <li><a href="/pricing/pool-construction-cost-los-angeles.html" class="hover:text-white">Pool Cost LA</a></li>
          <li><a href="/pricing/" class="hover:text-white">All Project Guides →</a></li>
        </ul>
      </div>
      <div>
        <p class="text-white font-semibold mb-2">Popular Cities</p>
        <ul class="space-y-1">
          <li><a href="/cities/los-angeles.html" class="hover:text-white">Los Angeles</a></li>
          <li><a href="/cities/pasadena.html" class="hover:text-white">Pasadena</a></li>
          <li><a href="/cities/irvine.html" class="hover:text-white">Irvine</a></li>
          <li><a href="/cities/" class="hover:text-white">All Cities →</a></li>
        </ul>
      </div>
      <div>
        <p class="text-white font-semibold mb-2">Resources</p>
        <ul class="space-y-1">
          <li><a href="/guides/contractor-red-flags.html" class="hover:text-white">Contractor Red Flags</a></li>
          <li><a href="/guides/questions-to-ask-contractor.html" class="hover:text-white">Questions to Ask</a></li>
          <li><a href="/guides/" class="hover:text-white">All Guides →</a></li>
          <li><a href="/faq/" class="hover:text-white">FAQ Hub →</a></li>
        </ul>
      </div>
    </div>
    <p class="text-xs text-blue-300 mt-8">© ${YEAR} ${BRAND}. All project cost figures are estimates for informational purposes only and may vary based on site conditions, materials, and contractor pricing. Always obtain multiple bids from licensed CSLB contractors.</p>
  </div>
</footer>`;
}

function ctaBanner(headline, sub, btnText, btnHref) {
  return `<div class="bg-accent rounded-2xl p-8 my-12 text-center">
  <h2 class="text-2xl font-bold text-white mb-2">${headline}</h2>
  <p class="text-amber-100 mb-4">${sub}</p>
  <a href="${btnHref}" class="inline-block bg-white text-brand font-bold px-6 py-3 rounded-lg hover:bg-amber-50 transition">${btnText}</a>
</div>`;
}

function faqBlock(faqs, cityName = '') {
  const resolved = faqs.map(f => ({
    q: f.q.replace(/\{city\}/g, cityName),
    a: f.a.replace(/\{city\}/g, cityName)
           .replace(/\$\{[^}]+\}/g, '…'),
  }));
  return `<section class="mt-12">
  <h2 class="text-2xl font-bold text-brand mb-4">Frequently Asked Questions</h2>
  ${resolved.map(f => `<details class="border-t border-gray-200">
    <summary>${f.q}</summary>
    <p>${f.a}</p>
  </details>`).join('\n  ')}
</section>`;
}

// ── JSON-LD schema builders ───────────────────────────────────────────────────

function schemaOrg() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: BRAND,
    url: SITE,
    logo: `${SITE}/logo.png`,
    contactPoint: { '@type': 'ContactPoint', contactType: 'customer service', email: 'contact@keystoneconnect.us' },
    areaServed: ['Los Angeles County, CA', 'Orange County, CA', 'Ventura County, CA', 'Inland Empire, CA'],
    sameAs: [],
  };
}

function schemaBreadcrumb(crumbs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.label,
      item: `${SITE}${c.url}`,
    })),
  };
}

function schemaArticle(title, desc, url) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description: desc,
    url: `${SITE}${url}`,
    datePublished: ISO_DATE,
    dateModified: ISO_DATE,
    publisher: { '@type': 'Organization', name: BRAND, logo: { '@type': 'ImageObject', url: `${SITE}/logo.png` } },
    author: { '@type': 'Organization', name: BRAND },
  };
}

function schemaFAQ(faqs, cityName = '') {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({
      '@type': 'Question',
      name: f.q.replace(/\{city\}/g, cityName),
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.a.replace(/\{city\}/g, cityName).replace(/\$\{[^}]+\}/g, '…'),
      },
    })),
  };
}

function schemaLocalBusiness(city) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: `${BRAND} — ${city.name} Contractors`,
    description: `Find verified, CSLB-licensed contractors in ${city.name}, ${city.county} County, CA.`,
    url: `${SITE}/cities/${city.slug}.html`,
    areaServed: { '@type': 'City', name: city.name, containedInPlace: { '@type': 'State', name: 'California' } },
    telephone: '+1-800-555-0100',
    address: { '@type': 'PostalAddress', addressLocality: city.name, addressRegion: 'CA', postalCode: city.zip, addressCountry: 'US' },
  };
}

function inlineSchema(...objects) {
  return objects.map(o => `<script type="application/ld+json">${JSON.stringify(o, null, 0)}<\/script>`).join('\n');
}

// ── page generators ───────────────────────────────────────────────────────────

// 1. CITY PAGES

function cityPage(city) {
  const url  = `/cities/${city.slug}.html`;
  const title = `Contractors in ${city.name}, CA | Verified & Licensed | ${BRAND}`;
  const desc  = `Find CSLB-licensed contractors in ${city.name}, ${city.county} County. Compare bids for ADU, kitchen remodel, pool, roofing, and more. Free contractor matching.`;
  const projectRows = PROJECTS.slice(0, 8).map(p => {
    const lo = $(m(Math.min(...p.tiers.map(t => t.low)), city.costMult));
    const hi = $(m(Math.max(...p.tiers.map(t => t.high)), city.costMult));
    return `<tr><td><a href="/pricing/${p.slug}-cost-${city.slug}.html" class="text-brand-light hover:underline">${p.name}</a></td><td>${lo} – ${hi}</td></tr>`;
  }).join('\n');

  const cityFaqs = [
    { q: `How do I find a licensed contractor in ${city.name}?`, a: `Verify any contractor's CSLB license at cslb.ca.gov before signing a contract. ${BRAND} pre-screens all contractors for active CSLB licenses, general liability insurance, and workers' compensation coverage.` },
    { q: `What is the average cost to remodel a home in ${city.name}?`, a: `Home renovation costs in ${city.name} vary widely by project type. Kitchen remodels average ${$(m(40000, city.costMult))}–${$(m(120000, city.costMult))}, bathroom remodels ${$(m(18000, city.costMult))}–${$(m(55000, city.costMult))}, and room additions ${$(m(60000, city.costMult))}–${$(m(180000, city.costMult))}.` },
    { q: `Do I need a permit for home improvements in ${city.name}?`, a: `Yes. Any work involving structural, electrical, plumbing, or mechanical changes requires a building permit from the ${city.name} Building Department. Your contractor must pull permits; never accept a contractor who suggests skipping this step.` },
    { q: `What is the maximum down payment a contractor can require in ${city.name}?`, a: `Under California law, the maximum deposit a contractor can require before starting work is 10% of the total contract price or $1,000 — whichever is less. This applies across all of California, including ${city.name}.` },
  ];

  const relatedPricing = PROJECTS.slice(0, 6).map(p =>
    `<a href="/pricing/${p.slug}-cost-${city.slug}.html" class="block bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
      <p class="font-semibold text-brand">${p.name} Cost in ${city.name}</p>
      <p class="text-sm text-gray-500 mt-1">${$(m(p.tiers[0].low, city.costMult))} – ${$(m(p.tiers[p.tiers.length - 1].high, city.costMult))}</p>
    </a>`).join('\n');

  return `${head({ title, desc, canonical: `${SITE}${url}` })}
${inlineSchema(
  schemaOrg(),
  schemaLocalBusiness(city),
  schemaBreadcrumb([{ label: 'Home', url: '/' }, { label: 'Cities', url: '/cities/' }, { label: city.name, url }]),
  schemaFAQ(cityFaqs),
)}
</head>
<body class="bg-gray-50 text-gray-900">
${nav()}
<main class="max-w-4xl mx-auto px-4 py-10">
  <nav class="text-sm text-gray-500 mb-6">
    <a href="/" class="hover:text-brand">Home</a> › <a href="/cities/" class="hover:text-brand">Cities</a> › <span class="text-gray-700">${city.name}</span>
  </nav>

  <h1 class="text-3xl md:text-4xl font-extrabold text-brand mb-3">Contractors in ${city.name}, CA</h1>
  <p class="text-lg text-gray-600 mb-8">Find CSLB-licensed, insured contractors in ${city.name} for any home improvement project. ${BRAND} verifies licenses, insurance, and reviews so you don't have to.</p>

  <div class="bg-white border border-gray-200 rounded-2xl p-6 mb-8 prose">
    <h2>Home Improvement Contractors in ${city.name}</h2>
    <p>${city.name} is located in ${city.county} County, California, with a population of approximately ${city.pop.toLocaleString()}. Construction costs in ${city.name} are ${city.costMult >= 1.2 ? 'above' : city.costMult >= 0.95 ? 'in line with' : 'below'} the Los Angeles County average, reflecting local labor rates, permit costs, and material delivery logistics.</p>
    <p>Whether you're planning an ADU, kitchen remodel, pool installation, or roof replacement in ${city.name}, hiring a verified CSLB-licensed contractor is essential. Under California law, any contractor performing work over $500 must hold an active CSLB license — and ${BRAND} verifies this before any contractor joins our network.</p>

    <h2>Average Project Costs in ${city.name} (2025)</h2>
    <table>
      <thead><tr><th>Project Type</th><th>Typical Cost Range</th></tr></thead>
      <tbody>${projectRows}</tbody>
    </table>
    <p class="text-sm text-gray-500">Cost estimates are for ${city.name} and reflect local labor and material rates. Actual costs vary based on project scope, site conditions, and contractor pricing. Always obtain 3+ bids from licensed contractors.</p>

    <h2>How to Find a Verified Contractor in ${city.name}</h2>
    <ul>
      <li><strong>Verify the CSLB license</strong> — Check cslb.ca.gov before signing anything. Confirm the license is active and the classification covers your project.</li>
      <li><strong>Confirm insurance</strong> — Request certificates of general liability ($1M minimum) and workers' compensation insurance.</li>
      <li><strong>Review CSLB complaint history</strong> — Any citations, judgments, or disciplinary actions appear on the public record.</li>
      <li><strong>Get 3 written bids</strong> — Based on the same scope of work, so bids are comparable.</li>
      <li><strong>Check references</strong> — Call 2–3 recent clients with similar projects in ${city.name} or nearby.</li>
    </ul>

    <h2>Popular Projects in ${city.name}</h2>
    <p>The most common home improvement projects requested in ${city.name} include ADU construction (driven by California's housing shortage and strong rental demand), kitchen and bathroom remodels, pool construction, roofing, and room additions. ${city.costMult >= 1.3 ? `${city.name}'s premium real estate values mean projects here typically have strong ROI at resale.` : `${city.name}'s competitive construction market means homeowners can often find quality work at reasonable prices.`}</p>
  </div>

  <div class="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
    ${relatedPricing}
  </div>

  ${ctaBanner(
    `Get Matched with a Verified Contractor in ${city.name}`,
    'Free contractor matching. All contractors verified for CSLB license, insurance, and reviews.',
    'Find a Contractor →',
    '/#verify'
  )}

  ${faqBlock(cityFaqs)}
</main>
${footer([{ label: 'Home', url: '/' }, { label: 'Cities', url: '/cities/' }, { label: city.name, url }])}
</body>
</html>`;
}

// 2. PRICING PAGES

function pricingPage(project, city) {
  const url   = `/pricing/${project.slug}-cost-${city.slug}.html`;
  const lo    = m(Math.min(...project.tiers.map(t => t.low)),  city.costMult);
  const hi    = m(Math.max(...project.tiers.map(t => t.high)), city.costMult);
  const avg   = m((lo + hi) / 2, 1);
  const title = project.titlePattern.replace('{city}', city.name);
  const h1    = project.h1Pattern.replace('{city}', city.name);
  const intro = project.intro.replace(/\{city\}/g, city.name);
  const desc  = `The average ${project.shortName.toLowerCase()} in ${city.name} costs ${$(lo)} to ${$(hi)} in 2025. Full breakdown by tier, cost factors, and how to hire a licensed contractor.`;

  const tierRows = project.tiers.map(t => {
    const tLo = $(m(t.low, city.costMult));
    const tHi = $(m(t.high, city.costMult));
    const tAvg= $(m((t.low + t.high) / 2, city.costMult));
    return `<tr><td><strong>${t.label}</strong></td><td>${tLo}</td><td>${tAvg}</td><td>${tHi}</td><td class="text-gray-500 text-sm">${t.note}</td></tr>`;
  }).join('\n');

  const permitNote = (project.permitNote || '').replace(/\{city\}/g, city.name);

  const faqs = project.faqs.map(f => ({
    q: f.q.replace(/\{city\}/g, city.name),
    a: f.a.replace(/\{city\}/g, city.name)
           .replace(/\$\{low\}/g,    $(lo))
           .replace(/\$\{high\}/g,   $(hi))
           .replace(/\$\{avg\}/g,    $(avg))
           .replace(/\$\{garageLow\}/g,  $(m(80000,  city.costMult)))
           .replace(/\$\{garageHigh\}/g, $(m(200000, city.costMult)))
           .replace(/\$\{detachLow\}/g,  $(m(175000, city.costMult)))
           .replace(/\$\{detachHigh\}/g, $(m(400000, city.costMult)))
           .replace(/\$\{basicLow\}/g,   $(m(40000,  city.costMult)))
           .replace(/\$\{resortHigh\}/g, $(m(350000, city.costMult)))
           .replace(/\$\{plasterLow\}/g, $(m(5000,   city.costMult)))
           .replace(/\$\{plasterHigh\}/g,$(m(14000,  city.costMult)))
           .replace(/\$\{pebbleLow\}/g,  $(m(10000,  city.costMult)))
           .replace(/\$\{pebbleHigh\}/g, $(m(24000,  city.costMult)))
           .replace(/\$\{tileLow\}/g,    $(m(18000,  city.costMult)))
           .replace(/\$\{tileHigh\}/g,   $(m(55000,  city.costMult)))
           .replace(/\$\{perLow\}/g,     $(m(250,    city.costMult)))
           .replace(/\$\{perHigh\}/g,    $(m(600,    city.costMult)))
           .replace(/\$\{officeLow\}/g,  $(m(15000,  city.costMult)))
           .replace(/\$\{officeHigh\}/g, $(m(40000,  city.costMult)))
           .replace(/\$\{aduLow\}/g,     $(m(60000,  city.costMult)))
           .replace(/\$\{aduHigh\}/g,    $(m(180000, city.costMult)))
           .replace(/\$\{concLow\}/g,    $(m(3000,   city.costMult)))
           .replace(/\$\{concHigh\}/g,   $(m(12000,  city.costMult)))
           .replace(/\$\{pavLow\}/g,     $(m(6000,   city.costMult)))
           .replace(/\$\{pavHigh\}/g,    $(m(22000,  city.costMult)))
           .replace(/\$\{deckLow\}/g,    $(m(8000,   city.costMult)))
           .replace(/\$\{deckHigh\}/g,   $(m(40000,  city.costMult)))
           .replace(/\$\{hpLow\}/g,      $(m(8000,   city.costMult)))
           .replace(/\$\{hpHigh\}/g,     $(m(28000,  city.costMult)))
           .replace(/\$\{stdLow\}/g,     $(m(400,    city.costMult)))
           .replace(/\$\{stdHigh\}/g,    $(m(1200,   city.costMult)))
           .replace(/\$\{premLow\}/g,    $(m(800,    city.costMult)))
           .replace(/\$\{premHigh\}/g,   $(m(2500,   city.costMult)))
           .replace(/\$\{crackLow\}/g,   $(m(2000,   city.costMult)))
           .replace(/\$\{crackHigh\}/g,  $(m(10000,  city.costMult)))
           .replace(/\$\{pierLow\}/g,    $(m(10000,  city.costMult)))
           .replace(/\$\{pierHigh\}/g,   $(m(60000,  city.costMult)))
           .replace(/\$\{afterCreditLow\}/g,  $(m(15000,  city.costMult)))
           .replace(/\$\{afterCreditHigh\}/g, $(m(38000,  city.costMult))),
  }));

  const relatedCities = CITIES
    .filter(c => c.county === city.county && c.slug !== city.slug)
    .slice(0, 5);

  return `${head({ title, desc, canonical: `${SITE}${url}`, type: 'article' })}
${inlineSchema(
  schemaOrg(),
  schemaArticle(title, desc, url),
  schemaBreadcrumb([{ label: 'Home', url: '/' }, { label: 'Project Costs', url: '/pricing/' }, { label: title, url }]),
  schemaFAQ(faqs),
)}
</head>
<body class="bg-gray-50 text-gray-900">
${nav()}
<main class="max-w-4xl mx-auto px-4 py-10">
  <nav class="text-sm text-gray-500 mb-6">
    <a href="/" class="hover:text-brand">Home</a> › <a href="/pricing/" class="hover:text-brand">Project Costs</a> › <span class="text-gray-700">${title}</span>
  </nav>

  <h1 class="text-3xl md:text-4xl font-extrabold text-brand mb-3">${h1}</h1>
  <p class="text-lg text-gray-600 mb-2">Average cost: <strong class="text-brand">${$(lo)} – ${$(hi)}</strong> &nbsp;|&nbsp; Updated ${YEAR}</p>
  <p class="text-sm text-gray-500 mb-8">Figures reflect current ${city.name} labor and material rates. Always get 3+ bids from licensed CSLB contractors.</p>

  <div class="prose bg-white border border-gray-200 rounded-2xl p-6 mb-8">
    <p>${intro}</p>

    <h2>${project.name} Cost Breakdown in ${city.name}</h2>
    <table>
      <thead><tr><th>Type</th><th>Low</th><th>Average</th><th>High</th><th>Notes</th></tr></thead>
      <tbody>${tierRows}</tbody>
    </table>

    <h2>What Affects ${project.name} Cost in ${city.name}?</h2>
    <ul>
      <li><strong>Project size and complexity</strong> — Larger footprints and non-standard designs increase labor hours and material quantities.</li>
      <li><strong>Material selections</strong> — Finishes range from builder-grade to luxury. Upgrading countertops, cabinets, or fixtures can double the material budget.</li>
      <li><strong>Site conditions</strong> — ${city.name} hillside properties, older homes with hidden issues, and properties near the coast may add significant cost for access, soil, or code compliance.</li>
      <li><strong>Permit fees</strong> — ${permitNote || `Permit fees in ${city.name} vary by project valuation. Budget $500–$5,000 for permit costs on most projects.`}</li>
      <li><strong>Contractor demand</strong> — In high-demand periods (spring/summer), contractors may charge a premium. Off-season projects (Oct–Jan) often yield more competitive bids.</li>
      <li><strong>Subcontractor availability</strong> — Specialty trades (electrical, plumbing, HVAC) have fluctuating availability in ${city.county} County. Longer lead times increase overall project duration.</li>
    </ul>

    <h2>How to Save Money on ${project.name} in ${city.name}</h2>
    <ul>
      <li>Get a minimum of 3 bids from CSLB-licensed contractors. The spread often reveals 10–20% savings.</li>
      <li>Lock in material prices before they increase — ask contractors about current lead times.</li>
      <li>Separate cosmetic upgrades from structural necessities — defer optional upgrades to Phase 2.</li>
      <li>Avoid starting construction in peak season (April–August) when contractor rates and material costs are highest.</li>
      <li>Bundle related work — combining a kitchen remodel with adjacent bathroom work reduces mobilization costs per project.</li>
    </ul>
  </div>

  ${ctaBanner(
    `Get Free ${project.shortName} Bids in ${city.name}`,
    `${BRAND} matches you with 3 verified, licensed contractors. No obligation.`,
    'Get Free Bids →',
    '/#verify'
  )}

  ${faqs.length ? `<section class="mt-12">
    <h2 class="text-2xl font-bold text-brand mb-4">Frequently Asked Questions</h2>
    ${faqs.map(f => `<details class="border-t border-gray-200">
      <summary>${f.q}</summary>
      <p>${f.a}</p>
    </details>`).join('\n    ')}
  </section>` : ''}

  ${relatedCities.length ? `<section class="mt-12">
    <h2 class="text-2xl font-bold text-brand mb-4">${project.name} Costs in Nearby Cities</h2>
    <div class="grid grid-cols-2 md:grid-cols-3 gap-3">
      ${relatedCities.map(rc => `<a href="/pricing/${project.slug}-cost-${rc.slug}.html" class="bg-white border border-gray-200 rounded-lg p-3 hover:shadow transition text-sm font-medium text-brand-light hover:text-brand">${project.name} Cost in ${rc.name} →</a>`).join('\n      ')}
    </div>
  </section>` : ''}
</main>
${footer([{ label: 'Home', url: '/' }, { label: 'Project Costs', url: '/pricing/' }, { label: city.name, url }])}
</body>
</html>`;
}

// 3. GUIDE PAGES

function guidePage(guide) {
  const url   = `/guides/${guide.slug}.html`;
  const title = `${guide.title} | ${BRAND}`;
  const desc  = guide.metaDesc;

  const allFaqs = [
    ...(guide.faqs || []),
    ...guide.sections.flatMap(s => s.items.map(item => ({ q: item.q, a: item.a }))),
  ];

  const sectionsHtml = guide.sections.map(sec => `
    <h2>${sec.heading}</h2>
    ${sec.items.map(item => `<h3>${item.q}</h3><p>${item.a}</p>`).join('\n    ')}
  `).join('\n');

  return `${head({ title, desc, canonical: `${SITE}${url}`, type: 'article' })}
${inlineSchema(
  schemaOrg(),
  schemaArticle(guide.title, desc, url),
  schemaBreadcrumb([{ label: 'Home', url: '/' }, { label: 'Guides', url: '/guides/' }, { label: guide.title, url }]),
  schemaFAQ(allFaqs),
)}
</head>
<body class="bg-gray-50 text-gray-900">
${nav()}
<main class="max-w-3xl mx-auto px-4 py-10">
  <nav class="text-sm text-gray-500 mb-6">
    <a href="/" class="hover:text-brand">Home</a> › <a href="/guides/" class="hover:text-brand">Guides</a> › <span class="text-gray-700">${guide.title}</span>
  </nav>

  <span class="text-xs font-semibold uppercase tracking-wider text-accent bg-amber-50 px-3 py-1 rounded-full">${guide.category}</span>
  <h1 class="text-3xl md:text-4xl font-extrabold text-brand mt-3 mb-4">${guide.title}</h1>
  <p class="text-gray-500 text-sm mb-8">Last updated: ${ISO_DATE} &nbsp;|&nbsp; By ${BRAND} Editorial Team</p>

  <div class="prose bg-white border border-gray-200 rounded-2xl p-6 mb-8">
    ${sectionsHtml}
  </div>

  ${guide.faqs && guide.faqs.length ? `<section class="mt-8">
    <h2 class="text-2xl font-bold text-brand mb-4">Frequently Asked Questions</h2>
    ${guide.faqs.map(f => `<details class="border-t border-gray-200">
      <summary>${f.q}</summary>
      <p>${f.a}</p>
    </details>`).join('\n    ')}
  </section>` : ''}

  ${ctaBanner(
    'Ready to Find a Verified Contractor?',
    'All contractors in our network are CSLB-licensed, insured, and reviewed.',
    'Find a Contractor →',
    '/#verify'
  )}
</main>
${footer([{ label: 'Home', url: '/' }, { label: 'Guides', url: '/guides/' }, { label: guide.title, url }])}
</body>
</html>`;
}

// 4. PERMIT PAGES

function permitPage(pc) {
  const url   = `/permits/${pc.slug}-permit-guide.html`;
  const title = `${pc.name} Building Permits: Requirements, Costs & Process (2025) | ${BRAND}`;
  const desc  = `Complete guide to building permits in ${pc.name}, CA. Permit costs, processing times, ADU permits, and how to submit plans in ${pc.name}.`;

  const faqs = [
    { q: `How long does it take to get a building permit in ${pc.name}?`, a: `${pc.processingTime}.` },
    { q: `How much does a building permit cost in ${pc.name}?`, a: `Permit fees in ${pc.name} are based on project valuation. An ADU permit costs approximately ${pc.aduPermit}. A kitchen or bathroom remodel permit runs ${pc.remodelPermit}. Pool permits are typically ${pc.poolPermit}.` },
    { q: `Who pulls building permits in ${pc.name}?`, a: `Your licensed contractor is responsible for pulling all required permits in ${pc.name}. Homeowners can pull owner-builder permits but assume full liability for code compliance and must occupy the home for 12 months after completion. Never hire a contractor who asks you to pull your own permits for their work.` },
    { q: `What work requires a building permit in ${pc.name}?`, a: `Structural work, electrical work, plumbing, HVAC, new additions, ADUs, pools, and any work that changes the footprint or systems of your home require permits in ${pc.name}. Cosmetic work like painting, flooring, and cabinet refacing generally do not.` },
  ];

  return `${head({ title, desc, canonical: `${SITE}${url}`, type: 'article' })}
${inlineSchema(
  schemaOrg(),
  schemaArticle(title, desc, url),
  schemaBreadcrumb([{ label: 'Home', url: '/' }, { label: 'Permit Guides', url: '/permits/' }, { label: `${pc.name} Permits`, url }]),
  schemaFAQ(faqs),
)}
</head>
<body class="bg-gray-50 text-gray-900">
${nav()}
<main class="max-w-3xl mx-auto px-4 py-10">
  <nav class="text-sm text-gray-500 mb-6">
    <a href="/" class="hover:text-brand">Home</a> › <a href="/permits/" class="hover:text-brand">Permit Guides</a> › <span class="text-gray-700">${pc.name}</span>
  </nav>

  <h1 class="text-3xl md:text-4xl font-extrabold text-brand mb-3">${pc.name} Building Permit Guide (2025)</h1>
  <p class="text-lg text-gray-600 mb-8">Everything you need to know about pulling residential building permits in ${pc.name}, CA — costs, timelines, ADU permits, and department contacts.</p>

  <div class="prose bg-white border border-gray-200 rounded-2xl p-6 mb-8">
    <h2>${pc.name} Building Department</h2>
    <p><strong>${pc.dept}</strong><br>
    Online portal: ${pc.portal}<br>
    Website: <a href="${pc.deptUrl}" rel="noopener noreferrer" class="text-brand-light hover:underline">${pc.deptUrl}</a></p>

    <h2>Permit Processing Times in ${pc.name}</h2>
    <p>${pc.processingTime}</p>

    <h2>Permit Fee Estimates in ${pc.name} (2025)</h2>
    <table>
      <thead><tr><th>Project Type</th><th>Typical Permit Cost</th></tr></thead>
      <tbody>
        <tr><td>ADU Construction</td><td>${pc.aduPermit}</td></tr>
        <tr><td>Kitchen / Bathroom Remodel</td><td>${pc.remodelPermit}</td></tr>
        <tr><td>Roof Replacement</td><td>${pc.roofPermit}</td></tr>
        <tr><td>New Pool Construction</td><td>${pc.poolPermit}</td></tr>
        <tr><td>Room Addition</td><td>${pc.additionPermit}</td></tr>
      </tbody>
    </table>
    <p class="text-sm text-gray-500">Fees are estimates only. Actual permit fees in ${pc.name} are based on project valuation and may include plan check, inspection, and school fees. Verify current fees at ${pc.deptUrl}.</p>

    <h2>How to Apply for a Permit in ${pc.name}</h2>
    <ul>
      <li><strong>Step 1 — Prepare plans</strong>: Most residential projects require site plans, floor plans, and (for ADUs/additions) architectural drawings stamped by a licensed California architect or engineer.</li>
      <li><strong>Step 2 — Submit application</strong>: Submit via ${pc.portal} or in person at the ${pc.dept}. Include all required drawings, property information, and contractor license details.</li>
      <li><strong>Step 3 — Plan check</strong>: The ${pc.name} Building Department reviews plans for code compliance. Initial review typically takes ${pc.processingTime.split(';')[0]}.</li>
      <li><strong>Step 4 — Pay fees</strong>: Pay permit fees after plan check approval. Fee amounts are based on project valuation.</li>
      <li><strong>Step 5 — Begin construction</strong>: Post the permit visibly on-site. Schedule required inspections at key milestones (foundation, rough-in, framing, final).</li>
      <li><strong>Step 6 — Final inspection</strong>: Once all inspections pass, the ${pc.name} Building Department issues a Certificate of Occupancy or sign-off.</li>
    </ul>

    <h2>ADU Permits in ${pc.name}</h2>
    <p>California law (AB 68, SB 9, AB 2221) requires ${pc.name} to approve ADU applications ministerially — without discretionary design review — in most cases. The state mandates ADU permit decisions within 60 days of a complete application. Permit fees for an ADU in ${pc.name} are approximately ${pc.aduPermit} including plan check.</p>

    <h2>Notes & Special Requirements in ${pc.name}</h2>
    <p>${pc.notes}</p>
  </div>

  <section class="mt-8">
    <h2 class="text-2xl font-bold text-brand mb-4">Frequently Asked Questions</h2>
    ${faqs.map(f => `<details class="border-t border-gray-200">
      <summary>${f.q}</summary>
      <p>${f.a}</p>
    </details>`).join('\n    ')}
  </section>

  ${ctaBanner(
    `Find a Licensed Contractor in ${pc.name}`,
    'All contractors verified for CSLB license, insurance, and experience with local permits.',
    'Get Matched →',
    '/#verify'
  )}
</main>
${footer([{ label: 'Home', url: '/' }, { label: 'Permit Guides', url: '/permits/' }, { label: pc.name, url }])}
</body>
</html>`;
}

// 5. HUB PAGES (index pages for each section)

function hubPage({ title, desc, url, h1, subhead, cards }) {
  return `${head({ title, desc, canonical: `${SITE}${url}` })}
${inlineSchema(
  schemaOrg(),
  schemaBreadcrumb([{ label: 'Home', url: '/' }, { label: h1, url }]),
)}
</head>
<body class="bg-gray-50 text-gray-900">
${nav()}
<main class="max-w-5xl mx-auto px-4 py-10">
  <nav class="text-sm text-gray-500 mb-6"><a href="/" class="hover:text-brand">Home</a> › <span class="text-gray-700">${h1}</span></nav>
  <h1 class="text-3xl md:text-4xl font-extrabold text-brand mb-3">${h1}</h1>
  <p class="text-lg text-gray-600 mb-10">${subhead}</p>
  <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
    ${cards.map(c => `<a href="${c.href}" class="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition">
      <p class="font-semibold text-brand text-sm">${c.label}</p>
      ${c.sub ? `<p class="text-xs text-gray-500 mt-1">${c.sub}</p>` : ''}
    </a>`).join('\n    ')}
  </div>
</main>
${footer()}
</body>
</html>`;
}

// 6. HOMEPAGE

function homepage() {
  const featuredProjects = PROJECTS.slice(0, 6);
  const laCity = CITIES.find(c => c.slug === 'los-angeles');
  const featuredCities = ['los-angeles','pasadena','irvine','long-beach','santa-monica','huntington-beach','glendale','anaheim','torrance','burbank','corona','thousand-oaks'].map(s => CITIES.find(c => c.slug === s)).filter(Boolean);

  const projectCards = featuredProjects.map(p => `<a href="/pricing/${p.slug}-cost-los-angeles.html" class="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-lg transition">
    <p class="font-bold text-brand">${p.name}</p>
    <p class="text-sm text-gray-500 mt-1">${$(m(p.tiers[0].low, 1.0))} – ${$(m(p.tiers[p.tiers.length-1].high, 1.0))} in LA</p>
    <p class="text-xs text-accent font-medium mt-2">View cost guide →</p>
  </a>`).join('\n  ');

  const cityCards = featuredCities.map(c => `<a href="/cities/${c.slug}.html" class="bg-white rounded-lg border border-gray-200 px-4 py-3 text-sm font-medium text-brand hover:shadow hover:text-brand-light transition">${c.name}</a>`).join('\n  ');

  const orgSchema = schemaOrg();
  const lbSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: BRAND,
    description: `${BRAND} connects Southern California homeowners with verified, CSLB-licensed contractors for all home improvement projects.`,
    url: SITE,
    telephone: '+1-800-555-0100',
    address: { '@type': 'PostalAddress', addressLocality: 'Los Angeles', addressRegion: 'CA', postalCode: '90001', addressCountry: 'US' },
    areaServed: ['Los Angeles, CA', 'Orange County, CA', 'Ventura County, CA', 'Inland Empire, CA'],
    priceRange: '$$',
  };

  return `${head({ title: `Find Verified Contractors in Southern California | ${BRAND}`, desc: 'Find CSLB-licensed, insured contractors in Los Angeles, Orange County, Ventura, and Inland Empire. Free contractor matching, cost guides, and permit information.', canonical: SITE })}
${inlineSchema(orgSchema, lbSchema)}
</head>
<body class="bg-gray-50 text-gray-900">
${nav()}

<!-- Hero -->
<section class="bg-brand text-white py-20 px-4">
  <div class="max-w-4xl mx-auto text-center">
    <h1 class="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">Find a Verified Contractor<br>in Southern California</h1>
    <p class="text-xl text-blue-100 mb-8">Every contractor in our network is verified for an active CSLB license, general liability insurance, and workers' compensation coverage.</p>
    <form id="verify" class="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
      <input type="text" placeholder="Your city (e.g. Pasadena, Irvine...)" class="flex-1 px-4 py-3 rounded-lg text-gray-900 text-base" />
      <select class="px-4 py-3 rounded-lg text-gray-900 text-base">
        <option>Project type</option>
        ${PROJECTS.map(p => `<option>${p.shortName}</option>`).join('\n        ')}
      </select>
      <button type="submit" class="bg-accent hover:bg-accent-dark font-bold px-6 py-3 rounded-lg transition">Get Free Bids</button>
    </form>
    <p class="text-blue-300 text-sm mt-4">No obligation · All contractors CSLB-verified · 100% free</p>
  </div>
</section>

<!-- Trust bar -->
<section class="bg-white border-b border-gray-200 py-6">
  <div class="max-w-5xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-4 text-center text-sm">
    <div><p class="text-2xl font-extrabold text-brand">CSLB</p><p class="text-gray-500">License Verified</p></div>
    <div><p class="text-2xl font-extrabold text-brand">$1M+</p><p class="text-gray-500">Liability Insurance</p></div>
    <div><p class="text-2xl font-extrabold text-brand">WC</p><p class="text-gray-500">Workers' Comp</p></div>
    <div><p class="text-2xl font-extrabold text-brand">3</p><p class="text-gray-500">Free Bids</p></div>
  </div>
</section>

<!-- Project cost guides -->
<section class="max-w-5xl mx-auto px-4 py-14">
  <h2 class="text-2xl font-extrabold text-brand mb-2">2025 Project Cost Guides</h2>
  <p class="text-gray-500 mb-6">Current Southern California pricing for the most common home improvement projects.</p>
  <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
    ${projectCards}
  </div>
  <a href="/pricing/" class="inline-block mt-6 text-brand font-semibold hover:underline">View all project cost guides →</a>
</section>

<!-- Cities -->
<section class="bg-white border-t border-b border-gray-200 py-14">
  <div class="max-w-5xl mx-auto px-4">
    <h2 class="text-2xl font-extrabold text-brand mb-2">Contractors by City</h2>
    <p class="text-gray-500 mb-6">We cover 120+ cities across LA, Orange, Ventura, and Inland Empire counties.</p>
    <div class="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
      ${cityCards}
    </div>
    <a href="/cities/" class="inline-block mt-6 text-brand font-semibold hover:underline">Browse all 120+ cities →</a>
  </div>
</section>

<!-- Guides -->
<section class="max-w-5xl mx-auto px-4 py-14">
  <h2 class="text-2xl font-extrabold text-brand mb-2">Homeowner Guides</h2>
  <p class="text-gray-500 mb-6">Protect yourself with the right information before hiring any contractor.</p>
  <div class="grid md:grid-cols-2 gap-4">
    ${GUIDES.slice(0, 6).map(g => `<a href="/guides/${g.slug}.html" class="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md transition">
      <span class="text-xs font-semibold text-accent uppercase tracking-wider">${g.category}</span>
      <p class="font-bold text-brand mt-1">${g.title}</p>
      <p class="text-sm text-gray-500 mt-1">${g.metaDesc.slice(0, 90)}…</p>
    </a>`).join('\n    ')}
  </div>
  <a href="/guides/" class="inline-block mt-6 text-brand font-semibold hover:underline">Browse all guides →</a>
</section>

<!-- Permit section -->
<section class="bg-brand-dark text-white py-14">
  <div class="max-w-5xl mx-auto px-4">
    <h2 class="text-2xl font-extrabold mb-2">Building Permit Guides</h2>
    <p class="text-blue-200 mb-6">City-specific permit requirements, costs, and timelines for major Southern California cities.</p>
    <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
      ${PERMIT_CITIES.slice(0, 8).map(pc => `<a href="/permits/${pc.slug}-permit-guide.html" class="bg-brand rounded-lg px-4 py-3 text-sm font-medium text-blue-100 hover:text-white hover:bg-brand-light transition">${pc.name} Permits</a>`).join('\n      ')}
    </div>
    <a href="/permits/" class="inline-block mt-6 text-accent font-semibold hover:underline">View all permit guides →</a>
  </div>
</section>

${footer()}
</body>
</html>`;
}

// 6b. FAQ PAGES (individual question pages + hub)

function faqPage(faq) {
  const url   = `/faq/${faq.slug}.html`;
  const title = `${faq.q} | ${BRAND}`;
  const desc  = faq.a.length > 155 ? faq.a.slice(0, 152).trim() + '…' : faq.a;
  const related = (faq.related || [])
    .map(slug => FAQS.find(f => f.slug === slug))
    .filter(Boolean);

  return `${head({ title, desc, canonical: `${SITE}${url}`, type: 'article' })}
${inlineSchema(
  schemaOrg(),
  schemaArticle(faq.q, desc, url),
  schemaBreadcrumb([{ label: 'Home', url: '/' }, { label: 'FAQ', url: '/faq/' }, { label: faq.q, url }]),
  schemaFAQ([{ q: faq.q, a: faq.a }]),
)}
</head>
<body class="bg-gray-50 text-gray-900">
${nav()}
<main class="max-w-3xl mx-auto px-4 py-10">
  <nav class="text-sm text-gray-500 mb-6">
    <a href="/" class="hover:text-brand">Home</a> › <a href="/faq/" class="hover:text-brand">FAQ</a> › <span class="text-gray-700">${faq.category}</span>
  </nav>

  <span class="text-xs font-semibold uppercase tracking-wider text-accent bg-amber-50 px-3 py-1 rounded-full">${faq.category}</span>
  <h1 class="text-3xl md:text-4xl font-extrabold text-brand mt-3 mb-4">${faq.q}</h1>

  <div class="prose bg-white border border-gray-200 rounded-2xl p-6 mb-8">
    <p class="text-lg">${faq.a}</p>
  </div>

  ${related.length ? `<section class="mb-8">
    <h2 class="text-xl font-bold text-brand mb-3">Related Questions</h2>
    <div class="grid gap-3">
      ${related.map(r => `<a href="/faq/${r.slug}.html" class="bg-white border border-gray-200 rounded-lg p-4 hover:shadow transition text-brand-light hover:text-brand font-medium">${r.q} →</a>`).join('\n      ')}
    </div>
  </section>` : ''}

  ${ctaBanner(
    'Need to Hire a Verified Contractor?',
    'All contractors in our network are CSLB-licensed, insured, and reviewed.',
    'Find a Contractor →',
    '/#verify'
  )}
</main>
${footer([{ label: 'Home', url: '/' }, { label: 'FAQ', url: '/faq/' }, { label: faq.category, url }])}
</body>
</html>`;
}

function faqHubPage() {
  const url = '/faq/';
  const title = `Contractor & Home Improvement FAQ | ${BRAND}`;
  const desc  = 'Answers to the most common questions about hiring contractors, permits, ADUs, payments, and avoiding scams in California.';
  const categories = [...new Set(FAQS.map(f => f.category))];

  const sections = categories.map(cat => {
    const items = FAQS.filter(f => f.category === cat);
    return `<section class="mb-8">
    <h2 class="text-2xl font-bold text-brand mb-3">${cat}</h2>
    ${items.map(f => `<details class="border-t border-gray-200">
      <summary>${f.q}</summary>
      <p>${f.a} <a href="/faq/${f.slug}.html" class="text-brand-light hover:underline font-medium">Read more →</a></p>
    </details>`).join('\n    ')}
  </section>`;
  }).join('\n  ');

  return `${head({ title, desc, canonical: `${SITE}${url}` })}
${inlineSchema(
  schemaOrg(),
  schemaBreadcrumb([{ label: 'Home', url: '/' }, { label: 'FAQ', url }]),
  schemaFAQ(FAQS.map(f => ({ q: f.q, a: f.a }))),
)}
</head>
<body class="bg-gray-50 text-gray-900">
${nav()}
<main class="max-w-3xl mx-auto px-4 py-10">
  <nav class="text-sm text-gray-500 mb-6"><a href="/" class="hover:text-brand">Home</a> › <span class="text-gray-700">FAQ</span></nav>
  <h1 class="text-3xl md:text-4xl font-extrabold text-brand mb-3">Frequently Asked Questions</h1>
  <p class="text-lg text-gray-600 mb-10">Straight answers about hiring contractors, permits, ADUs, payments, and protecting yourself in California.</p>
  ${sections}
</main>
${footer([{ label: 'Home', url: '/' }, { label: 'FAQ', url }])}
</body>
</html>`;
}

// 7. SITEMAP

function sitemap(urls) {
  const entries = urls.map(u => `  <url><loc>${SITE}${u}</loc><lastmod>${ISO_DATE}</lastmod><changefreq>monthly</changefreq><priority>0.7</priority></url>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>`;
}

// ── MAIN ─────────────────────────────────────────────────────────────────────

function main() {
  const allUrls = ['/'];
  let count = { city: 0, pricing: 0, guide: 0, permit: 0, faq: 0 };

  // Start from a clean dist/ so removed pages never linger in the deploy.
  if (fs.existsSync(ROOT)) fs.rmSync(ROOT, { recursive: true, force: true });
  ensure(ROOT);

  // Copy the CRM single-page app (source lives at /app) into dist/app.
  console.log('🗂️  Copying CRM app…');
  ensure(path.join(ROOT, 'app'));
  fs.copyFileSync(path.join(PROJECT_ROOT, 'app', 'index.html'), path.join(ROOT, 'app', 'index.html'));

  console.log('📍 Generating city pages…');
  ensure(path.join(ROOT, 'cities'));
  for (const city of CITIES) {
    write(path.join(ROOT, 'cities', `${city.slug}.html`), cityPage(city));
    allUrls.push(`/cities/${city.slug}.html`);
    count.city++;
  }

  // Cities hub
  write(path.join(ROOT, 'cities', 'index.html'), hubPage({
    title: `Find Contractors by City in Southern California | ${BRAND}`,
    desc:  'Browse verified contractors in 120+ Southern California cities. Los Angeles, Orange County, Ventura, and Inland Empire.',
    url: '/cities/',
    h1: 'Find Contractors by City',
    subhead: 'Verified, CSLB-licensed contractors across 120+ cities in Southern California.',
    cards: CITIES.map(c => ({ label: c.name, sub: `${c.county} County`, href: `/cities/${c.slug}.html` })),
  }));
  allUrls.push('/cities/');

  console.log(`✅ ${count.city} city pages`);

  // Pricing: all projects × all cities for full geographic + topical coverage
  const pricingCities = CITIES;

  console.log(`💰 Generating pricing pages (${PROJECTS.length} projects × ${pricingCities.length} cities)…`);
  ensure(path.join(ROOT, 'pricing'));
  for (const project of PROJECTS) {
    for (const city of pricingCities) {
      const file = `${project.slug}-cost-${city.slug}.html`;
      write(path.join(ROOT, 'pricing', file), pricingPage(project, city));
      allUrls.push(`/pricing/${file}`);
      count.pricing++;
    }
  }

  // Pricing hub
  write(path.join(ROOT, 'pricing', 'index.html'), hubPage({
    title: `2025 Home Improvement Cost Guides for Southern California | ${BRAND}`,
    desc:  'Current pricing guides for every major home improvement project in Southern California. ADU, kitchen, bathroom, pool, roofing and more.',
    url: '/pricing/',
    h1: 'Project Cost Guides',
    subhead: '2025 pricing for every major home improvement project in Southern California, broken down by city and tier.',
    cards: PROJECTS.map(p => ({ label: p.name, sub: `${$(p.tiers[0].low)}–${$(p.tiers[p.tiers.length-1].high)}`, href: `/pricing/${p.slug}-cost-los-angeles.html` })),
  }));
  allUrls.push('/pricing/');

  console.log(`✅ ${count.pricing} pricing pages`);

  console.log('📚 Generating guide pages…');
  ensure(path.join(ROOT, 'guides'));
  for (const guide of GUIDES) {
    write(path.join(ROOT, 'guides', `${guide.slug}.html`), guidePage(guide));
    allUrls.push(`/guides/${guide.slug}.html`);
    count.guide++;
  }
  write(path.join(ROOT, 'guides', 'index.html'), hubPage({
    title: `Contractor Hiring Guides for California Homeowners | ${BRAND}`,
    desc:  'Complete guides on hiring contractors, avoiding scams, understanding permits, and getting fair bids in California.',
    url: '/guides/',
    h1: 'Homeowner & Contractor Guides',
    subhead: 'Protect yourself with the right information before hiring any contractor in California.',
    cards: GUIDES.map(g => ({ label: g.title, sub: g.category, href: `/guides/${g.slug}.html` })),
  }));
  allUrls.push('/guides/');
  console.log(`✅ ${count.guide} guide pages`);

  console.log('🏛️  Generating permit pages…');
  ensure(path.join(ROOT, 'permits'));
  for (const pc of PERMIT_CITIES) {
    write(path.join(ROOT, 'permits', `${pc.slug}-permit-guide.html`), permitPage(pc));
    allUrls.push(`/permits/${pc.slug}-permit-guide.html`);
    count.permit++;
  }
  write(path.join(ROOT, 'permits', 'index.html'), hubPage({
    title: `Southern California Building Permit Guides | ${BRAND}`,
    desc:  'City-specific building permit requirements, costs, and timelines for major Southern California cities.',
    url: '/permits/',
    h1: 'Building Permit Guides',
    subhead: 'Permit requirements, costs, and processing times for major Southern California cities.',
    cards: PERMIT_CITIES.map(pc => ({ label: `${pc.name} Permits`, sub: `~${pc.processingTime.split('–')[0].trim()} weeks`, href: `/permits/${pc.slug}-permit-guide.html` })),
  }));
  allUrls.push('/permits/');
  console.log(`✅ ${count.permit} permit pages`);

  console.log('❓ Generating FAQ pages…');
  ensure(path.join(ROOT, 'faq'));
  for (const faq of FAQS) {
    write(path.join(ROOT, 'faq', `${faq.slug}.html`), faqPage(faq));
    allUrls.push(`/faq/${faq.slug}.html`);
    count.faq++;
  }
  write(path.join(ROOT, 'faq', 'index.html'), faqHubPage());
  allUrls.push('/faq/');
  console.log(`✅ ${count.faq} FAQ pages`);

  console.log('🏠 Writing homepage…');
  write(path.join(ROOT, 'index.html'), homepage());
  allUrls.push('/');

  console.log('🗺️  Writing sitemap.xml…');
  write(path.join(ROOT, 'sitemap.xml'), sitemap([...new Set(allUrls)]));

  console.log('🤖 Writing robots.txt…');
  write(path.join(ROOT, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);

  console.log('🎨 Writing favicon…');
  write(path.join(ROOT, 'favicon.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#1e3a5f"/><text x="32" y="44" font-family="system-ui,sans-serif" font-size="38" font-weight="700" fill="#f59e0b" text-anchor="middle">K</text></svg>`);

  const total = count.city + count.pricing + count.guide + count.permit + count.faq;
  console.log(`\n🎉 Done! ${total} pages generated:`);
  console.log(`   City pages:    ${count.city}`);
  console.log(`   Pricing pages: ${count.pricing}`);
  console.log(`   Guide pages:   ${count.guide}`);
  console.log(`   Permit pages:  ${count.permit}`);
  console.log(`   FAQ pages:     ${count.faq}`);
}

main();
