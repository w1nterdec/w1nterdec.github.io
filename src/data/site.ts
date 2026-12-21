// Shared site data: projects, themes, contact (contact from the old blog's about page)
export const contact = {
  github: 'https://github.com/w1nterdec',
  email: 'zhixing0810cz@gmail.com',
};

export const projects = [
  {
    name: 'guimian',
    url: 'https://github.com/w1nterdec/guimian',
    desc: 'A CBT-I sleep coach: local-first cognitive behavioral therapy for insomnia.',
    status: 'Actively iterating',
    statusKind: 'live',
    stack: 'Vanilla JS · Capacitor · Dexie (local storage)',
    detail:
      'A sleep coach I built for myself: sleep diary with sleep-efficiency (SE) scoring, sleep-window titration in 15-minute steps, ISI scale, red-flag screening, and reminders. All data lives in IndexedDB on the phone — no account, no server.',
  },
  {
    name: 'Lumen',
    url: 'https://github.com/w1nterdec/lumen',
    desc: 'A local-first personal agent: self-hosted AI backend and mobile client.',
    status: 'Phase 4 done · Web v2.0',
    statusKind: 'wip',
    stack: 'FastAPI · React · Capacitor',
    detail:
      'A local-first personal agent: a self-hosted backend that unifies model access (Phase 4 complete, Web v2.0 shipped), with a mobile client for everyday use. Keeping AI capability on infrastructure I control.',
  },
  {
    name: 'FortressLife',
    url: 'https://github.com/w1nterdec/FortressLife',
    desc: 'Offline-first healthy habit building, gentle gamified check-ins.',
    status: 'v4.0 forest UI',
    statusKind: 'wip',
    stack: 'Kotlin · Jetpack Compose · Zero-network gateway',
    detail:
      'Healthy habits as a gentle game: one visible living thing that grows (v4.0 forest UI, one tree per zone), instead of punitive check-ins. Built with Kotlin and Compose behind a zero-network gateway — no INTERNET permission, no account, data never leaves the device.',
  },
  {
    name: 'skills',
    url: 'https://github.com/w1nterdec/skills',
    desc: 'Reusable agent skills: closed-loop iteration, verification, and delivery discipline.',
    status: 'Published · MIT',
    statusKind: 'live',
    stack: 'Agent Skills · Markdown',
    detail:
      'A small public library of agent skills distilled from my own workflow — closed-loop iteration, service verification, copyable-link delivery — installable with one command.',
  },
  {
    name: 'OpenNutriTracker fork',
    // TODO: link to the fork once it exists
    url: 'https://github.com/w1nterdec',
    desc: 'Purely local food database + multimodal AI recognition for nutrition analysis (in progress).',
    status: 'In progress',
    statusKind: 'planned',
    stack: 'Flutter · Local food database · Multimodal recognition',
    detail:
      'A fork of the open-source tracker: a purely local food database, where multimodal AI only identifies dishes and never reports nutrition numbers — all nutrition math happens locally.',
  },
  {
    name: 'techrag-lab',
    url: 'https://github.com/w1nterdec/techrag-lab',
    desc: 'Chinese technical-knowledge AI engineering: data, fine-tuning, RAG, evaluation.',
    status: 'Ongoing lab',
    statusKind: 'wip',
    stack: 'PyTorch · Hugging Face · LoRA/QLoRA · RAG',
    detail:
      'An engineering lab for Chinese technical knowledge: data engineering, LoRA/QLoRA fine-tuning, retrieval-augmented generation, and model evaluation, run as reproducible experiments rather than demos.',
  },
  {
    name: 'ai-master-decision',
    url: 'https://github.com/w1nterdec/ai-master-decision',
    desc: 'An evidence-based decision workbench for choosing AI master programs.',
    status: 'In progress',
    statusKind: 'planned',
    stack: 'Evidence tracking · Decision analysis',
    detail:
      'A workbench that turns graduate-school choice into an evidence problem: sources, criteria, and trade-offs tracked explicitly instead of decided by vibes.',
  },
];

export const themes = [
  { slug: 'llm', name: 'LLM applications', desc: 'Model evaluation, fine-tuning, and turning LLMs into usable products.' },
  { slug: 'local-first', name: 'Local-first software', desc: 'Data stays on your own device; if it can be local, it does not go to the cloud.' },
  { slug: 'agent', name: 'Personal agents', desc: 'Agents that actually run schedules, daily life, and real tasks.' },
  { slug: 'devlog', name: 'Devlog', desc: 'Pitfalls, trade-offs, and lessons from building projects.' },
];

export const themeName = (slug: string) =>
  themes.find((t) => t.slug === slug)?.name ?? slug;

// Talks (none yet; structure reserved: { title, event, date, url?, desc? })
export const talks: { title: string; event: string; date: string; url?: string; desc?: string }[] = [];

// Experience timeline on /about/ (real project work only; no invented employers)
export const experience = [
  {
    when: '2026-11',
    title: 'ai-master-decision — evidence-based school choice',
    url: 'https://github.com/w1nterdec/ai-master-decision',
    desc: 'A decision workbench for AI master programs: sources, criteria, and trade-offs tracked as evidence.',
  },
  {
    when: '2026-10',
    title: 'techrag-lab — Chinese technical-knowledge AI',
    url: 'https://github.com/w1nterdec/techrag-lab',
    desc: 'Data engineering, LoRA/QLoRA fine-tuning, RAG, and evaluation for Chinese technical knowledge.',
  },
  {
    when: '2026-12',
    title: 'guimian — CBT-I sleep coach',
    url: 'https://github.com/w1nterdec/guimian',
    desc: 'Local-first insomnia therapy app: sleep diary, restriction titration, ISI scale, reminders. Data never leaves the phone.',
  },
  {
    when: '2026-12',
    title: 'Lumen — personal LLM chat app',
    url: 'https://github.com/w1nterdec/lumen',
    desc: 'Self-hosted backend unifying model access, with a mobile client. Keeping AI capability on infrastructure I control.',
  },
  {
    when: '2026-12',
    title: 'FortressLife — offline-first habit builder',
    url: 'https://github.com/w1nterdec/FortressLife',
    desc: 'Healthy habits as a gentle game: one visible living thing that grows. Fully offline, no account.',
  },
  {
    when: '2026-12',
    title: 'OpenNutriTracker fork',
    url: 'https://github.com/w1nterdec',
    desc: 'Purely local food database; multimodal AI identifies dishes but never reports nutrition numbers.',
  },
  {
    when: '2026-12',
    title: 'This blog — w1nterdec.github.io',
    url: 'https://w1nterdec.github.io',
    desc: 'Rebuilt as pure static hosting on GitHub Pages: no server, no trackers, a few KB of JS.',
  },
  {
    when: 'Ongoing',
    title: 'Studying LLM & deep-learning fundamentals',
    url: undefined as string | undefined,
    desc: 'PyTorch training, model evaluation, LoRA/QLoRA fine-tuning, plus Python and software-engineering basics.',
  },
];

// Static pages, also fed into the Ctrl+K search index
export const pages = [
  { title: 'Writing', url: '/writing/', desc: 'All posts, newest first' },
  { title: 'Explore by theme', url: '/themes/', desc: 'LLM applications, local-first software, personal agents, devlog' },
  { title: 'Projects', url: '/projects/', desc: 'Small tools built in my spare time' },
  { title: 'Speaking', url: '/speaking/', desc: 'Talks and invitations' },
  { title: 'About', url: '/about/', desc: 'Who I am and how to reach me' },
  { title: 'Start here', url: '/start-here/', desc: 'New reader? Start with these' },
  { title: 'Subscribe', url: '/subscribe/', desc: 'Follow via RSS' },
  { title: 'Readme', url: '/readme/', desc: 'How to work and communicate with me' },
  { title: 'Now', url: '/now/', desc: 'What I am doing now' },
  { title: 'How I can help', url: '/how-i-can-help/', desc: 'LLM apps, local-first software, agent workflows' },
  { title: 'Tags', url: '/tag/', desc: 'Browse posts by tag' },
];

// /now/ page (maintained by hand)
export const now = {
  updated: '2026-12-19',
  items: [
    { title: 'guimian', url: 'https://github.com/w1nterdec/guimian', desc: 'Iterating on the CBT-I sleep coach; fixing reminder and scale details.' },
    { title: 'OpenNutriTracker fork', url: '/projects/', desc: 'Landing the purely local food database and multimodal recognition design.' },
    { title: 'This blog', url: '/writing/blog-history/', desc: 'Migrated from the old site to pure static hosting: restrained and low-resource, with just a few KB of JS. Slowly filling it with writing.' },
    { title: 'Studying systematically', url: '/themes/llm/', desc: 'LLM and deep-learning fundamentals, Python and software-engineering basics.' },
  ],
};

// Local-first principles (home page + about sidebar; single source)
export const principles = [
  { title: 'Data stays on the device', desc: 'Sleep diaries, food logs, habits — none of it needs a server.' },
  { title: 'Offline is the default', desc: 'If it only works with a network, it is not finished.' },
  { title: 'Zero tracking', desc: 'No analytics, no accounts, no ads. This site included.' },
  { title: 'Pure static, near-zero upkeep', desc: 'Astro + GitHub Pages. Nothing to patch, nothing to pay for.' },
];

// Footprints (from the old blog's about page)
export const footprints = ['Wuhan', 'Yanjiang', 'Luoyang', 'Hefei', 'Anyang'];

// Site identity for SEO / sharing metadata (single source for Base.astro,
// JSON-LD, llms.txt). No school name, no X account — by the owner's choice.
export const identity = {
  name: 'zhixing',
  alternateName: 'w1nter',
  url: 'https://w1nterdec.github.io',
  vision: 'Building toward a local-first personal agent.',
  description:
    'zhixing — indie developer building toward a local-first personal agent. Writing and projects on LLM applications, local-first software, and agents.',
  ogImage: 'https://w1nterdec.github.io/og.svg',
  ogImageAlt: 'zhixing — building toward a local-first personal agent',
};

// schema.org Person, reused by the homepage, About, and article JSON-LD.
export const personJsonLd = {
  '@type': 'Person',
  '@id': `${identity.url}/about/#person`,
  name: identity.name,
  alternateName: identity.alternateName,
  url: `${identity.url}/about/`,
  email: `mailto:${contact.email}`,
  jobTitle: 'Indie developer',
  description: identity.description,
  knowsAbout: [
    'LLM applications',
    'Local-first software',
    'Personal agents',
    'LoRA/QLoRA fine-tuning',
    'Retrieval-augmented generation',
  ],
  sameAs: [contact.github],
};
