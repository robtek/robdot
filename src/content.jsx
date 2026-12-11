// All editable copy + HUD data lives here.

export const profile = {
  name: 'rob',
  model: 'WEB DEV · R-09',
  unit: 'ROBERT CONCHA',
  sub: 'WEB DEVELOPER, SENIOR · PHP / JS / HEADLESS',
  status: 'AVAILABLE · NEW PROJECTS',
  uptime: 'SINCE 2009 · 16 YRS',
  hire: 'HIRE ME',
  bio: [
    'I build and run web applications that have to keep working — stores, CMS systems, headless setups, APIs. The work started in 2009 and has not stopped.',
    'Eleven years at one senior role taught me that the code is only half of it: servers, migrations, security and backups are the other half, and both have to hold.',
  ],
  closing: 'New build, audit, headless migration, or a store that needs someone who also owns the servers it runs on — one message is enough to start.',
}

// ── hero KPIs (the two numbers on the top-right panel) ──────────────
export const gauges = [
  { label: 'IN PRODUCTION', value: '17', unit: 'YRS', sub: 'SINCE 2009 · CONTINUOUS' },
  { label: 'OPEN TO WORK', value: '100', unit: '%', sub: 'BUILDS · AUDITS · HEADLESS' },
]

// focus chips under the KPIs
export const focus = ['BUILD', 'OPERATE', 'HEADLESS']

// the stack, with status — job-related, framed as subsystems
export const subsystems = [
  { n: '01', name: 'PHP + EXPRESS CORE', tag: 'PROD', tone: 'ok' },
  { n: '02', name: 'WORDPRESS / WOOCOMMERCE', tag: 'PROD', tone: 'ok' },
  { n: '03', name: 'HEADLESS + ASTRO', tag: 'READY', tone: 'ok' },
  { n: '04', name: 'REACT / JS FRONT-END', tag: 'LIVE', tone: 'ok' },
  { n: '05', name: 'DEVOPS · AWS · CLOUDFLARE', tag: 'OK', tone: 'warn' },
  { n: '06', name: 'AI AUTOMATION', tag: 'LIVE', tone: 'ok' },
]

// parts (no spider): P.01 -> P.05
export const parts = [
  {
    no: 'P.01', name: 'SHELL', spec: 'HTML · CSS',
    detail: 'The surface. Interfaces that move at sixty frames and still read on the phone they were not designed for.',
  },
  {
    no: 'P.02', name: 'MOTION', spec: 'JS · REACT · AJAX',
    detail: 'Anything that moves. Interaction that touches everything on the page — from jQuery-era sites to React and Astro islands.',
  },
  {
    no: 'P.03', name: 'THE CORE', spec: 'PHP · EXPRESS · ASTRO',
    detail: 'The engine behind it. Custom CMS, plugins, headless pipelines — the code businesses actually run on.',
  },
  {
    no: 'P.04', name: 'DATA', spec: 'SQL · NOSQL · APIs',
    detail: 'Schemas, migrations and queries for stores and member systems — indexed, backed up, not surprising at 3am.',
  },
  {
    no: 'P.05', name: 'THE WEB', spec: 'SINCE 2009',
    detail: 'What it all adds up to. Years of shipping, troubleshooting and not letting it break the web itself, held together.',
  },
]

export const ledger = [
  {
    years: '2008 – 2010', role: 'PHP Developer', org: 'SIM Internet Marketing', place: 'PH',
    note: 'Led small and medium projects from planning to deployment — CMS and e-commerce builds, payment gateways, third-party integrations.',
  },
  {
    years: '2010 – 2011', role: 'Web Developer, remote', org: 'Requisite IT', place: 'Sydney, AU',
    note: 'Built an in-house CMS in SilverStripe that stitched two e-commerce systems together; owned design, core features and the docs.',
  },
  {
    years: '2011 – 2012', role: 'Web Developer / DevOps, remote', org: 'Empowered Entrepreneurs Inc.', place: 'USA',
    note: 'Sales funnels, landing pages and membership sites — WordPress, WooCommerce, plus the servers underneath them.',
  },
  {
    years: '2013 – 2014', role: 'Web Developer / Designer, remote', org: 'Cosmic Labs', place: 'USA',
    note: 'Full-stack across WordPress, Joomla and Drupal: custom applications, back ends, API integrations, deployment.',
  },
  {
    years: '2014 – 2025', role: 'Senior Web Developer · Lead since 2015', org: 'StratusClear', place: 'USA',
    note: 'Eleven years across complex WooCommerce stores, corporate and education sites, custom apps and headless CMS. Plus the DevOps side — WP Engine, Kinsta, DigitalOcean, AWS, Cloudflare, DNS, SSL, migrations, production fire-fighting.',
  },
  {
    years: '2026', role: 'Web Specialist', org: 'Melleka Marketing', place: 'Los Angeles, USA',
    note: 'Agency work: WordPress builds and maintenance, performance and technical SEO, plus AI-powered automations for marketing workflows.',
  },
]

export const capabilities = [
  { head: 'BUILD', body: 'PHP · Express · Astro · JavaScript · custom WordPress themes & plugins · headless CMS · WooCommerce & Magento · SQL & NoSQL · API integrations' },
  { head: 'AUTOMATE', body: 'AI-powered marketing & content workflows · API-driven automations · scheduled jobs · LLM integrations · prompt pipelines' },
  { head: 'OPERATE', body: 'server administration · WP Engine, Kinsta, DigitalOcean, AWS · DNS & SSL · Cloudflare · migrations · backups · security · performance · production troubleshooting' },
]
