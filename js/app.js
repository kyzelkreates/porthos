// 4P3X Verse™ Portfolio — App Logic
// Created by Kyzel Kreates™ | Ciaran Matthew Kelly

/* ─── INTERSECTION OBSERVER ─── */
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

function observeReveal() {
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

/* ─── NAV TOGGLE ─── */
const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('.site-nav');
navToggle?.addEventListener('click', () => {
  const open = siteNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(open));
});

// Close nav on link click
siteNav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  siteNav.classList.remove('open');
  navToggle?.setAttribute('aria-expanded', 'false');
}));

// Sticky header shadow on scroll
const header = document.querySelector('.site-header');
window.addEventListener('scroll', () => {
  header?.classList.toggle('scrolled', window.scrollY > 10);
}, { passive: true });

/* ─── PROJECT GRID ─── */
function buildProjectGrid() {
  const grid = document.getElementById('project-grid');
  if (!grid) return;

  const screenshotMap = {
    base: null,
    careerlink: null,
    therapylink: null,
    bigv1: null,
    responselink: null,
    bigv1v1: null
  };

  grid.innerHTML = window.PORTFOLIO_PROJECTS.map(p => {
    const tags = p.tags.map(t => `<span class="tag">${t}</span>`).join('');
    const proves = p.proves.map(pr => `<div class="prove-item">${pr}</div>`).join('');
    const safety = p.safety ? `<div class="safety-note"><strong>⚠️ Advisory notice:</strong> ${p.safety}</div>` : '';
    const githubBtn = p.github ? `<a class="mini-btn github" href="${p.github}" target="_blank" rel="noreferrer">⌥ GitHub</a>` : '';

    const shotContent = `
      <div class="shot-pending">
        <div class="shot-pending-icon">${p.sectorIcon}</div>
        <div class="shot-pending-text">Live Demo</div>
      </div>
      <div class="shot-glow"></div>`;

    return `
    <article class="project-card reveal" id="card-${p.id}">
      <div class="shot-frame" role="img" aria-label="${p.screenshotAlt}">
        ${shotContent}
        <div class="shot-badge">
          <span class="badge live">Live Demo</span>
          ${p.aiLayer ? '<span class="badge ai">AI Layer</span>' : ''}
        </div>
      </div>
      <div class="project-body">
        <p class="project-sector">${p.sectorIcon} ${p.sector}</p>
        <h3>${p.name}</h3>
        <p class="project-branding">${p.branding}</p>
        <p class="project-desc">${p.desc}</p>
        <div>
          <p class="proves-label">What it proves:</p>
          <div class="proves-list">${proves}</div>
        </div>
        <div class="role-grid">
          <div class="role-item"><strong>Dashboard</strong>${p.dashboardRole}</div>
          <div class="role-item"><strong>PWA</strong>${p.pwaRole}</div>
          <div class="role-item"><strong>AI layer</strong>${p.aiRole}</div>
          <div class="role-item"><strong>Demo → Live</strong>${p.demoLive}</div>
        </div>
        <div class="tag-row">${tags}</div>
        ${safety}
        <div class="project-links">
          <a class="mini-btn" href="${p.url}" target="_blank" rel="noreferrer">↗ Open live project</a>
          ${githubBtn}
          <button class="mini-btn" onclick="askAboutProject('${p.id}')">Ask AI about this ↗</button>
        </div>
      </div>
    </article>`;
  }).join('');

  observeReveal();
}

/* ─── CASE STUDIES ─── */
function buildCaseStudies() {
  const grid = document.getElementById('case-grid');
  if (!grid) return;

  grid.innerHTML = window.PORTFOLIO_PROJECTS.map(p => {
    const proves = p.proves.map(pr => `<div class="case-prove">${pr}</div>`).join('');
    const safety = p.safety ? `<div class="safety-note" style="margin-top:12px"><strong>⚠️</strong> ${p.safety}</div>` : '';
    const githubBtn = p.github ? `<a class="mini-btn github" href="${p.github}" target="_blank" rel="noreferrer">⌥ GitHub</a>` : '';

    return `
    <article class="case-card reveal">
      <p class="case-sector-label">${p.sectorIcon} ${p.sector}</p>
      <h3>${p.name}</h3>
      <div class="case-meta">
        <div class="case-meta-item"><strong>Live URL</strong><span><a href="${p.url}" target="_blank" rel="noreferrer" style="color:var(--cyan)">${p.url.replace('https://','')}</a></span></div>
        <div class="case-meta-item"><strong>Demo → Live</strong><span>Backend-ready pathway</span></div>
        <div class="case-meta-item"><strong>Dashboard</strong><span>${p.dashboardRole}</span></div>
        <div class="case-meta-item"><strong>PWA</strong><span>${p.pwaRole}</span></div>
      </div>
      <p class="case-desc">${p.desc}</p>
      <div class="case-meta">
        <div class="case-meta-item"><strong>AI role</strong><span>${p.aiRole}</span></div>
        <div class="case-meta-item"><strong>Backend path</strong><span>${p.demoLive}</span></div>
      </div>
      <p class="proves-label" style="margin-bottom:8px">What it proves:</p>
      <div class="case-proves">${proves}</div>
      ${safety}
      <div class="project-links case-link" style="margin-top:20px">
        <a class="mini-btn" href="${p.url}" target="_blank" rel="noreferrer">↗ Open live project</a>
        ${githubBtn}
      </div>
    </article>`;
  }).join('');

  observeReveal();
}

/* ─── SKILLS GRID ─── */
function buildSkillsGrid() {
  const grid = document.getElementById('skill-grid');
  if (!grid) return;

  grid.innerHTML = window.PORTFOLIO_SKILLS.map(s => `
    <article class="skill-card reveal">
      <span class="skill-icon">${s.icon}</span>
      <strong>${s.name}</strong>
      <p>${s.desc}</p>
    </article>
  `).join('');

  observeReveal();
}

/* ─── VARIANTS SECTION ─── */
let activeCategory = 'All';

function buildVariantsGrid(filterCat) {
  const grid = document.getElementById('variants-grid');
  if (!grid) return;

  const filtered = filterCat === 'All'
    ? window.PORTFOLIO_VARIANTS
    : window.PORTFOLIO_VARIANTS.filter(v => v.category === filterCat);

  grid.innerHTML = filtered.map(v => {
    const statusBadge = v.status === 'existing'
      ? '<span class="badge existing">Existing Direction</span>'
      : '<span class="badge possible">Possible Variant</span>';

    return `
    <article class="variant-card reveal" data-status="${v.status}" data-category="${v.category}">
      <span class="variant-num">#${v.id}</span>
      <div class="variant-name">${v.name}</div>
      <div class="variant-sector-label">${v.sector}</div>
      <div class="variant-desc">${v.desc}</div>
      <div class="variant-roles">
        <div class="variant-role"><strong>Dash:</strong> ${v.dashboard}</div>
        <div class="variant-role"><strong>PWA:</strong> ${v.pwa}</div>
        <div class="variant-role"><strong>AI:</strong> ${v.ai}</div>
        <div class="variant-role"><strong>Path:</strong> ${v.demo}</div>
      </div>
      <div class="variant-badges">
        ${statusBadge}
        <span class="badge backend">Backend Ready</span>
        <span class="badge ai">AI-Assisted</span>
      </div>
    </article>`;
  }).join('');

  observeReveal();
}

function buildCategoryTabs() {
  const tabs = document.getElementById('category-tabs');
  if (!tabs) return;

  tabs.innerHTML = window.VARIANT_CATEGORIES.map(cat => `
    <button class="cat-tab ${cat === 'All' ? 'active' : ''}" data-cat="${cat}">${cat}</button>
  `).join('');

  tabs.querySelectorAll('.cat-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      tabs.querySelectorAll('.cat-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.dataset.cat;
      buildVariantsGrid(activeCategory);
    });
  });
}

/* ─── AI WIDGET ─── */
const aiPanel = document.querySelector('.ai-panel');

function openAI() {
  if (aiPanel) {
    aiPanel.hidden = false;
    document.getElementById('chat-input')?.focus();
  }
}

function closeAI() {
  if (aiPanel) aiPanel.hidden = true;
}

document.querySelectorAll('[data-open-agent]').forEach(btn => btn.addEventListener('click', openAI));
document.querySelector('[data-close-agent]')?.addEventListener('click', closeAI);

// Suggestions
const SUGGESTIONS = [
  "What is the 4P3X Verse™?",
  "How did one base become all these projects?",
  "What is demo mode vs live mode?",
  "How can a demo become a live product?",
  "What does CareerLink OS™ do?",
  "What does ResponseLink OS™ do?",
  "What does TherapyLink OS™ do?",
  "What does Big V's Best Routes™ do?",
  "Show me the 50 possible variants",
  "Which projects are already live?",
  "What skills does this portfolio prove?",
  "Why is this useful for employers?",
  "What sectors can the base support?",
  "What backend options are available?"
];

const suggestionsEl = document.getElementById('suggestions');
if (suggestionsEl) {
  suggestionsEl.innerHTML = SUGGESTIONS.slice(0, 8).map(q =>
    `<button type="button">${q}</button>`
  ).join('');
  suggestionsEl.querySelectorAll('button').forEach(b =>
    b.addEventListener('click', () => askAI(b.textContent))
  );
}

document.getElementById('chat-form')?.addEventListener('submit', e => {
  e.preventDefault();
  const input = document.getElementById('chat-input');
  const value = input.value.trim();
  if (!value) return;
  askAI(value);
  input.value = '';
});

function addMsg(text, type) {
  const log = document.getElementById('chat-log');
  if (!log) return;
  const div = document.createElement('div');
  div.className = `${type} msg`;
  div.textContent = text;
  log.appendChild(div);
  log.scrollTop = log.scrollHeight;
  return div;
}

function askAboutProject(projectId) {
  const p = window.PORTFOLIO_PROJECTS.find(x => x.id === projectId);
  if (!p) return;
  openAI();
  askAI(`Tell me about ${p.name}`);
}

function askAI(q) {
  addMsg(q, 'user');
  // Show typing indicator
  const log = document.getElementById('chat-log');
  const typing = document.createElement('div');
  typing.className = 'bot msg typing-indicator';
  typing.innerHTML = '<span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>';
  log?.appendChild(typing);
  if (log) log.scrollTop = log.scrollHeight;

  setTimeout(() => {
    typing.remove();
    const answer = getAnswer(q);
    addMsg(answer, 'bot');
  }, 500 + Math.random() * 400);
}

function getAnswer(q) {
  const l = q.toLowerCase();
  const kb = window.PORTFOLIO_KNOWLEDGE;

  // Project-specific
  if (l.includes('careerlink') || l.includes('career link') || (l.includes('career') && l.includes('os'))) return kb.careerlink;
  if (l.includes('therapylink') || l.includes('therapy link') || (l.includes('therapy') && !l.includes('link'))) return kb.therapylink;
  if (l.includes('responselink') || l.includes('response link') || l.includes('responselink os') || (l.includes('response') && l.includes('welfare'))) return kb.responselink;
  if (l.includes("big v") || l.includes('best routes') || l.includes('route planning') || l.includes('vehicle')) return kb['big v'];

  // Architecture
  if (l.includes('base architecture') || l.includes('one base') || l.includes('base structure') || l.includes('how did one base')) return kb['base architecture'];
  if (l.includes('base os') || (l.includes('base') && l.includes('foundation'))) return kb.base;

  // Demo/live
  if ((l.includes('demo') && l.includes('live')) || l.includes('demo mode') || l.includes('how can a demo')) return `${kb.demo} ${kb.live}`;
  if (l.includes('demo mode') || l.includes('demo only')) return kb.demo;
  if (l.includes('live mode') || l.includes('live product') || l.includes('live operation')) return kb.live;

  // Backend
  if (l.includes('supabase')) return kb.supabase;
  if (l.includes('firebase')) return kb.firebase;
  if (l.includes('backend') || l.includes('database') || l.includes('connect')) return kb.backend;

  // Creator
  if (l.includes('ciaran') || (l.includes('creator') && l.includes('who')) || l.includes('who is')) return kb.ciaran;
  if (l.includes('kyzel kreates') || l.includes('kyzel')) return kb.kyzel;

  // Skills / employer / investor
  if (l.includes('employer') || l.includes('hiring') || l.includes('hire') || l.includes('useful for employer')) return kb.employers;
  if (l.includes('investor') || l.includes('client') || l.includes('funder') || l.includes('useful for investor')) return kb.investors;
  if (l.includes('skill') || l.includes('what does this prove') || l.includes('demonstrate')) return kb.skills;

  // Variants
  if (l.includes('50') || l.includes('variant') || l.includes('possible platform') || l.includes('show me the 50')) return kb['50 variants'];
  if (l.includes('which') && l.includes('live') || l.includes('already live') || l.includes('currently live')) return kb['which live'];
  if (l.includes('sector') || l.includes('how many sector')) return `The 4P3X base can support: Learning & Training, Health & Wellbeing, Community & Public Benefit, Fleet & Fieldwork, Business & SaaS, Compliance & Risk, and AI Agent systems. ${kb['50 variants']}`;

  // Modular / PWA
  if (l.includes('modular') || l.includes('one base many') || l.includes('reusable')) return kb.modular;
  if (l.includes('pwa') || l.includes('progressive web') || l.includes('mobile app')) return kb.pwa;

  // General
  if (l.includes('4p3x') || l.includes('verse') || l.includes('what is')) return kb['4p3x verse'];

  return kb.default;
}

/* ─── INIT ─── */
document.addEventListener('DOMContentLoaded', () => {
  buildProjectGrid();
  buildCaseStudies();
  buildSkillsGrid();
  buildCategoryTabs();
  buildVariantsGrid('All');
  observeReveal();

  // Service worker
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('service-worker.js').catch(() => {});
    });
  }
});
