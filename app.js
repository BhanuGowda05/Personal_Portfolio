/**
 * ============================================================================
 * BHANUSHREE G — PORTFOLIO APPLICATION CONTROLLER
 * Renders dynamic sections from portfolio_data.js & certifications_data.js,
 * handles scroll-reveal animations, count-up stats, interactive timeline,
 * filtered skills/projects/certifications, modals, and resume export.
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavigation();
  renderHeroStats();
  initEducationTimeline();
  initSkillsSection();
  initProjectsSection();
  initCertificationsSection();
  initCommandPalette();
  initScrollReveal();
});

/* ==========================================================================
   1. THEME SWITCHER
   ========================================================================== */
function initTheme() {
  const btn = document.getElementById('themeToggleBtn');
  const icon = document.getElementById('themeIcon');
  const html = document.documentElement;

  const saved = localStorage.getItem('bg_portfolio_theme') || 'light';
  html.setAttribute('data-theme', saved);
  if (icon) icon.textContent = saved === 'light' ? '☀️' : '🌙';

  if (btn) {
    btn.addEventListener('click', () => {
      const next = html.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      html.setAttribute('data-theme', next);
      localStorage.setItem('bg_portfolio_theme', next);
      if (icon) icon.textContent = next === 'light' ? '☀️' : '🌙';
    });
  }
}

/* ==========================================================================
   2. NAVIGATION, ACTIVE SECTION HIGHLIGHTING & MOBILE DRAWER
   ========================================================================== */
function initNavigation() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const navLinks = document.querySelectorAll('.nav-pill-group .nav-link');
  const sections = document.querySelectorAll('main section[id]');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', String(isOpen));
    });

    document.querySelectorAll('.mobile-link').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  function updateActiveNav() {
    if (navbar) {
      navbar.classList.toggle('scrolled', window.scrollY > 30);
    }

    const scrollPos = window.scrollY + 135;
    let activeId = 'hero';

    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        activeId = sec.id;
      }
    });

    navLinks.forEach((link) => {
      const target = link.getAttribute('data-section');
      const isMatch = target === activeId || (activeId === 'growth' && target === 'achievements');
      link.classList.toggle('active', isMatch);
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();
}

window.openCommandPaletteFromMenu = function () {
  const mobileMenu = document.getElementById('mobileMenu');
  if (mobileMenu) mobileMenu.classList.remove('open');
  const trigger = document.getElementById('searchTrigger');
  if (trigger) trigger.click();
};

/* ==========================================================================
   3. HERO STATISTICS WITH SMOOTH NUMBER ANIMATION
   ========================================================================== */
function renderHeroStats() {
  const grid = document.getElementById('heroStatsGrid');
  const stats = (window.PORTFOLIO_DATA && window.PORTFOLIO_DATA.heroStats) || [];
  if (!grid || !stats.length) return;

  grid.innerHTML = stats.map((stat, idx) => `
    <div class="impact-stat-item">
      <div class="impact-stat-value" id="heroStatVal-${idx}" data-target="${stat.value}" data-suffix="${stat.suffix || ''}" data-decimals="${stat.decimals || 0}" data-text="${stat.isText ? 'true' : 'false'}">
        ${stat.isText ? stat.value : `0${stat.suffix || ''}`}
      </div>
      <div class="impact-stat-label">${stat.label}</div>
      <div class="impact-stat-sub">${stat.sub}</div>
    </div>
  `).join('');

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const bar = document.getElementById('heroStatsBar');
  let animated = false;

  function runCountUp() {
    if (animated) return;
    animated = true;

    stats.forEach((stat, idx) => {
      const el = document.getElementById(`heroStatVal-${idx}`);
      if (!el) return;
      if (stat.isText || prefersReduced) {
        el.textContent = `${stat.value}${stat.suffix || ''}`;
        return;
      }

      const targetNum = parseFloat(stat.value);
      const decimals = stat.decimals || 0;
      const suffix = stat.suffix || '';
      const duration = 1100;
      const startTime = performance.now();

      function tick(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = targetNum * eased;
        el.textContent = `${current.toFixed(decimals)}${suffix}`;
        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          el.textContent = `${targetNum.toFixed(decimals)}${suffix}`;
        }
      }

      requestAnimationFrame(tick);
    });
  }

  if ('IntersectionObserver' in window && bar) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          runCountUp();
          observer.disconnect();
        }
      });
    }, { threshold: 0.2 });
    observer.observe(bar);
  } else {
    runCountUp();
  }
}

/* ==========================================================================
   4. EDUCATION JOURNEY (5-Stage Interactive Connected Timeline)
   ========================================================================== */
function getMilestoneSvg(type) {
  const icons = {
    book: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>',
    award: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg>',
    graduation: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg>',
    code: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>',
    sparkles: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>'
  };
  return icons[type] || icons.book;
}

function initEducationTimeline() {
  const grid = document.getElementById('eduMilestonesGrid');
  const detailPanel = document.getElementById('eduDetailPanel');
  const filterBtns = document.querySelectorAll('[data-edu-filter]');
  const milestones = (window.PORTFOLIO_DATA && window.PORTFOLIO_DATA.educationMilestones) || [];
  if (!grid || !detailPanel || !milestones.length) return;

  let activeIndex = 2; // Default focus on Undergraduate Degree (B.E. CSE Data Science)

  function renderDetail(index) {
    const item = milestones[index] || milestones[0];
    activeIndex = index;

    document.querySelectorAll('.edu-milestone').forEach((el, idx) => {
      el.classList.toggle('active', idx === index);
    });

    const progress = document.getElementById('eduAxisProgress');
    if (progress) {
      progress.style.width = `${((index + 1) / milestones.length) * 100}%`;
    }

    detailPanel.innerHTML = `
      <div>
        <span class="edu-detail-step">MILESTONE ${item.step} · ${item.stageTag}</span>
        <h3 class="edu-detail-title">${item.institution}</h3>
        <div class="edu-detail-sub">${item.qualification}</div>
        <div class="edu-detail-meta">
          <span class="edu-meta-chip">📅 ${item.years}</span>
          <span class="edu-meta-chip">⭐ ${item.score}</span>
        </div>
      </div>
      <div>
        <p class="edu-detail-summary">${item.summary}</p>
        <ul class="edu-detail-list">
          ${item.highlights.map((h) => `<li>${h}</li>`).join('')}
        </ul>
      </div>
    `;
  }

  grid.innerHTML = milestones.map((item, idx) => {
    const posClass = idx % 2 === 0 ? 'pos-top' : 'pos-bottom';
    return `
      <div class="edu-milestone ${posClass} ${idx === activeIndex ? 'active' : ''}" data-edu-idx="${idx}" tabindex="0" role="button" aria-label="View milestone ${item.step}: ${item.institution}">
        <div class="edu-info-box">
          <div class="edu-stage-tag">${item.step} · ${item.stageTag}</div>
          <h3 class="edu-institution">${item.institution}</h3>
          <div class="edu-qual">${item.qualification}</div>
          <div class="edu-year-score">${item.years} · ${item.score}</div>
        </div>
        <div class="edu-pin-node"></div>
        <div class="edu-icon-orbit">
          <div class="edu-circle-badge">${getMilestoneSvg(item.iconType)}</div>
          <span class="edu-tap-label">Inspect Stage</span>
        </div>
      </div>
    `;
  }).join('');

  grid.querySelectorAll('.edu-milestone').forEach((node) => {
    const idx = parseInt(node.getAttribute('data-edu-idx'), 10);
    node.addEventListener('click', () => renderDetail(idx));
    node.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        renderDetail(idx);
      }
    });
  });

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const mode = btn.getAttribute('data-edu-filter');
      renderDetail(mode === 'ug' ? 2 : 0);
      if (mode === 'ug') renderDetail(2);
    });
  });

  renderDetail(activeIndex);
}

/* ==========================================================================
   5. TECHNICAL SKILLS SECTION (Interactive Category Filtering)
   ========================================================================== */
function getSkillHeaderSvg(iconKey) {
  const map = {
    terminal: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="4 17 10 11 4 5"></polyline><line x1="12" y1="19" x2="20" y2="19"></line></svg>',
    cpu: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="4" y="4" width="16" height="16" rx="2"></rect><rect x="9" y="9" width="6" height="6"></rect><line x1="9" y1="1" x2="9" y2="4"></line><line x1="15" y1="1" x2="15" y2="4"></line><line x1="9" y1="20" x2="9" y2="23"></line><line x1="15" y1="20" x2="15" y2="23"></line></svg>',
    sparkles: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 3l1.9 5.8L20 10.7l-6.1 1.9L12 19l-1.9-6.4L4 10.7l6.1-1.9L12 3z"></path></svg>',
    database: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>',
    wrench: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg>',
    users: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>'
  };
  return map[iconKey] || map.terminal;
}

function initSkillsSection() {
  const filterBar = document.getElementById('skillsFilterBar');
  const cardsGrid = document.getElementById('skillsCardsGrid');
  const categories = (window.PORTFOLIO_DATA && window.PORTFOLIO_DATA.skillsCategories) || [];
  if (!filterBar || !cardsGrid || !categories.length) return;

  const totalCount = categories.reduce((sum, c) => sum + c.items.length, 0);

  filterBar.innerHTML = [
    `<button type="button" class="pill-filter-btn active" data-skill-cat="all">All (${totalCount})</button>`,
    ...categories.map((c) => `<button type="button" class="pill-filter-btn" data-skill-cat="${c.id}">${c.title}</button>`)
  ].join('');

  function renderSkills(filterId) {
    const visible = filterId === 'all' ? categories : categories.filter((c) => c.id === filterId);

    cardsGrid.innerHTML = visible.map((cat) => `
      <article class="skill-cat-card">
        <div class="skill-card-top">
          <span class="skill-num">${cat.num}</span>
          <span class="skill-icon-badge" aria-hidden="true">${getSkillHeaderSvg(cat.icon)}</span>
        </div>
        <div class="skill-title-bar">
          <h3>${cat.title}</h3>
        </div>
        <div class="skill-items-wrap">
          ${cat.items.map((item) => `
            <span class="skill-chip">
              <span>${item.icon}</span>
              <span>${item.name}</span>
            </span>
          `).join('')}
        </div>
      </article>
    `).join('');
  }

  filterBar.querySelectorAll('.pill-filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBar.querySelectorAll('.pill-filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderSkills(btn.getAttribute('data-skill-cat'));
    });
  });

  renderSkills('all');
}

/* ==========================================================================
   6. PROJECTS SHOWCASE & DETAILS MODAL
   ========================================================================== */
function initProjectsSection() {
  const grid = document.getElementById('projectsGrid');
  const filterBtns = document.querySelectorAll('[data-proj-filter]');
  const projects = (window.PORTFOLIO_DATA && window.PORTFOLIO_DATA.projects) || [];
  if (!grid || !projects.length) return;

  let activeFilter = 'all';

  function renderProjects(filterKey) {
    activeFilter = filterKey;
    const filtered = filterKey === 'all'
      ? projects
      : projects.filter((p) => p.categoryKey === filterKey);

    grid.innerHTML = filtered.map((proj) => {
      const idx = projects.indexOf(proj);
      const techTagsHtml = proj.technologies && proj.technologies.length
        ? proj.technologies.map((tech) => `<span class="project-tech-tag">${tech}</span>`).join('')
        : `<span class="project-tech-tag">See repository on GitHub</span>`;

      return `
        <article class="project-card">
          <div class="project-preview-box">
            ${proj.image ? `<img src="${proj.image}" alt="${proj.title}" class="project-preview-img" loading="lazy">` : ''}
            <div class="project-preview-top">
              <span class="project-num-badge">PROJECT ${proj.number}</span>
              <span class="project-status-pill">${proj.status}</span>
            </div>
            <div>
              <div class="project-emblem" aria-hidden="true">${proj.icon || '💻'}</div>
              <div class="project-preview-label">${proj.title}</div>
              ${proj.repoSlug ? `<div class="project-preview-sub">github.com/${proj.repoSlug}</div>` : ''}
            </div>
          </div>

          <div class="project-card-body">
            <div class="project-cat-tag">${proj.categoryLabel}</div>
            <h3 class="project-card-title">${proj.title}</h3>
            <p class="project-card-desc">${proj.shortDescription}</p>

            <div class="project-tech-row">
              ${techTagsHtml}
            </div>

            <div class="project-actions-row">
              <button type="button" class="project-btn-primary" onclick="openProjectModal(${idx})">
                View Details →
              </button>
              ${proj.githubUrl ? `
                <a href="${proj.githubUrl}" target="_blank" rel="noopener noreferrer" class="project-btn-link">
                  View on GitHub ↗
                </a>
              ` : ''}
              ${proj.liveUrl ? `
                <a href="${proj.liveUrl}" target="_blank" rel="noopener noreferrer" class="project-btn-link">
                  Live Demo ↗
                </a>
              ` : ''}
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderProjects(btn.getAttribute('data-proj-filter'));
    });
  });

  renderProjects('all');

  // Enrich project cards with real metadata (description, languages, live demo URL)
  // directly from GitHub when viewing in an online browser.
  hydrateProjectsFromGitHub(projects, () => renderProjects(activeFilter));
}

async function hydrateProjectsFromGitHub(projects, onUpdated) {
  let changed = false;

  await Promise.all(projects.map(async (proj) => {
    if (!proj.repoSlug) return;
    try {
      const repoRes = await fetch(`https://api.github.com/repos/${proj.repoSlug}`, {
        headers: { Accept: 'application/vnd.github+json' }
      });
      if (!repoRes.ok) return;
      const repo = await repoRes.json();

      if (repo.description && repo.description.trim()) {
        proj.shortDescription = repo.description.trim();
        changed = true;
      }

      if (repo.homepage && /^https?:\/\//i.test(repo.homepage.trim())) {
        proj.liveUrl = repo.homepage.trim();
        changed = true;
      }

      const techSet = [];
      if (repo.language) techSet.push(repo.language);

      const langRes = await fetch(`https://api.github.com/repos/${proj.repoSlug}/languages`, {
        headers: { Accept: 'application/vnd.github+json' }
      });
      if (langRes.ok) {
        const langObj = await langRes.json();
        Object.keys(langObj).forEach((l) => {
          if (!techSet.includes(l)) techSet.push(l);
        });
      }

      if (Array.isArray(repo.topics)) {
        repo.topics.forEach((t) => {
          if (!techSet.includes(t) && techSet.length < 6) techSet.push(t);
        });
      }

      if (techSet.length) {
        proj.technologies = techSet.slice(0, 6);
        changed = true;
      }

      const stars = typeof repo.stargazers_count === 'number' ? `★ ${repo.stargazers_count}` : '';
      const updatedYr = repo.updated_at ? new Date(repo.updated_at).getFullYear() : '';
      if (stars || updatedYr) {
        proj.status = [stars, updatedYr].filter(Boolean).join(' · ');
        changed = true;
      }
    } catch (_) {
      // Offline or unreached: keep verified static fallback data intact
    }
  }));

  if (changed && typeof onUpdated === 'function') {
    onUpdated();
  }
}

window.openProjectModal = function (index) {
  const projects = (window.PORTFOLIO_DATA && window.PORTFOLIO_DATA.projects) || [];
  const proj = projects[index];
  const overlay = document.getElementById('projectModalOverlay');
  const content = document.getElementById('projectModalContent');
  if (!proj || !overlay || !content) return;

  content.innerHTML = `
    <div class="section-eyebrow">PROJECT ${proj.number} · ${proj.categoryLabel}</div>
    <h2 style="font-family:var(--serif); font-size:1.7rem; font-weight:800; margin-bottom:0.5rem;">${proj.title}</h2>
    <p style="font-family:var(--mono); font-size:0.74rem; color:var(--gold-deep); margin-bottom:1rem;">${proj.status}</p>
    ${proj.image ? `<img src="${proj.image}" alt="${proj.title}" class="lightbox-img">` : ''}
    <p style="color:var(--text-2); margin-bottom:1.1rem; line-height:1.65;">${proj.shortDescription}</p>
    <div style="margin-bottom:1.1rem;">
      <strong style="display:block; font-size:0.84rem; margin-bottom:0.5rem;">Key Highlights &amp; Structure</strong>
      <ul class="edu-detail-list">
        ${proj.highlights.map((h) => `<li>${h}</li>`).join('')}
      </ul>
    </div>
    ${proj.technologies && proj.technologies.length ? `
      <div class="project-tech-row" style="margin-bottom:1.4rem;">
        ${proj.technologies.map((tech) => `<span class="project-tech-tag">${tech}</span>`).join('')}
      </div>
    ` : ''}
    <div style="display:flex; flex-wrap:wrap; gap:0.75rem;">
      ${proj.githubUrl ? `<a href="${proj.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn-dark-pill">Open GitHub Repository ↗</a>` : ''}
      ${proj.liveUrl ? `<a href="${proj.liveUrl}" target="_blank" rel="noopener noreferrer" class="pill-filter-btn">Open Live Demo ↗</a>` : ''}
      <button type="button" class="pill-filter-btn" onclick="closeProjectModal()">Close</button>
    </div>
  `;

  overlay.classList.add('open');
  overlay.setAttribute('aria-hidden', 'false');
};

window.closeProjectModal = function () {
  const overlay = document.getElementById('projectModalOverlay');
  if (overlay) {
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
  }
};

/* ==========================================================================
   7. CERTIFICATIONS GALLERY + DECK TOGGLE + LIGHTBOX MODAL
   ========================================================================== */
let loadedCerts = [];

async function initCertificationsSection() {
  const grid = document.getElementById('inlineCertsGrid');
  const deckStage = document.getElementById('inlineDeckStage');
  const toggleDeckBtn = document.getElementById('toggleDeckBtn');
  const toggleDeckLabel = document.getElementById('toggleDeckLabel');
  const inlineDeckTrigger = document.getElementById('inlineDeckTrigger');
  const filterBtns = document.querySelectorAll('[data-cert-filter]');
  if (!grid) return;

  try {
    const res = await fetch('certifications.json');
    if (res.ok) {
      loadedCerts = await res.json();
    } else {
      loadedCerts = window.CERTIFICATIONS_DATA || [];
    }
  } catch (err) {
    loadedCerts = window.CERTIFICATIONS_DATA || [];
  }

  function renderCerts(issuerFilter) {
    const items = issuerFilter === 'all'
      ? loadedCerts
      : loadedCerts.filter((c) => (c.issuerCode || '').toLowerCase() === issuerFilter);

    grid.innerHTML = items.map((cert) => `
      <article class="cert-gallery-card">
        <div class="cert-thumb-wrap" onclick="openCertLightbox('${cert.id}')">
          <img
            src="${cert.fallbackImage || cert.image}"
            alt="${cert.title}"
            class="cert-thumb-img"
            loading="lazy"
          >
          <div class="cert-issuer-circle" title="${cert.issuer}">
            <img src="${cert.issuerLogo}" alt="${cert.issuer} Logo" loading="lazy">
          </div>
        </div>

        <div class="cert-gallery-body">
          <div class="cert-meta-line">
            <span class="cert-org-label">${cert.issuer}</span>
            <span class="cert-date-label">${cert.issueDate}</span>
          </div>
          <h3 class="cert-gallery-title">${cert.title}</h3>
          <div class="cert-skills-pills">
            ${(cert.skills || []).slice(0, 4).map((s) => `<span>${s}</span>`).join('')}
          </div>
          <ul class="cert-points-list">
            ${(cert.whatILearned || []).slice(0, 2).map((p) => `<li>${p}</li>`).join('')}
          </ul>
          <div class="cert-gallery-footer">
            <button type="button" class="cert-view-btn" onclick="openCertLightbox('${cert.id}')">
              View Certificate
            </button>
            ${cert.verifyUrl ? `
              <a href="${cert.verifyUrl}" target="_blank" rel="noopener noreferrer" class="cert-verify-link">
                Verify ↗
              </a>
            ` : ''}
          </div>
        </div>
      </article>
    `).join('');
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      if (deckStage && !deckStage.hidden) {
        deckStage.hidden = true;
        grid.hidden = false;
        if (toggleDeckLabel) toggleDeckLabel.textContent = 'Stack into 3D Deck';
      }
      renderCerts(btn.getAttribute('data-cert-filter'));
    });
  });

  if (toggleDeckBtn && deckStage) {
    toggleDeckBtn.addEventListener('click', () => {
      const showingDeck = !deckStage.hidden;
      deckStage.hidden = showingDeck;
      grid.hidden = !showingDeck;
      if (toggleDeckLabel) {
        toggleDeckLabel.textContent = showingDeck ? 'Stack into 3D Deck' : 'Expand Grid Gallery';
      }
    });
  }

  if (inlineDeckTrigger && deckStage) {
    const expandFromDeck = () => {
      deckStage.hidden = true;
      grid.hidden = false;
      if (toggleDeckLabel) toggleDeckLabel.textContent = 'Stack into 3D Deck';
    };
    inlineDeckTrigger.addEventListener('click', expandFromDeck);
    inlineDeckTrigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        expandFromDeck();
      }
    });
  }

  renderCerts('all');
}

window.openCertLightbox = function (certId) {
  const cert = loadedCerts.find((c) => c.id === certId);
  const overlay = document.getElementById('certLightboxOverlay');
  const content = document.getElementById('certLightboxContent');
  if (!cert || !overlay || !content) return;

  content.innerHTML = `
    <img src="${cert.fallbackImage || cert.image}" alt="${cert.title}" class="lightbox-img">
    <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:0.75rem; margin-bottom:0.75rem;">
      <span class="cert-org-label">${cert.issuer} · Issued ${cert.issueDate}</span>
      <span style="font-family:var(--mono); font-size:0.72rem; color:var(--text-3);">Credential ID: ${cert.credentialId}</span>
    </div>
    <h3 style="font-family:var(--serif); font-size:1.5rem; font-weight:800; margin-bottom:0.8rem;">${cert.title}</h3>
    <ul class="edu-detail-list" style="margin-bottom:1.25rem;">
      ${(cert.whatILearned || []).map((p) => `<li>${p}</li>`).join('')}
    </ul>
    <div style="display:flex; flex-wrap:wrap; gap:0.65rem;">
      ${cert.pdf ? `<a href="${cert.pdf}" download class="btn-dark-pill">Download Certificate PDF ↓</a>` : ''}
      ${cert.verifyUrl ? `<a href="${cert.verifyUrl}" target="_blank" rel="noopener noreferrer" class="pill-filter-btn">Verify Portal ↗</a>` : ''}
      <button type="button" class="pill-filter-btn" onclick="closeCertLightbox()">Close</button>
    </div>
  `;

  overlay.classList.add('open');
  overlay.setAttribute('aria-hidden', 'false');
};

window.closeCertLightbox = function () {
  const overlay = document.getElementById('certLightboxOverlay');
  if (overlay) {
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
  }
};

/* ==========================================================================
   8. QUICK SEARCH SPOTLIGHT (⌘K / Ctrl+K) & MODAL DISMISSAL
   ========================================================================== */
function initCommandPalette() {
  const trigger = document.getElementById('searchTrigger');
  const overlay = document.getElementById('searchModalOverlay');
  const input = document.getElementById('cmdSearchInput');
  const list = document.getElementById('cmdResultsList');

  const items = [
    { title: "Home — Bhanushree G", cat: "Section", icon: "🏠", run: () => scrollToSection('hero') },
    { title: "About Me — Data Science & Software Developer Engineer", cat: "Section", icon: "👤", run: () => scrollToSection('about') },
    { title: "Education Journey (5 Milestones)", cat: "Section", icon: "🎓", run: () => scrollToSection('education') },
    { title: "Technical Skills (C, Python, Java, SQL, Full Stack, AI)", cat: "Section", icon: "⚡", run: () => scrollToSection('skills') },
    { title: "Projects Showcase (BlinkIt, AeroGuard AI, PrivacyGuard AI)", cat: "Section", icon: "💻", run: () => scrollToSection('projects') },
    { title: "Project 01: BlinkIt (GitHub)", cat: "Project", icon: "🛒", run: () => { scrollToSection('projects'); window.openProjectModal(0); } },
    { title: "Project 02: AeroGuard AI (GitHub)", cat: "Project", icon: "✈️", run: () => { scrollToSection('projects'); window.openProjectModal(1); } },
    { title: "Project 03: PrivacyGuard AI (GitHub)", cat: "Project", icon: "🛡️", run: () => { scrollToSection('projects'); window.openProjectModal(2); } },
    { title: "SIH 2026 (PIXEL_PREDATORS) & Coding Profiles", cat: "Achievement", icon: "🏆", run: () => scrollToSection('achievements') },
    { title: "Certifications Gallery (SIH, CodeChef, Oracle, Red Hat, Infosys)", cat: "Section", icon: "📜", run: () => scrollToSection('certifications') },
    { title: "Contact & Resume Download", cat: "Section", icon: "✉️", run: () => scrollToSection('contact') },
    { title: "Download Resume", cat: "Action", icon: "📄", run: () => window.downloadResume() },
    { title: "Open GitHub (BhanuGowda05)", cat: "Link", icon: "🐙", run: () => window.open('https://github.com/BhanuGowda05/', '_blank') },
    { title: "Open LeetCode (BhanugGowda05)", cat: "Link", icon: "🧩", run: () => window.open('https://leetcode.com/u/BhanugGowda05/', '_blank') },
    { title: "Open HackerRank (BhanuGowda05)", cat: "Link", icon: "⭐", run: () => window.open('https://www.hackerrank.com/profile/BhanuGowda05', '_blank') },
    { title: "Open LinkedIn (bhanugowda05)", cat: "Link", icon: "💼", run: () => window.open('https://www.linkedin.com/in/bhanugowda05', '_blank') }
  ];

  function renderCmd(query) {
    if (!list) return;
    const q = query.trim().toLowerCase();
    const matched = q ? items.filter((i) => i.title.toLowerCase().includes(q) || i.cat.toLowerCase().includes(q)) : items;

    list.innerHTML = matched.map((item, idx) => `
      <li class="cmd-item" data-cmd-idx="${idx}">
        <span class="cmd-item-left"><span>${item.icon}</span><span>${item.title}</span></span>
        <span class="cmd-item-cat">${item.cat}</span>
      </li>
    `).join('');

    list.querySelectorAll('.cmd-item').forEach((el, idx) => {
      el.addEventListener('click', () => {
        window.closeSearchModal();
        matched[idx].run();
      });
    });
  }

  function openSearch() {
    if (!overlay) return;
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    if (input) {
      input.value = '';
      renderCmd('');
      setTimeout(() => input.focus(), 60);
    }
  }

  window.closeSearchModal = function () {
    if (overlay) {
      overlay.classList.remove('open');
      overlay.setAttribute('aria-hidden', 'true');
    }
  };

  if (trigger) trigger.addEventListener('click', openSearch);
  if (input) input.addEventListener('input', (e) => renderCmd(e.target.value));

  [overlay, document.getElementById('projectModalOverlay'), document.getElementById('certLightboxOverlay')].forEach((modal) => {
    if (!modal) return;
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (overlay && overlay.classList.contains('open')) window.closeSearchModal();
      else openSearch();
    } else if (e.key === 'Escape') {
      window.closeSearchModal();
      window.closeProjectModal();
      window.closeCertLightbox();
    }
  });
}

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

/* ==========================================================================
   9. SCROLL REVEAL OBSERVER
   ========================================================================== */
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal-on-scroll');
  if (!els.length) return;

  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('revealed'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  els.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   10. RESUME DOWNLOAD, PRINT & CONTACT ACTIONS
   ========================================================================== */
window.downloadResume = function () {
  const resumeText = [
    "====================================================================",
    "BHANUSHREE G — DATA SCIENCE STUDENT | SOFTWARE DEVELOPER ENGINEER",
    "====================================================================",
    "Location: Bengaluru, Karnataka, India",
    "LinkedIn:   https://www.linkedin.com/in/bhanugowda05",
    "GitHub:     https://github.com/BhanuGowda05/",
    "LeetCode:   https://leetcode.com/u/BhanugGowda05/",
    "HackerRank: https://www.hackerrank.com/profile/BhanuGowda05",
    "",
    "ACADEMIC PROFILE:",
    "- Undergraduate: B.E. in Computer Science & Engineering (Data Science)",
    "  Nagarjuna College of Engineering and Technology | 2024 – 2028 | CGPA: 8.40+",
    "- Higher Secondary (PU 12th): Kapilamma PU College | 2022 – 2024 | 88.13%",
    "- SSLC (10th Standard): BMV Education Trust | 2021 – 2022 | 94%",
    "",
    "HIGHLIGHTS & CODING PROFILES:",
    "- CGPA: 8.40+",
    "- Projects: BlinkIt, AeroGuard AI, PrivacyGuard AI (GitHub)",
    "- LeetCode: 50+ Problems Solved",
    "- HackerRank: 5-Star Rating",
    "- SIH 2026: Participated in Internal Smart India Hackathon (SIH) 2026;",
    "  Team PIXEL_PREDATORS ('National Weather Big Data Analytics Platform')",
    "  shortlisted to submit problem statement for final SIH selection process.",
    "",
    "TECHNICAL SKILLS:",
    "- Programming Languages: C, Python, Java, SQL",
    "- Core CS: Data Structures & Algorithms, OOP, Computer Networks, DBMS",
    "- Data Science & AI: Data Analysis, Data Science Fundamentals,",
    "  Artificial Intelligence, Data Visualization",
    "- Databases & Tools: Full Stack Developer, MySQL, Git, GitHub, VS Code, Jupyter Notebook",
    "- Professional: Problem Solving, Analytical Thinking, Team Collaboration,",
    "  Communication, Continuous Learning",
    "",
    "CERTIFICATIONS:",
    "- Internal Hackathon for Smart India Hackathon (SIH) 2026 (NCET / MoE Innovation Cell)",
    "- 500 Difficulty Rating Practice Completion (CodeChef)",
    "- Oracle Cloud Infrastructure 2025 Certified Foundations Associate (Oracle)",
    "- Red Hat Application Development I: Programming in Java EE (Red Hat)",
    "- Software Engineering and ALM (Infosys Springboard)",
    "- Overview of Agile & DevOps (Infosys Springboard)",
    "- Software Engineering Principles (Infosys Springboard)",
    "===================================================================="
  ].join('\n');

  const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Bhanushree_G_Resume.txt';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

window.printResumeSummary = function () {
  const win = window.open('', '_blank', 'width=840,height=920');
  if (!win) {
    window.print();
    return;
  }

  win.document.write(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Bhanushree G — Resume</title>
      <style>
        body { font-family: Georgia, serif; max-width: 760px; margin: 36px auto; padding: 0 24px; color: #111; line-height: 1.55; }
        h1 { margin: 0; font-size: 30px; }
        .sub { font-family: Arial, sans-serif; font-size: 13px; color: #555; letter-spacing: 1px; text-transform: uppercase; margin: 4px 0 12px; }
        .links { font-family: Arial, sans-serif; font-size: 12px; margin-bottom: 20px; border-bottom: 2px solid #f4b41a; padding-bottom: 10px; }
        h2 { font-size: 16px; border-bottom: 1px solid #ddd; padding-bottom: 4px; margin-top: 20px; text-transform: uppercase; letter-spacing: 0.6px; }
        p, li { font-family: Arial, sans-serif; font-size: 13px; }
        ul { padding-left: 18px; }
      </style>
    </head>
    <body>
      <h1>Bhanushree G</h1>
      <div class="sub">Data Science Student | Software Developer Engineer</div>
      <div class="links">Bengaluru, India · LinkedIn: bhanugowda05 · GitHub: BhanuGowda05 · LeetCode: BhanugGowda05 · HackerRank: BhanuGowda05</div>
      <h2>Education</h2>
      <p><strong>B.E. in Computer Science &amp; Engineering (Data Science)</strong> — Nagarjuna College of Engineering and Technology (2024 – 2028) · <strong>CGPA: 8.40+</strong></p>
      <p><strong>PU (12th Standard)</strong> — Kapilamma PU College (2022 – 2024 · 88.13%) &nbsp;|&nbsp; <strong>SSLC (10th Standard)</strong> — BMV Education Trust (2021 – 2022 · 94%)</p>
      <h2>Achievements &amp; Hackathons</h2>
      <ul>
        <li><strong>SIH 2026:</strong> Participated in Internal Smart India Hackathon 2026; Team <strong>PIXEL_PREDATORS</strong> ("National Weather Big Data Analytics Platform") shortlisted to submit problem statement for final SIH selection process.</li>
        <li><strong>Coding Profiles:</strong> LeetCode 50+ Problems Solved · HackerRank 5-Star Rating · CodeChef 500 Difficulty Track.</li>
      </ul>
      <h2>Technical Skills</h2>
      <p><strong>Languages:</strong> C, Python, Java, SQL<br>
      <strong>Core CS:</strong> Data Structures &amp; Algorithms, OOP, Computer Networks, DBMS<br>
      <strong>Data Science &amp; AI:</strong> Data Analysis, Data Science Fundamentals, Artificial Intelligence, Data Visualization<br>
      <strong>Databases &amp; Tools:</strong> Full Stack Developer, MySQL, Git, GitHub, VS Code, Jupyter Notebook</p>
      <h2>Certifications</h2>
      <ul>
        <li>Internal Hackathon for Smart India Hackathon (SIH) 2026 — NCET / MoE's Innovation Cell</li>
        <li>500 Difficulty Rating Practice Completion — CodeChef</li>
        <li>Oracle Cloud Infrastructure 2025 Certified Foundations Associate — Oracle</li>
        <li>Red Hat Application Development I: Programming in Java EE — Red Hat</li>
        <li>Software Engineering and ALM · Overview of Agile &amp; DevOps · Software Engineering Principles — Infosys Springboard</li>
      </ul>
      <script>window.onload = () => window.print();</script>
    </body>
    </html>
  `);
  win.document.close();
};

window.copyEmail = function () {
  const emailEl = document.getElementById('contactEmailText');
  const email = emailEl ? emailEl.textContent.trim() : 'bhanushreeg.dev@gmail.com';
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(email).then(() => {
      const btn = document.querySelector('.copy-email-btn');
      if (btn) {
        btn.textContent = 'Copied ✓';
        setTimeout(() => { btn.textContent = 'Copy'; }, 2000);
      }
    });
  }
};

window.handleContactSubmit = function (e) {
  e.preventDefault();
  const feedback = document.getElementById('formSuccess');
  const form = document.getElementById('contactForm');
  if (feedback) {
    feedback.hidden = false;
    setTimeout(() => {
      feedback.hidden = true;
      if (form) form.reset();
    }, 4500);
  }
};
