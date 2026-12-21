// Shared site data: projects, now, identity, contact.
// Theme slugs remain only so /themes/<slug>/ redirect stubs keep building.
export const contact = {
  github: 'https://github.com/w1nterdec',
  email: 'zhixing0810cz@gmail.com',
};

export const projects = [
  {
    name: 'guimian',
    selected: true,
    order: 2,
    url: 'https://github.com/w1nterdec/guimian',
    desc: 'A CBT-I sleep coach: local-first cognitive behavioral therapy for insomnia.',
    homeDesc: 'A self-built CBT-I sleep coach: sleep diary, sleep-window titration, and ISI tracking. Data lives in IndexedDB on the phone — no account, no server.',
    homeStatus: '2026 · Active',
    status: 'Actively iterating',
    statusKind: 'live',
    stack: 'Vanilla JS · Capacitor · Dexie (local storage)',
    detail:
      'A sleep coach I built for myself: sleep diary with sleep-efficiency (SE) scoring, sleep-window titration in 15-minute steps, ISI scale, red-flag screening, and reminders. All data lives in IndexedDB on the phone — no account, no server.',
  },
  {
    name: 'Lumen',
    selected: true,
    order: 1,
    url: 'https://github.com/w1nterdec/lumen',
    desc: 'A self-hosted backend unifying model access — third-party models via API, personal data on own infrastructure.',
    homeDesc: 'A self-hosted backend unifying model access — third-party models via API, personal data on own infrastructure. The long-term project everything else feeds into.',
    homeStatus: 'Phase 4 · Web v2.0',
    status: 'Phase 4 · Web v2.0',
    statusKind: 'wip',
    stack: 'FastAPI · React · Capacitor — self-hosted backend',
    detail:
      'A self-hosted backend unifying model access — third-party models via API, personal data on own infrastructure (Phase 4 · Web v2.0).'
  },
  {
    name: 'FortressLife',
    selected: true,
    order: 4,
    url: 'https://github.com/w1nterdec/FortressLife',
    desc: 'Offline-first healthy habit building, gentle gamified check-ins.',
    homeDesc: 'Healthy habits as a gentle game: one visible living thing that grows. Fully offline — no INTERNET permission, no account.',
    homeStatus: '2026 · Active',
    status: 'v4.0 forest UI',
    statusKind: 'wip',
    stack: 'Kotlin · Jetpack Compose · Zero-network gateway',
    detail:
      'Healthy habits as a gentle game: one visible living thing that grows (v4.0 forest UI, one tree per zone), instead of punitive check-ins. Built with Kotlin and Compose behind a zero-network gateway — no INTERNET permission, no account, data never leaves the device.',
  },
  {
    name: 'skills',
    selected: true,
    order: 5,
    url: 'https://github.com/w1nterdec/skills',
    desc: 'Reusable agent skills: closed-loop iteration, verification, and delivery discipline.',
    homeDesc: 'Reusable agent skills distilled from my own workflow: closed-loop iteration, verification, delivery discipline. Installable with one command.',
    homeStatus: '2026 · Published, MIT',
    status: 'Published · MIT',
    statusKind: 'live',
    stack: 'Agent Skills · Markdown',
    detail:
      'A small public library of agent skills distilled from my own workflow — closed-loop iteration, service verification, copyable-link delivery — installable with one command.',
  },
  {
    name: 'OpenNutriTracker fork',
    selected: false,
    order: 6,
    // TODO: link to the fork once it exists
    url: 'https://github.com/w1nterdec',
    desc: 'Purely local food database + multimodal AI recognition for nutrition analysis (in progress).',
    homeDesc: '',
    homeStatus: '',
    status: 'In progress',
    statusKind: 'planned',
    stack: 'Flutter · Local food database · Multimodal recognition',
    detail:
      'A fork of the open-source tracker: a purely local food database, where multimodal AI only identifies dishes and never reports nutrition numbers — all nutrition math happens locally.',
  },
  {
    name: 'techrag-lab',
    selected: true,
    order: 3,
    url: 'https://github.com/w1nterdec/techrag-lab',
    desc: 'Chinese technical-knowledge AI engineering: data, fine-tuning, RAG, evaluation.',
    homeDesc: 'My lab for Chinese technical-knowledge AI: data, LoRA/QLoRA fine-tuning, RAG, and evaluation run as reproducible experiments, not demos.',
    homeStatus: '2026 · Ongoing',
    status: 'Ongoing lab',
    statusKind: 'wip',
    stack: 'PyTorch · Hugging Face · LoRA/QLoRA · RAG',
    detail:
      'An engineering lab for Chinese technical knowledge: data engineering, LoRA/QLoRA fine-tuning, retrieval-augmented generation, and model evaluation, run as reproducible experiments rather than demos.',
  },
  {
    name: 'ai-master-decision',
    selected: false,
    order: 7,
    url: 'https://github.com/w1nterdec/ai-master-decision',
    desc: 'An evidence-based decision workbench for choosing AI master programs.',
    homeDesc: '',
    homeStatus: '',
    status: 'In progress',
    statusKind: 'planned',
    stack: 'Evidence tracking · Decision analysis',
    detail:
      'A workbench that turns graduate-school choice into an evidence problem: sources, criteria, and trade-offs tracked explicitly instead of decided by vibes.',
  },
];

// Homepage and llms.txt share this ordering. OpenNutriTracker fork and
// ai-master-decision are deliberately not Selected (selected: false above).
export const selectedProjects = projects
  .filter((p) => p.selected)
  .sort((a, b) => a.order - b.order);

export const themes = [{ slug: 'llm' }, { slug: 'local-first' }, { slug: 'agent' }, { slug: 'devlog' }];

// Now section: single source for the homepage. The heading month is
// generated from `updated`; edit both together when refreshing.
export const now = {
  updated: '2026-12-21',
  items: [
    { when: '—', text: 'Iterating guimian, the CBT-I sleep coach; reminders and scales under repair.' },
    { when: '—', text: 'Designing a purely local nutrition tool — AI names the dish, numbers stay local.' },
    { when: 'Ongoing', text: 'Studying LLM and deep-learning fundamentals, systematically and in the open.' },
  ],
};

// Site identity for SEO / sharing metadata (single source for Base.astro,
// JSON-LD, llms.txt). No school name, no X account — by the owner's choice.
export const identity = {
  name: 'zhixing',
  alternateName: 'w1nter',
  url: 'https://w1nterdec.github.io',
  vision: 'Junior in Information and Computing Science in Wuhan, building toward a personal agent.',
  description:
    'zhixing — junior in Information and Computing Science in Wuhan, building toward a personal agent. Writing and projects on LLM applications, local-first software, and agents.',
  ogImage: 'https://w1nterdec.github.io/og.svg',
  ogImageAlt: 'zhixing — junior in Information and Computing Science in Wuhan, building toward a personal agent',
};

// schema.org Person, reused by the homepage, About, and article JSON-LD.
export const personJsonLd = {
  '@type': 'Person',
  '@id': 'https://w1nterdec.github.io/#person',
  name: identity.name,
  alternateName: identity.alternateName,
  url: `${identity.url}/#profile`,
  email: `mailto:${contact.email}`,
  jobTitle: 'Junior in Information and Computing Science',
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
