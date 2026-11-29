/* =====================================================================
   PORTFOLIO: edit the CONFIG and CONTENT sections below, nothing else.
   All text here is PLACEHOLDER. Replace it with your own.
   ===================================================================== */

/* ---------- CONFIG ---------- */
const CONFIG = {
  // URL of your Express API, no trailing slash. Leave '' when the site and API share a domain.
  // Without a running API the contact form falls back to a clear error with your email address,
  // and the status panel shows "API not connected".
  apiUrl: '',
};

/* ---------- CONTENT: profile ---------- */
const PROFILE = {
  name: 'AAKASH WALJI',
  initials: 'AW',
  availability: { state: 'open', note: 'Open to new projects and select roles.' }, // 'open' | 'limited' | 'closed'
  links: {
    email: 'hello@example.com',
    github: 'https://github.com/your-handle',
    linkedin: 'https://www.linkedin.com/in/your-handle',
    booking: 'https://cal.com/your-handle',
  },
};

/* ---------- CONTENT: projects ---------- */
const CATEGORY_LABELS = { mern: 'Full-Stack MERN', ai: 'AI & Agents' };

// To add a project: copy an entry, change the fields, set placeholder to false.
// Only add an `outcome` if you can back it with a real number or quote.
const PROJECTS = [
  {
    slug: 'ledgerline',
    title: 'Ledgerline: invoicing & reconciliation',
    year: 2025,
    role: 'Lead engineer',
    category: 'mern',
    summary: 'A multi-user invoicing app that matches incoming payments to open invoices, so small agencies stop reconciling in spreadsheets.',
    problem: 'Agencies tracked invoices in one spreadsheet and bank exports in another. Partial payments, currency rounding and duplicate imports made month-end close slow and error-prone.',
    architecture: {
      overview: 'A React single-page app talks to a REST API on Express. Money-affecting operations run inside MongoDB transactions, and slow work (PDF rendering, reminder emails) is pushed to a separate worker process.',
      components: [
        { name: 'Web client', detail: 'React + TypeScript, form state validated with the same schemas the API uses.' },
        { name: 'API', detail: 'Express with schema-validated routes, idempotency keys on payment endpoints.' },
        { name: 'Ledger store', detail: 'MongoDB. Amounts stored as integer minor units; every change appends an audit entry.' },
        { name: 'Worker', detail: 'Node process consuming a job queue for PDFs and scheduled reminders.' },
      ],
    },
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Redis', 'Docker'],
    tradeoffs: [
      { decision: 'Integer minor units instead of decimals', reasoning: 'Removes floating-point drift entirely, at the cost of conversion helpers at the UI boundary.' },
      { decision: 'Append-only audit log in the same database', reasoning: 'Keeps writes transactional and the stack small. A separate log store can come later if volume demands it.' },
    ],
    reliability: [
      'Idempotency keys so a retried payment request cannot be applied twice',
      'Transactions around allocation of a payment to invoices',
      'Structured logs with request ids carried from the browser to the worker',
      'Contract tests that run the shared schemas against both client and server',
    ],
    links: { repo: 'https://github.com/your-handle/ledgerline' },
    placeholder: true,
  },
  {
    slug: 'dispatch',
    title: 'Dispatch: realtime job board',
    year: 2024,
    role: 'Full-stack engineer',
    category: 'mern',
    summary: 'A realtime board where dispatchers assign jobs to field technicians and everyone sees changes as they happen.',
    problem: 'Dispatchers coordinated by phone and group chat. Two people regularly assigned the same job, and nobody had a trustworthy view of who was where.',
    architecture: {
      overview: 'Express serves REST for reads and writes plus a WebSocket channel for change events. The client applies optimistic updates and reconciles with the server version when the event arrives.',
      components: [
        { name: 'Realtime gateway', detail: 'WebSocket server broadcasting job events scoped per team.' },
        { name: 'Job service', detail: 'Optimistic concurrency using a version field; conflicting edits return a clear 409.' },
        { name: 'Client state', detail: 'A small reducer keyed by job id, so UI state is a pure function of events.' },
      ],
    },
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'WebSockets'],
    tradeoffs: [
      { decision: 'Version-field concurrency over locks', reasoning: 'No lock leaks when a tab closes. The cost is handling conflicts in the UI instead of preventing them.' },
      { decision: 'Events plus refetch on reconnect', reasoning: 'Simpler than replaying a missed-event log, and good enough for the data size involved.' },
    ],
    reliability: [
      'Reconnect with backoff and a full state refetch after any gap',
      'Server is the source of truth: optimistic UI always reconciles',
      'Per-connection auth checked on every message, not only at connect time',
    ],
    links: { repo: 'https://github.com/your-handle/dispatch' },
    placeholder: true,
  },
  {
    slug: 'atlas-admin',
    title: 'Atlas Admin: multi-tenant console',
    year: 2024,
    role: 'Full-stack engineer',
    category: 'mern',
    summary: 'An admin console for a multi-tenant SaaS with role-based access control, tenant isolation and a searchable audit trail.',
    problem: 'Support staff needed to act on customer accounts without ever seeing another tenant’s data, and the company needed a record of who changed what.',
    architecture: {
      overview: 'Every request resolves a tenant and role in middleware. A Mongoose plugin injects the tenant filter into queries, so isolation does not depend on each developer remembering it.',
      components: [
        { name: 'Auth layer', detail: 'Short-lived access tokens, rotating refresh tokens, role checks as route-level middleware.' },
        { name: 'Tenant scoping', detail: 'Mongoose plugin adds the tenant to every query and refuses unscoped queries.' },
        { name: 'Audit trail', detail: 'Write-once records for sensitive actions, with actor, target and a before/after diff.' },
      ],
    },
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    tradeoffs: [
      { decision: 'Shared collections with a tenant field', reasoning: 'Cheaper to operate than a database per tenant. Isolation is enforced centrally and covered by tests.' },
    ],
    reliability: [
      'Tests that attempt cross-tenant reads for every resource and expect a failure',
      'Rate limiting and lockout on authentication endpoints',
      'Secrets loaded from validated environment variables; the app refuses to boot if one is missing',
    ],
    links: {},
    placeholder: true,
  },
  {
    slug: 'docsmith',
    title: 'Docsmith: RAG assistant for internal docs',
    year: 2025,
    role: 'AI / full-stack engineer',
    category: 'ai',
    summary: 'A question-answering assistant over a team’s internal documentation that cites its sources and says so when it does not know.',
    problem: 'Engineers lost time searching wikis and old threads. A plain chatbot invented answers, so the team did not trust it.',
    architecture: {
      overview: 'An ingestion pipeline chunks documents, embeds them and stores vectors alongside metadata in MongoDB. At query time, hybrid retrieval (vector plus keyword) feeds a reranked context window to the model, which must answer with citations or abstain.',
      components: [
        { name: 'Ingestion', detail: 'Structure-aware chunking, content hashing so unchanged documents are not re-embedded.' },
        { name: 'Retrieval', detail: 'Vector search combined with keyword search, then reranked; filters by space and permissions.' },
        { name: 'Answering', detail: 'Structured output requiring source ids; responses with no supporting source become “I could not find this”.' },
        { name: 'Eval harness', detail: 'A golden set of real questions run against every change to prompts, chunking or models.' },
      ],
    },
    stack: ['TypeScript', 'Node.js', 'MongoDB', 'Vector search', 'LLM API', 'React'],
    tradeoffs: [
      { decision: 'Abstain rather than guess', reasoning: 'Some answerable questions get declined. For internal docs, a wrong confident answer costs more than a miss.' },
      { decision: 'Vectors in the existing database', reasoning: 'One datastore to run and back up. A dedicated vector database is a later option if scale requires it.' },
    ],
    reliability: [
      'Retrieval permissions applied before generation, so the model never sees documents the user cannot open',
      'Timeouts, retries with backoff and a fallback message when the model provider is unavailable',
      'Per-request token budget and logging of retrieval hits for debugging bad answers',
      'Regression evals gate prompt and chunking changes',
    ],
    links: { repo: 'https://github.com/your-handle/docsmith' },
    placeholder: true,
  },
  {
    slug: 'triage',
    title: 'Triage: agentic support workflow',
    year: 2025,
    role: 'AI / full-stack engineer',
    category: 'ai',
    summary: 'A tool-using agent that classifies support tickets, drafts replies and prepares refunds, with a human approving anything that changes money.',
    problem: 'Support agents spent most of their time on repetitive lookups across three internal systems before they could even start writing a reply.',
    architecture: {
      overview: 'A bounded agent loop calls a small set of typed tools (order lookup, policy search, draft reply, propose refund). Run state is persisted after every step, so a run can pause for approval and resume later.',
      components: [
        { name: 'Agent loop', detail: 'Maximum step count, per-tool timeouts, and a typed schema for every tool input and output.' },
        { name: 'Approval gate', detail: 'Actions with side effects are queued as proposals. Nothing executes until a person approves.' },
        { name: 'Run store', detail: 'Every step, tool call and result saved in MongoDB for replay and audit.' },
      ],
    },
    stack: ['TypeScript', 'Node.js', 'Express', 'MongoDB', 'LLM API', 'React'],
    tradeoffs: [
      { decision: 'Human approval for side effects', reasoning: 'Slower than full automation, but it removes the highest-risk failure mode and builds trust to loosen the limits later.' },
      { decision: 'Few narrow tools instead of one general one', reasoning: 'Easier to validate, test and permission. The agent can do less, and what it does is predictable.' },
    ],
    reliability: [
      'Hard cap on steps and spend per run',
      'Tool inputs validated before execution, not trusted from model output',
      'Idempotent side effects so a resumed run cannot repeat an action',
      'Full run traces available for review when a result looks wrong',
    ],
    links: {},
    placeholder: true,
  },
  {
    slug: 'evalkit',
    title: 'Evalkit: regression evals for LLM features',
    year: 2025,
    role: 'AI engineer',
    category: 'ai',
    summary: 'A small framework that runs golden datasets against LLM features in CI and reports what changed, so prompt edits stop being guesswork.',
    problem: 'Prompt and model changes were judged by trying a few examples by hand. Regressions were discovered by users, weeks later.',
    architecture: {
      overview: 'Test cases live in version control as data. A runner executes them against the current prompt and model, applies deterministic checks first, then a rubric-based model grader for the fuzzy cases, and writes a diff against the last accepted run.',
      components: [
        { name: 'Datasets', detail: 'JSON test cases with inputs, expected properties and tags, reviewed like code.' },
        { name: 'Graders', detail: 'Exact and schema checks where possible; model-graded rubrics only where needed, and spot-checked by hand.' },
        { name: 'Reports', detail: 'Per-case diffs against the baseline, surfaced as a CI comment on the pull request.' },
      ],
    },
    stack: ['TypeScript', 'Node.js', 'LLM API', 'GitHub Actions'],
    tradeoffs: [
      { decision: 'Deterministic checks before model graders', reasoning: 'Cheaper, faster and reproducible. Model graders are noisy, so they only cover what rules cannot.' },
    ],
    reliability: [
      'Pinned model versions and recorded settings per run so results are comparable',
      'Repeated runs on flaky cases to separate real regressions from noise',
      'Spend limits on CI runs',
    ],
    links: { repo: 'https://github.com/your-handle/evalkit' },
    placeholder: true,
  },
];

/* ---------- CONTENT: capabilities ---------- */
const CAPABILITY_GROUPS = [
  {
    id: 'fullstack',
    title: 'Full-stack engineering',
    blurb: 'The foundations: interfaces people can use and services other engineers can maintain.',
    items: [
      { name: 'React & TypeScript', detail: 'Typed component APIs, state kept close to where it is used, keyboard and screen-reader behaviour checked early.' },
      { name: 'Node.js & Express', detail: 'Thin route handlers, schema-validated boundaries, one place for error handling.' },
      { name: 'MongoDB', detail: 'Schemas shaped around access patterns, compound indexes, aggregation pipelines, transactions where money or inventory is involved.' },
      { name: 'APIs & contracts', detail: 'REST with shared validation schemas between client and server, so the two cannot drift apart.' },
      { name: 'Auth & security', detail: 'Session and token auth, role-based access, rate limiting, input validation, careful secrets handling.' },
      { name: 'Caching & observability', detail: 'Caching where measurements justify it, structured logs, health checks and request ids across services.' },
    ],
  },
  {
    id: 'ai',
    title: 'Applied AI',
    blurb: 'Using models as one dependable component of a product, not as the product.',
    items: [
      { name: 'LLM orchestration', detail: 'Provider-agnostic wrappers, structured outputs, timeouts, retries and spend limits around every model call.' },
      { name: 'Embeddings & vector search', detail: 'Chunking strategy, hybrid retrieval, reranking, and keeping the index in sync with the source of truth.' },
      { name: 'Evals & guardrails', detail: 'Golden datasets run in CI, output validation, permission checks before retrieval, defences against prompt injection.' },
      { name: 'Agentic workflows', detail: 'Bounded tool-calling loops, human approval for side effects, persisted state so runs can pause and resume.' },
      { name: 'AI-assisted development', detail: 'Coding agents used with tests as the contract; every generated diff is read and reviewed like any other.' },
    ],
  },
];
const TOOLBOX = ['Vite', 'Vitest', 'Playwright', 'Docker', 'GitHub Actions', 'Redis', 'Zod', 'Pino'];

/* ---------- CONTENT: principles ---------- */
const PRINCIPLES = [
  { title: 'Clean APIs', body: 'Small, consistent endpoints with validated input and typed responses. The contract is written once and shared by client and server.' },
  { title: 'Predictable state', body: 'Server state and UI state are kept apart. UI state is derived from a small set of events, so a bug can be reproduced rather than guessed at.' },
  { title: 'Errors are a feature', body: 'Every failure path has a defined behaviour: a clear message for the user, a useful log line for me, and a recovery step where one exists.' },
  { title: 'Secure by default', body: 'Validate at the boundary, rate limit write paths, store the least data possible, and fail to start if configuration is missing.' },
  { title: 'Practical AI', body: 'Start from the user’s task, not the model. Measure with evals, keep a human in the loop for anything irreversible, and say “I don’t know” when the system does not.' },
];

/* =====================================================================
   APPLICATION CODE: no need to edit below this line
   ===================================================================== */
(function () {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /** Tiny safe element builder: text goes in as textContent, never as HTML. */
  function h(tag, props, ...children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(props || {})) {
      if (value == null || value === false) continue;
      if (key === 'class') node.className = value;
      else if (key === 'text') node.textContent = value;
      else if (key.startsWith('on')) node.addEventListener(key.slice(2), value);
      else node.setAttribute(key, value === true ? '' : value);
    }
    for (const child of children.flat()) {
      if (child == null || child === false) continue;
      node.append(child.nodeType ? child : document.createTextNode(String(child)));
    }
    return node;
  }
  const chips = (items, cls) => h('ul', { class: 'chips mono', 'aria-label': 'Stack' }, items.map((t) => h('li', { text: t })));

  /* ---------- Profile bindings ---------- */
  function applyProfile() {
    document.querySelectorAll('[data-profile="name"]').forEach((n) => (n.textContent = PROFILE.name));
    document.querySelectorAll('[data-profile="initials"]').forEach((n) => (n.textContent = PROFILE.initials));
    document.querySelectorAll('[data-link="booking"]').forEach((a) => (a.href = PROFILE.links.booking));
    const { email, github, linkedin, booking } = PROFILE.links;
    const e = $('#l-email'); e.href = `mailto:${email}`; e.textContent = email;
    const g = $('#l-github'); g.href = github; g.append(github.replace('https://', ''), h('span', { class: 'visually-hidden', text: ' (opens in a new tab)' }));
    const l = $('#l-linkedin'); l.href = linkedin; l.append(linkedin.replace('https://www.', ''), h('span', { class: 'visually-hidden', text: ' (opens in a new tab)' }));
    const b = $('#l-booking'); b.href = booking; b.append(h('span', { class: 'visually-hidden', text: ' (opens in a new tab)' }));
    $('#year').textContent = new Date().getFullYear();
    $('#status-note').textContent = PROFILE.availability.note;
    const labels = { open: 'Available', limited: 'Limited availability', closed: 'Not taking work' };
    const avail = $('#st-avail');
    avail.textContent = labels[PROFILE.availability.state] || labels.open;
    avail.classList.toggle('ok', PROFILE.availability.state === 'open');
  }

  /* ---------- Theme ---------- */
  function initTheme() {
    const btn = $('#theme-toggle');
    const icon = $('#theme-icon');
    const SUN = 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4';
    const MOON = 'M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z';
    const current = () => {
      const t = document.documentElement.dataset.theme;
      if (t === 'light' || t === 'dark') return t;
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    };
    const paint = () => {
      const dark = current() === 'dark';
      icon.setAttribute('d', dark ? SUN : MOON);
      btn.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} theme`);
    };
    btn.addEventListener('click', () => {
      const next = current() === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch (e) { /* storage unavailable: choice still applies this visit */ }
      paint();
    });
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', paint);
    paint();
  }

  /* ---------- Mobile menu ---------- */
  function initMenu() {
    const menu = $('#menu');
    menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => (menu.open = false)));
  }

  /* ---------- Scroll reveal ---------- */
  function initReveal() {
    const els = document.querySelectorAll('.reveal');
    if (reduceMotion || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
      }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    els.forEach((el) => io.observe(el));
  }

  /* ---------- Work: filters + cards + dialog ---------- */
  let filter = 'all';
  let lastTrigger = null;

  function renderFilters() {
    const defs = [
      { id: 'all', label: 'All', count: PROJECTS.length },
      { id: 'mern', label: CATEGORY_LABELS.mern, count: PROJECTS.filter((p) => p.category === 'mern').length },
      { id: 'ai', label: CATEGORY_LABELS.ai, count: PROJECTS.filter((p) => p.category === 'ai').length },
    ];
    const wrap = $('#filters');
    wrap.replaceChildren(
      ...defs.map((d) =>
        h('button', {
          type: 'button', class: 'filter', 'aria-pressed': String(filter === d.id), 'data-filter': d.id,
          onclick: () => { filter = d.id; renderFilters(); renderCards(); },
        }, d.label, h('span', { class: 'filter__count', text: String(d.count) })),
      ),
    );
  }

  function renderCards() {
    const list = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
    $('#filter-status').textContent = `Showing ${list.length} of ${PROJECTS.length}`;
    $('#cards').replaceChildren(
      ...list.map((p, i) =>
        h('li', null,
          h('article', { class: 'card' },
            h('p', { class: 'card__meta mono' },
              h('span', { text: String(i + 1).padStart(2, '0') }), h('span', { 'aria-hidden': 'true', text: '·' }),
              h('span', { text: CATEGORY_LABELS[p.category] }), h('span', { 'aria-hidden': 'true', text: '·' }),
              h('span', { text: String(p.year) })),
            h('h3', { class: 'card__title' },
              h('button', { type: 'button', class: 'card__trigger', 'aria-haspopup': 'dialog', 'data-slug': p.slug, onclick: (e) => openProject(p.slug, e.currentTarget), text: p.title })),
            h('p', { class: 'card__summary', text: p.summary }),
            chips(p.stack.slice(0, 5)),
            h('div', { class: 'card__foot' },
              p.placeholder ? h('span', { class: 'badge mono', text: 'Sample' }) : h('span'),
              h('span', { class: 'card__more mono', 'aria-hidden': 'true', text: 'Read case study →' })),
          )),
      ),
    );
  }

  const dialog = () => $('#project-dialog');

  function buildDialog(p) {
    const closeBtn = h('button', { type: 'button', class: 'btn btn--ghost', onclick: () => dialog().close() }, 'Close', h('span', { class: 'visually-hidden', text: ' case study' }));
    closeBtn.style.minHeight = '2.5rem';
    closeBtn.style.paddingInline = 'var(--space-4)';

    const block = (id, title, ...content) =>
      h('section', { class: 'block', 'aria-labelledby': id }, h('h3', { id, text: title }), ...content);

    const external = (href, label) =>
      h('a', { href, target: '_blank', rel: 'noopener noreferrer' }, label, h('span', { class: 'visually-hidden', text: ' (opens in a new tab)' }), ' ↗');

    return [
      h('div', { class: 'dialog__bar' },
        h('p', { class: 'dialog__meta mono', text: `${CATEGORY_LABELS[p.category]} · ${p.year} · ${p.role}` }), closeBtn),
      h('h2', { id: 'project-title', class: 'dialog__title', text: p.title }),
      p.placeholder ? h('p', { class: 'dialog__notice mono', text: 'Sample project. Replace it in script.js.' }) : null,
      h('p', { class: 'dialog__lede', text: p.summary }),
      block('pm-problem', 'Problem', h('p', { text: p.problem })),
      block('pm-arch', 'Architecture',
        h('p', { text: p.architecture.overview }),
        h('dl', { class: 'defs' }, p.architecture.components.map((c) => h('div', null, h('dt', { text: c.name }), h('dd', { text: c.detail }))))),
      block('pm-stack', 'Stack', h('ul', { class: 'chips mono' }, p.stack.map((t) => h('li', { text: t })))),
      block('pm-trade', 'Trade-offs',
        h('dl', { class: 'defs' }, p.tradeoffs.map((t) => h('div', null, h('dt', { text: t.decision }), h('dd', { text: t.reasoning }))))),
      block('pm-rel', 'Reliability measures', h('ul', { class: 'bullets' }, p.reliability.map((r) => h('li', { text: r })))),
      p.outcome ? block('pm-out', 'Outcome', h('p', { text: p.outcome })) : null,
      p.links.live || p.links.repo
        ? h('div', { class: 'dialog__links' }, p.links.live ? external(p.links.live, 'Live site') : null, p.links.repo ? external(p.links.repo, 'Source code') : null)
        : null,
    ];
  }

  function showProject(slug) {
    const p = PROJECTS.find((x) => x.slug === slug);
    if (!p) return false;
    $('#dialog-panel').replaceChildren(...buildDialog(p).filter(Boolean));
    if (!dialog().open) dialog().showModal();
    dialog().scrollTop = 0;
    return true;
  }

  function openProject(slug, trigger) {
    lastTrigger = trigger || null;
    if (!showProject(slug)) return;
    const url = new URL(location.href);
    url.searchParams.set('project', slug);
    history.pushState({ project: slug }, '', url);
  }

  function initDialog() {
    const d = dialog();
    // Backdrop click: the <dialog> itself is the target (the panel fills the rest).
    d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
    // Fires for Esc, the Close button and backdrop clicks alike.
    d.addEventListener('close', () => {
      const url = new URL(location.href);
      if (url.searchParams.has('project')) {
        if (history.state && history.state.project) history.back(); // we pushed this entry, so pop it
        else { url.searchParams.delete('project'); history.replaceState(null, '', url); }
      }
      if (lastTrigger) { lastTrigger.focus(); lastTrigger = null; }
    });
    window.addEventListener('popstate', () => {
      const slug = new URL(location.href).searchParams.get('project');
      if (slug) showProject(slug);
      else if (d.open) { lastTrigger = lastTrigger; d.close(); }
    });
    // Linked directly to a case study.
    const initial = new URL(location.href).searchParams.get('project');
    if (initial) showProject(initial);
  }

  /* ---------- Capabilities + principles ---------- */
  function renderCapabilities() {
    $('#cap-groups').replaceChildren(
      ...CAPABILITY_GROUPS.map((g) =>
        h('div', { class: 'reveal' },
          h('section', { class: 'cap-group', 'aria-labelledby': `cap-${g.id}` },
            h('h3', { id: `cap-${g.id}`, text: g.title }),
            h('p', { class: 'cap-group__blurb', text: g.blurb }),
            h('dl', { class: 'cap-list' }, g.items.map((i) => h('div', null, h('dt', { text: i.name }), h('dd', { text: i.detail })))))),
      ),
    );
    $('#toolbox').replaceChildren(...TOOLBOX.map((t) => h('li', { text: t })));
  }

  function renderPrinciples() {
    $('#principles').replaceChildren(
      ...PRINCIPLES.map((p, i) =>
        h('li', { class: 'reveal' },
          h('div', { class: 'principle' },
            h('span', { class: 'principle__num mono', 'aria-hidden': 'true', text: String(i + 1).padStart(2, '0') }),
            h('div', null, h('h3', { text: p.title }), h('p', { text: p.body })))),
      ),
    );
  }

  /* ---------- Status panel (calls the Express /api/health endpoint) ---------- */
  function initStatus() {
    const dot = $('#status-dot'), summary = $('#status-summary');
    const set = (tone, text) => { dot.dataset.tone = tone; summary.textContent = text; summary.style.color = tone === 'down' ? 'var(--danger)' : ''; };

    function fmtUptime(s) {
      const d = Math.floor(s / 86400), hr = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60);
      return d > 0 ? `${d}d ${hr}h` : hr > 0 ? `${hr}h ${m}m` : `${m}m`;
    }

    async function check() {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 5000);
      try {
        const res = await fetch(`${CONFIG.apiUrl}/api/health`, { headers: { Accept: 'application/json' }, signal: controller.signal });
        const data = await res.json();
        if (!data || typeof data.status !== 'string') throw new Error('bad body');
        const ok = data.status === 'ok';
        set(ok ? 'ok' : 'warn', ok ? 'All systems operational' : 'Degraded: database unavailable');
        $('#st-api').textContent = 'up';
        $('#st-db').textContent = data.db;
        $('#st-up').textContent = fmtUptime(data.uptimeSeconds);
      } catch (e) {
        set('down', 'API not connected');
        $('#st-api').textContent = 'down';
        $('#st-db').textContent = '…';
        $('#st-up').textContent = '…';
      } finally {
        clearTimeout(timer);
        $('#st-time').textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      }
    }

    check();
    setInterval(() => { if (document.visibilityState === 'visible') check(); }, 30000);
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') check(); });
  }

  /* ---------- Contact form ---------- */
  function initForm() {
    const LIMITS = { nameMin: 2, nameMax: 80, emailMax: 120, messageMin: 20, messageMax: 2000 };
    const form = $('#contact-form');
    const alertBox = $('#form-alert');
    const success = $('#form-success');
    const submitBtn = $('#submit-btn');
    const fields = ['name', 'email', 'message'];
    let busy = false;

    // Mirrors the server-side rules (packages/shared/src/contact.ts in the full project).
    function validate(v) {
      const errors = {};
      if (v.name.length < LIMITS.nameMin) errors.name = 'Please enter your name.';
      else if (v.name.length > LIMITS.nameMax) errors.name = `Keep your name under ${LIMITS.nameMax} characters.`;
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) errors.email = 'Enter a valid email address so I can reply.';
      else if (v.email.length > LIMITS.emailMax) errors.email = 'That email address is too long.';
      if (v.message.length < LIMITS.messageMin) errors.message = `A little more detail helps: at least ${LIMITS.messageMin} characters.`;
      else if (v.message.length > LIMITS.messageMax) errors.message = `Keep your message under ${LIMITS.messageMax} characters.`;
      return errors;
    }

    function showErrors(errors) {
      let first = null;
      for (const f of fields) {
        const input = $(`#cf-${f}`), msg = $(`#cf-${f}-error`);
        const text = errors[f];
        msg.hidden = !text;
        msg.textContent = text || '';
        if (text) {
          input.setAttribute('aria-invalid', 'true');
          const hint = f === 'message' ? ' cf-message-hint' : '';
          input.setAttribute('aria-describedby', `cf-${f}-error${hint}`);
          first = first || input;
        } else {
          input.removeAttribute('aria-invalid');
          if (f === 'message') input.setAttribute('aria-describedby', 'cf-message-hint');
          else input.removeAttribute('aria-describedby');
        }
      }
      if (first) first.focus();
    }

    function showAlert(text) {
      alertBox.replaceChildren(
        h('p', { text }),
        h('p', null, 'You can also email me at ', h('a', { href: `mailto:${PROFILE.links.email}`, text: PROFILE.links.email }), '.'),
      );
      alertBox.hidden = false;
    }

    function describe(code, retryAfter) {
      switch (code) {
        case 'RATE_LIMITED': {
          const min = retryAfter ? Math.max(1, Math.ceil(retryAfter / 60)) : null;
          return min ? `You have sent several messages in a short time. Please try again in about ${min} minute${min === 1 ? '' : 's'}.` : 'You have sent several messages in a short time. Please try again later.';
        }
        case 'NETWORK': case 'TIMEOUT': return 'Could not reach the server. Check your connection and try again.';
        case 'SERVICE_UNAVAILABLE': return 'Messages are temporarily unavailable.';
        case 'VALIDATION_ERROR': return 'Please check the highlighted fields.';
        default: return 'Something went wrong on my side. Please try again shortly.';
      }
    }

    async function send(payload) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 10000);
      let res;
      try {
        res = await fetch(`${CONFIG.apiUrl}/api/contact`, {
          method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload), signal: controller.signal,
        });
      } catch (e) {
        throw { code: e && e.name === 'AbortError' ? 'TIMEOUT' : 'NETWORK' };
      } finally { clearTimeout(timer); }
      const body = await res.json().catch(() => null);
      if (res.ok && body && body.ok) return body;
      if (body && body.error) throw { code: body.error.code, fields: body.error.fields, retryAfter: body.error.retryAfterSeconds };
      throw { code: 'INTERNAL_ERROR' };
    }

    $('#cf-message').addEventListener('input', (e) => { $('#cf-message-hint').textContent = `${e.target.value.length} / ${LIMITS.messageMax}`; });
    fields.forEach((f) => $(`#cf-${f}`).addEventListener('input', () => {
      const msg = $(`#cf-${f}-error`);
      if (!msg.hidden) { msg.hidden = true; $(`#cf-${f}`).removeAttribute('aria-invalid'); }
    }));

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (busy) return;
      const data = new FormData(form);
      const values = {
        name: String(data.get('name') || '').trim(),
        email: String(data.get('email') || '').trim().toLowerCase(),
        topic: String(data.get('topic') || 'project'),
        message: String(data.get('message') || '').trim(),
        website: String(data.get('website') || ''),
      };
      alertBox.hidden = true;
      const errors = validate(values);
      if (Object.keys(errors).length) { showErrors(errors); return; }
      showErrors({});

      busy = true;
      submitBtn.disabled = true;
      submitBtn.setAttribute('aria-busy', 'true');
      submitBtn.textContent = 'Sending…';
      try {
        await send(values);
        form.reset();
        $('#cf-message-hint').textContent = `0 / ${LIMITS.messageMax}`;
        form.hidden = true;
        success.hidden = false;
        success.focus();
      } catch (err) {
        if (err.fields) showErrors(err.fields);
        showAlert(describe(err.code, err.retryAfter));
      } finally {
        busy = false;
        submitBtn.disabled = false;
        submitBtn.removeAttribute('aria-busy');
        submitBtn.textContent = 'Send message';
      }
    });

    $('#send-another').addEventListener('click', () => { success.hidden = true; form.hidden = false; $('#cf-name').focus(); });
  }

  /* ---------- Hero: interactive dot field ---------- */
  // A canvas dot grid that reacts to the pointer anywhere over the hero: nearby dots swell,
  // drift away from the cursor and pick up the accent colour, easing back when it leaves.
  // Static (no animation, no listeners) for reduced-motion users; paused while off-screen.
  function initHeroFx() {
    const hero = $('#top');
    const wrap = $('.hero__grid');
    const canvas = $('#hero-fx');
    const ctx = canvas && canvas.getContext('2d');
    if (!hero || !wrap || !ctx) return;
    wrap.classList.add('has-canvas');

    const SPACING = 28;     // matches the original dot pattern
    const BASE_R = 1;       // resting dot radius (px)
    const RADIUS = 170;     // pointer influence radius (px)
    const LIFT = 2.2;       // extra radius at the pointer (px)
    const PUSH = 7;         // how far dots drift away from the pointer (px)
    const EASE = 0.14;      // pointer smoothing (0–1, higher = snappier)

    let w = 0, h = 0, dpr = 1;
    let rule = '#d9d5cb', accent = '#1f5f4a';
    const target = { x: -9999, y: -9999, on: 0 };   // where the pointer is / whether it is over the hero
    const cur = { x: -9999, y: -9999, s: 0 };       // smoothed pointer position and strength (0–1)
    let raf = 0, visible = true;

    const readColors = () => {
      const cs = getComputedStyle(document.documentElement);
      rule = cs.getPropertyValue('--rule').trim() || rule;
      accent = cs.getPropertyValue('--accent').trim() || accent;
    };

    function resize() {
      const r = wrap.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, Math.round(r.width));
      h = Math.max(1, Math.round(r.height));
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      const active = cur.s > 0.01;
      const cols = Math.ceil(w / SPACING) + 1;
      const rows = Math.ceil(h / SPACING) + 1;
      const offset = SPACING / 2;

      // Pass 1: resting dots, drawn in one path for speed.
      ctx.fillStyle = rule;
      ctx.beginPath();
      const hot = [];
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const x = i * SPACING + offset, y = j * SPACING + offset;
          if (active) {
            const dx = x - cur.x, dy = y - cur.y;
            const d = Math.hypot(dx, dy);
            if (d < RADIUS) {
              const t = 1 - d / RADIUS;
              const e = t * t * (3 - 2 * t) * cur.s;   // smoothstep falloff, scaled by pointer strength
              if (e > 0.02) { hot.push(x, y, dx, dy, d, e); continue; }
            }
          }
          ctx.moveTo(x + BASE_R, y);
          ctx.arc(x, y, BASE_R, 0, Math.PI * 2);
        }
      }
      ctx.fill();

      // Pass 2: dots near the pointer, lifted and tinted.
      if (hot.length) {
        ctx.fillStyle = accent;
        for (let k = 0; k < hot.length; k += 6) {
          const x = hot[k], y = hot[k + 1], dx = hot[k + 2], dy = hot[k + 3], d = hot[k + 4] || 1, e = hot[k + 5];
          const px = x + (dx / d) * PUSH * e;
          const py = y + (dy / d) * PUSH * e;
          const r = BASE_R + LIFT * e;
          // Fading rule-coloured base so the dot does not pop in abruptly.
          ctx.globalAlpha = 1 - e;
          ctx.fillStyle = rule;
          ctx.beginPath(); ctx.arc(px, py, BASE_R, 0, Math.PI * 2); ctx.fill();
          ctx.globalAlpha = Math.min(1, 0.25 + e * 0.9);
          ctx.fillStyle = accent;
          ctx.beginPath(); ctx.arc(px, py, r, 0, Math.PI * 2); ctx.fill();
        }
        ctx.globalAlpha = 1;
      }
    }

    function tick() {
      raf = 0;
      cur.x += (target.x - cur.x) * EASE;
      cur.y += (target.y - cur.y) * EASE;
      cur.s += (target.on - cur.s) * 0.12;
      draw();
      // Keep animating until the effect has fully eased out.
      if (visible && (target.on || cur.s > 0.01)) raf = requestAnimationFrame(tick);
    }
    const wake = () => { if (!raf && visible) raf = requestAnimationFrame(tick); };

    const setTarget = (e) => {
      const r = wrap.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      // First touch of the hero: start at the pointer so dots do not sweep in from off-screen.
      if (cur.s < 0.01) { cur.x = x; cur.y = y; }
      target.x = x; target.y = y; target.on = 1;
      wake();
    };

    readColors();
    resize();
    new ResizeObserver(resize).observe(wrap);

    // Re-read colours when the theme changes (manual toggle or OS setting).
    new MutationObserver(() => { readColors(); draw(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { readColors(); draw(); });

    if (reduceMotion) return; // static dots only

    hero.addEventListener('pointermove', setTarget, { passive: true });
    hero.addEventListener('pointerdown', setTarget, { passive: true });
    hero.addEventListener('pointerleave', () => { target.on = 0; wake(); });
    hero.addEventListener('pointercancel', () => { target.on = 0; wake(); });

    // Stop all work while the hero is scrolled out of view.
    new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (!visible) { target.on = 0; cur.s = 0; draw(); } else wake();
    }).observe(hero);
  }

  /* ---------- Boot ---------- */
  applyProfile();
  initHeroFx();
  initTheme();
  initMenu();
  renderFilters();
  renderCards();
  renderCapabilities();
  renderPrinciples();
  initReveal();
  initDialog();
  initStatus();
  initForm();
})();
