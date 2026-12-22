// All editable copy lives here. Change words here, not in App.jsx.

export const profile = {
  name: 'Rob',
  short: 'Rob',
  role: 'Senior web developer',
  since: 2008,
  headline: 'I build websites that keep working.',
  intro:
    'WordPress and WooCommerce stores, headless builds, custom PHP and the servers they run on. One senior developer who owns the whole thing, from the first commit to the 3am fix.',
  available: 'Open to new projects',
  bio: [
    'I build and run web applications that have to keep working: stores, CMS systems, headless setups, APIs. My first developer job was in 2008.',
    'For eleven years I was at StratusClear, where I led web development from 2015 and looked after production as well as the builds. That is still how I like to work: one person who knows the whole site.',
  ],
  closing:
    'A new build, an audit, a headless migration, or a store that needs someone who also owns the servers it runs on. One message is enough to start.',
}

// Client work. `feature` is the long-running role; `projects` are individual sites.
export const work = {
  feature: {
    name: 'StratusClear',
    years: '2014 – 2025',
    summary: 'Eleven years as senior web developer, leading web development from 2015. I built the sites and looked after the servers they ran on.',
    code: ['Complex WooCommerce stores', 'Corporate and education sites', 'Custom web applications', 'Headless CMS builds'],
    servers: ['WP Engine, Kinsta, DigitalOcean, AWS', 'Cloudflare, DNS and SSL', 'Site and server migrations', 'Production fire-fighting'],
  },
  projects: [
    {
      name: 'DesBio', url: 'https://desbio.com', kind: 'WooCommerce, wholesale', at: 'StratusClear',
      body: 'A wholesale store for business buyers, with custom product catalogs, bulk pricing and a checkout tuned for B2B orders.',
    },
    {
      name: 'DBscript', url: 'https://dbscript.com', kind: 'WooCommerce, membership', at: 'StratusClear',
      body: 'An online store with memberships built in: subscription payments and content only members can open.',
    },
    {
      name: 'University of Utah, CSME', url: 'https://csme.utah.edu', kind: 'WordPress, custom job board', at: 'StratusClear',
      body: 'A custom job board for the Center for Science and Mathematics Education, with advanced filtering, application tracking and employer dashboards.',
    },
    {
      name: 'Sunset Fencing', url: 'https://sunsetfencing.com.au', kind: 'WordPress, company site',
      body: 'A site for an Australian fencing company, with a service showcase, project gallery and quote requests.',
    },
  ],
  // From Rob's public Upwork profile, December 2026.
  upwork: {
    quote: 'Rob completed our Australian-based company website project on time with high quality customisations.',
    source: 'Upwork client, Joomla project, 2015',
    facts: ['Top Rated on Upwork', '100% Job Success score', '11,000+ hours worked'],
  },
}

// What a client can hire Rob for. `lead` is shown larger.
export const services = [
  {
    id: 'woo',
    title: 'WordPress & WooCommerce builds',
    lead: true,
    pitch:
      'Custom themes and plugins for stores and company sites that your team can actually edit. No page-builder bloat, no plugin pile-ups.',
    points: ['Custom themes & plugins', 'WooCommerce checkout, payments, subscriptions', 'Migrations from Magento, Joomla, Drupal'],
  },
  {
    id: 'headless',
    title: 'Headless & fast front ends',
    pitch:
      'Astro or React in front, your CMS behind. Pages that load fast and score well, without losing the editing experience.',
    points: ['Astro & React front ends', 'Headless WordPress', 'Core Web Vitals & technical SEO'],
  },
  {
    id: 'ops',
    title: 'Hosting, care & rescue',
    pitch:
      'Your site is slow, hacked, or one update away from breaking. I take over the servers, fix what is broken and keep it patched.',
    points: ['WP Engine, Kinsta, DigitalOcean, AWS', 'Cloudflare, DNS, SSL, backups', 'Security clean-ups & monitoring'],
  },
  {
    id: 'ai',
    title: 'AI automation',
    pitch:
      'Content and marketing workflows that run themselves: LLMs wired into your CMS, CRM and inbox with APIs and scheduled jobs.',
    points: ['LLM integrations & prompt pipelines', 'API-driven automations', 'Scheduled jobs & reporting'],
  },
]

// A real sequence, so it is numbered.
export const process = [
  { title: 'Send a short brief', body: 'What you have, what is wrong, what you want. A paragraph is fine. I reply within one business day.' },
  { title: 'Quick call and quote', body: 'A short call, then a written scope with the price and dates, so you know what you get before anything starts.' },
  { title: 'Build on staging', body: 'You follow progress on a private staging site and comment on the real thing, not on screenshots.' },
  { title: 'Launch and keep it running', body: 'I handle the move to production, DNS and SSL, then stay on for care and hosting if you want.' },
]

// Career, oldest first. start/end drive the timeline bars.
export const ledger = [
  {
    start: 2008, end: 2010, years: '2008 – 2010', role: 'PHP Developer', org: 'SIM Internet Marketing', place: 'Philippines',
    note: 'Led small and medium projects from planning to deployment: CMS and e-commerce builds, payment gateways, third-party integrations.',
  },
  {
    start: 2010, end: 2011, years: '2010 – 2011', role: 'Web Developer, remote', org: 'Requisite IT', place: 'Sydney, Australia',
    note: 'Built an in-house CMS in SilverStripe that stitched two e-commerce systems together; owned design, core features and the docs.',
  },
  {
    start: 2011, end: 2012, years: '2011 – 2012', role: 'Web Developer & DevOps, remote', org: 'Empowered Entrepreneurs Inc.', place: 'USA',
    note: 'Sales funnels, landing pages and membership sites in WordPress and WooCommerce, plus the servers underneath them.',
  },
  {
    start: 2013, end: 2014, years: '2013 – 2014', role: 'Web Developer & Designer, remote', org: 'Cosmic Labs', place: 'USA',
    note: 'Full-stack across WordPress, Joomla and Drupal: custom applications, back ends, API integrations, deployment.',
  },
  {
    start: 2014, end: 2025, years: '2014 – 2025', role: 'Senior Web Developer, lead from 2015', org: 'StratusClear', place: 'USA',
    note: 'Eleven years across complex WooCommerce stores, corporate and education sites, custom apps and headless CMS. Plus the DevOps side: WP Engine, Kinsta, DigitalOcean, AWS, Cloudflare, DNS, SSL, migrations and production fire-fighting.',
  },
  {
    start: 2026, end: 2026, years: 'Jun – Oct 2026', role: 'Web Specialist', org: 'Melleka Marketing', place: 'Los Angeles, USA',
    note: 'Agency work: WordPress builds and maintenance, performance and technical SEO, plus AI-powered automations for marketing workflows.',
  },
]

export const stack = [
  { name: 'PHP', icon: 'php.svg' },
  { name: 'WordPress', icon: 'wordpress.svg' },
  { name: 'React', icon: 'react.svg' },
  { name: 'JavaScript', icon: 'javascript.svg' },
  { name: 'Astro', icon: 'astro.svg' },
  { name: 'Tailwind CSS', icon: 'tailwindcss.svg' },
  { name: 'Node.js', icon: 'nodedotjs.svg' },
  { name: 'MySQL', icon: 'mysql.svg' },
  { name: 'Cloudflare', icon: 'cloudflare.svg' },
  { name: 'DigitalOcean', icon: 'digitalocean.svg' },
  { name: 'Kinsta', icon: 'kinsta.svg' },
  { name: 'AI automation', icon: 'ai.svg' },
]
