/**
 * BHANUSHREE G — CERTIFICATIONS INTERACTIVE LOGIC
 * FLIP Curved Logo Flight · 3D Staggered Deck Deal · Lightbox · Responsive Grid
 */

document.addEventListener('DOMContentLoaded', () => {
  initCertificationsApp();
});

let certificationsData = [];
let isDealt = false;
let isAnimating = false;

async function initCertificationsApp() {
  // 1. Load Data: Try fetch('certifications.json') first, fallback to window.CERTIFICATIONS_DATA
  try {
    const res = await fetch('certifications.json');
    if (res.ok) {
      certificationsData = await res.json();
    } else {
      certificationsData = window.CERTIFICATIONS_DATA || [];
    }
  } catch (err) {
    certificationsData = window.CERTIFICATIONS_DATA || [];
  }

  // 2. Render Cards in Grid and Behind Deck Stack
  renderStackBackgroundCards();
  renderGridCards(certificationsData);

  // 3. Setup Listeners
  setupDeckInteractions();
  setupFiltersAndSearch();
  setupLightbox();
  setupThemeToggle();
  setupResizeHandler();
}

/* ==========================================================================
   1. RENDER STACK BACKGROUND CARDS (Behind the Cover Card)
   ========================================================================== */
function renderStackBackgroundCards() {
  const stackLayer = document.getElementById('stackCardsLayer');
  if (!stackLayer) return;

  stackLayer.innerHTML = '';
  // Render 5 layered cards with subtle offsets
  for (let i = 0; i < 5; i++) {
    const cardEl = document.createElement('div');
    cardEl.className = 'stack-behind-card';
    cardEl.setAttribute('aria-hidden', 'true');
    stackLayer.appendChild(cardEl);
  }
}

/* ==========================================================================
   2. RENDER GRID CARDS
   ========================================================================== */
function renderGridCards(certs) {
  const grid = document.getElementById('certCardsGrid');
  if (!grid) return;

  grid.innerHTML = '';
  const countAll = document.getElementById('countAll');
  if (countAll) countAll.textContent = certs.length;

  certs.forEach((cert, index) => {
    const card = document.createElement('article');
    card.className = 'cert-card';
    card.id = `card-${cert.id}`;
    card.setAttribute('data-id', cert.id);
    card.setAttribute('data-category', cert.category);
    card.setAttribute('data-issuer', cert.issuerCode);

    // Learned points list
    const learnedHtml = cert.whatILearned
      ? cert.whatILearned.map(point => `
          <li class="learned-item">
            <span class="learned-diamond">◆</span>
            <span>${point}</span>
          </li>
        `).join('')
      : '';

    // Skills pills
    const skillsHtml = cert.skills
      ? cert.skills.map(s => `<span class="skill-tag">${s}</span>`).join('')
      : '';

    card.innerHTML = `
      <div class="cert-card-img-wrap" onclick="openLightbox('${cert.id}')">
        <picture>
          <source srcset="${cert.image}" type="image/webp">
          <img class="cert-card-img" src="${cert.fallbackImage || cert.image}" alt="${cert.title}" loading="lazy">
        </picture>
        <div class="cert-zoom-overlay">
          <span class="zoom-pill">🔍 Zoom Certificate</span>
        </div>
        <!-- Target slot where flying logo lands -->
        <div class="cert-card-logo-slot" id="target-logo-${cert.id}" title="${cert.issuer}">
          <img src="${cert.issuerLogo}" alt="${cert.issuer} Logo">
        </div>
      </div>

      <div class="cert-card-body">
        <div>
          <div class="cert-card-meta-top">
            <span class="cert-issuer-pill" style="border-left: 3px solid ${cert.accentColor};">${cert.issuer}</span>
            <span class="cert-verified-pill">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
              Verified
            </span>
          </div>

          <h3 class="cert-card-title">${cert.title}</h3>
          
          <div class="cert-card-dates">
            <span>Issued: ${cert.issueDate}</span> · 
            <span>${cert.validUntil || 'Active'}</span>
          </div>

          <!-- What I Learned section -->
          <div class="cert-learned-section">
            <div class="learned-heading">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
              What I Learned
            </div>
            <ul class="learned-list" id="learned-list-${cert.id}">
              ${learnedHtml}
            </ul>
          </div>

          <!-- Skills tags -->
          <div class="cert-skills-row">
            ${skillsHtml}
          </div>
        </div>

        <!-- Action buttons -->
        <div class="cert-card-actions">
          <button class="card-action-btn primary" onclick="openLightbox('${cert.id}'); event.stopPropagation();">
            <span>View Full Image</span>
            <span>↗</span>
          </button>
          ${cert.verifyUrl ? `
            <a href="${cert.verifyUrl}" target="_blank" rel="noopener noreferrer" class="card-action-btn" onclick="event.stopPropagation();" title="Verify Online">
              <span>Verify</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
            </a>
          ` : ''}
          ${cert.pdf ? `
            <a href="${cert.pdf}" download class="card-action-btn" onclick="event.stopPropagation();" title="Download Certificate PDF">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
              <span>PDF</span>
            </a>
          ` : ''}
        </div>
      </div>
    `;

    // 3D Tilt handler on desktop
    attach3DTilt(card);

    grid.appendChild(card);
  });
}

/* ==========================================================================
   3. 3D PERSPECTIVE TILT ON HOVER
   ========================================================================== */
function attach3DTilt(card) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -6;
    const rotateY = ((x - centerX) / centerX) * 6;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
}

/* ==========================================================================
   4. DECK CLICK & THE FLIP LOGO FLIGHT ANIMATION
   ========================================================================== */
function setupDeckInteractions() {
  const deckStack = document.getElementById('deckStack');
  const restackNavBtn = document.getElementById('navRestackBtn');
  const restackFloatBtn = document.getElementById('floatStackBtn');

  if (deckStack) {
    deckStack.addEventListener('click', () => {
      if (!isDealt && !isAnimating) {
        dealCardsAndFlyLogos();
      }
    });
  }

  if (restackNavBtn) {
    restackNavBtn.addEventListener('click', () => {
      if (isDealt && !isAnimating) {
        stackDeckBack();
      }
    });
  }

  if (restackFloatBtn) {
    restackFloatBtn.addEventListener('click', () => {
      if (isDealt && !isAnimating) {
        stackDeckBack();
      }
    });
  }
}

/**
 * Deal Cards & Execute the Curved FLIP Logo Flight
 */
function dealCardsAndFlyLogos() {
  isAnimating = true;
  const deckStage = document.getElementById('deckStage');
  const gridStage = document.getElementById('certGridStage');
  const filtersWrap = document.getElementById('certFiltersWrap');
  const restackBtn = document.getElementById('navRestackBtn');
  const floatingToolbar = document.getElementById('certFloatingToolbar');
  const statusText = document.getElementById('navStatusText');
  const flightCanvas = document.getElementById('logoFlightCanvas');

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Gather initial coordinates of each logo in the badge cluster
  const clusterLogos = document.querySelectorAll('.cluster-logo-badge');
  const flightPaths = [];

  clusterLogos.forEach(logoEl => {
    const certId = logoEl.getAttribute('data-cert-id');
    const startRect = logoEl.getBoundingClientRect();
    const imgSrc = logoEl.querySelector('img').src;
    flightPaths.push({
      certId,
      startRect,
      imgSrc,
      logoEl
    });
  });

  // 2. Hide Deck & Reveal Grid Stage
  if (deckStage) deckStage.classList.add('hidden-stage');
  if (gridStage) gridStage.classList.add('active');
  if (filtersWrap) filtersWrap.classList.add('visible');
  if (restackBtn) restackBtn.style.display = 'inline-flex';
  if (floatingToolbar) floatingToolbar.classList.add('visible');
  if (statusText) statusText.textContent = 'Certifications Dealt · Click any card to zoom';

  const cards = document.querySelectorAll('.cert-card');

  if (prefersReduced || typeof gsap === 'undefined') {
    // Simple instant reveal for reduced motion or without GSAP
    cards.forEach(c => {
      c.style.opacity = '1';
      c.style.transform = 'none';
      const items = c.querySelectorAll('.learned-item');
      items.forEach(it => it.classList.add('revealed'));
    });
    isDealt = true;
    isAnimating = false;
    return;
  }

  // 3. Measure target logo destinations on the revealed grid cards
  flightPaths.forEach(item => {
    const targetSlot = document.getElementById(`target-logo-${item.certId}`);
    if (targetSlot) {
      item.targetRect = targetSlot.getBoundingClientRect();
      targetSlot.style.opacity = '0'; // will be revealed upon landing
    }
  });

  // 4. Staggered Card Deal from Deck Center to Grid Coordinates
  const deckCenter = deckStage.getBoundingClientRect();
  const deckCenterX = deckCenter.left + deckCenter.width / 2;
  const deckCenterY = deckCenter.top + deckCenter.height / 2;

  cards.forEach((card, i) => {
    const cardRect = card.getBoundingClientRect();
    const startX = deckCenterX - (cardRect.left + cardRect.width / 2);
    const startY = deckCenterY - (cardRect.top + cardRect.height / 2);

    // Initial origin state
    gsap.set(card, {
      x: startX,
      y: startY,
      rotation: (i % 2 === 0 ? 1 : -1) * (4 + i * 2),
      scale: 0.65,
      opacity: 0
    });

    // Animate to final grid position with spring motion
    gsap.to(card, {
      x: 0,
      y: 0,
      rotation: 0,
      scale: 1,
      opacity: 1,
      duration: 0.95,
      delay: i * 0.08,
      ease: 'back.out(1.4)',
      onComplete: () => {
        // Sequentially reveal "What I Learned" bullet points
        const items = card.querySelectorAll('.learned-item');
        items.forEach((item, itemIdx) => {
          setTimeout(() => {
            item.classList.add('revealed');
          }, itemIdx * 70);
        });
      }
    });
  });

  // 5. The FLIP Logo Flight Trajectory
  flightCanvas.innerHTML = '';

  flightPaths.forEach((flight, idx) => {
    if (!flight.targetRect) return;

    // Create animated clone
    const clone = document.createElement('div');
    clone.className = 'flying-logo-clone';
    clone.innerHTML = `<img src="${flight.imgSrc}" alt="Flying Logo">`;
    flightCanvas.appendChild(clone);

    // Start at cluster position
    gsap.set(clone, {
      x: flight.startRect.left,
      y: flight.startRect.top,
      width: flight.startRect.width,
      height: flight.startRect.height,
      rotation: 0,
      scale: 1,
      opacity: 1
    });

    // Control point for smooth curved Bezier arc
    const dx = flight.targetRect.left - flight.startRect.left;
    const dy = flight.targetRect.top - flight.startRect.top;
    const arcHeight = (idx % 2 === 0 ? -1 : 1) * Math.min(80, Math.abs(dx) * 0.25);
    const midX = flight.startRect.left + dx * 0.5;
    const midY = flight.startRect.top + dy * 0.5 + arcHeight;

    const tl = gsap.timeline({
      delay: idx * 0.07,
      onComplete: () => {
        // Land into target slot with spring bounce
        const targetSlot = document.getElementById(`target-logo-${flight.certId}`);
        if (targetSlot) {
          targetSlot.style.opacity = '1';
          gsap.fromTo(targetSlot, 
            { scale: 1.35, rotation: 8 }, 
            { scale: 1, rotation: 0, duration: 0.45, ease: 'back.out(2)' }
          );
        }
        clone.remove();
        if (idx === flightPaths.length - 1) {
          isDealt = true;
          isAnimating = false;
        }
      }
    });

    // Curved Flight Animation
    tl.to(clone, {
      duration: 0.85,
      ease: 'power2.out',
      keyframes: [
        {
          x: midX,
          y: midY,
          scale: 1.25,
          rotation: (idx % 2 === 0 ? 15 : -15)
        },
        {
          x: flight.targetRect.left,
          y: flight.targetRect.top,
          scale: 1,
          rotation: 0
        }
      ]
    });
  });
}

/**
 * Stack Deck Back Animation (Reverse FLIP)
 */
function stackDeckBack() {
  isAnimating = true;
  const deckStage = document.getElementById('deckStage');
  const gridStage = document.getElementById('certGridStage');
  const filtersWrap = document.getElementById('certFiltersWrap');
  const restackBtn = document.getElementById('navRestackBtn');
  const floatingToolbar = document.getElementById('certFloatingToolbar');
  const statusText = document.getElementById('navStatusText');
  const cards = document.querySelectorAll('.cert-card');

  // Fade out what-I-learned points
  document.querySelectorAll('.learned-item').forEach(it => it.classList.remove('revealed'));

  // Animate cards back to deck center
  if (typeof gsap !== 'undefined') {
    gsap.to(cards, {
      scale: 0.7,
      opacity: 0,
      duration: 0.5,
      stagger: 0.05,
      ease: 'power2.in',
      onComplete: () => {
        finalizeDeckStack();
      }
    });
  } else {
    finalizeDeckStack();
  }

  function finalizeDeckStack() {
    if (gridStage) gridStage.classList.remove('active');
    if (filtersWrap) filtersWrap.classList.remove('visible');
    if (floatingToolbar) floatingToolbar.classList.remove('visible');
    if (restackBtn) restackBtn.style.display = 'none';

    if (deckStage) {
      deckStage.classList.remove('hidden-stage');
      gsap.fromTo(deckStage, { scale: 0.9, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6, ease: 'back.out(1.2)' });
    }

    if (statusText) statusText.textContent = 'Interactive 3D Deck · Click to Deal';

    // Reset card transforms
    cards.forEach(c => {
      c.style.transform = '';
      c.style.opacity = '';
    });

    isDealt = false;
    isAnimating = false;
  }
}

/* ==========================================================================
   5. FILTERS & SEARCH
   ========================================================================== */
function setupFiltersAndSearch() {
  const filterBtns = document.querySelectorAll('.filter-pill');
  const searchInput = document.getElementById('certSearchInput');

  let currentCategory = 'all';
  let currentSearch = '';

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCategory = btn.getAttribute('data-filter');
      applyFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      currentSearch = e.target.value.toLowerCase().trim();
      applyFilters();
    });
  }

  function applyFilters() {
    const cards = document.querySelectorAll('.cert-card');
    cards.forEach(card => {
      const id = card.getAttribute('data-id');
      const category = card.getAttribute('data-category').toLowerCase();
      const issuer = card.getAttribute('data-issuer').toLowerCase();
      const text = card.textContent.toLowerCase();

      let matchesCat = false;
      if (currentCategory === 'all') matchesCat = true;
      else if (currentCategory === 'sih' && (category.includes('hackathon') || issuer.includes('sih'))) matchesCat = true;
      else if (currentCategory === 'codechef' && (category.includes('competitive') || issuer.includes('codechef'))) matchesCat = true;
      else if (currentCategory === 'cloud' && (category.includes('cloud') || issuer.includes('oracle'))) matchesCat = true;
      else if (currentCategory === 'enterprise' && (category.includes('enterprise') || issuer.includes('redhat'))) matchesCat = true;
      else if (currentCategory === 'se' && (category.includes('software engineering') || text.includes('software engineering'))) matchesCat = true;
      else if (currentCategory === 'agile' && (category.includes('agile') || category.includes('devops') || text.includes('devops'))) matchesCat = true;

      const matchesSearch = currentSearch === '' || text.includes(currentSearch);

      if (matchesCat && matchesSearch) {
        card.style.display = 'flex';
        gsap.to(card, { opacity: 1, scale: 1, duration: 0.3 });
      } else {
        card.style.display = 'none';
        card.style.opacity = '0';
      }
    });
  }
}

/* ==========================================================================
   6. LIGHTBOX ZOOM MODAL
   ========================================================================== */
function setupLightbox() {
  const overlay = document.getElementById('certLightboxOverlay');
  const closeBtn = document.getElementById('lightboxCloseBtn');

  if (closeBtn) {
    closeBtn.addEventListener('click', closeLightbox);
  }

  if (overlay) {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });
}

window.openLightbox = function(certId) {
  const cert = certificationsData.find(c => c.id === certId);
  if (!cert) return;

  const overlay = document.getElementById('certLightboxOverlay');
  const modalBody = document.getElementById('lightboxModalBody');
  if (!overlay || !modalBody) return;

  const learnedHtml = cert.whatILearned
    ? cert.whatILearned.map(p => `<li><span class="learned-diamond">◆</span><span>${p}</span></li>`).join('')
    : '';

  modalBody.innerHTML = `
    <div class="lightbox-preview-wrap">
      <img class="lightbox-preview-img" src="${cert.fallbackImage || cert.image}" alt="${cert.title}">
    </div>

    <div class="lightbox-info-row">
      <div>
        <div style="display:flex; align-items:center; gap:0.6rem; margin-bottom:0.6rem;">
          <img src="${cert.issuerLogo}" alt="${cert.issuer}" style="width:28px; height:28px; border-radius:50%;">
          <span class="cert-issuer-pill" style="border-left: 3px solid ${cert.accentColor}; font-size:0.78rem;">${cert.issuer}</span>
          <span class="cert-verified-pill" style="font-size:0.78rem;">✓ Verified Credential</span>
        </div>
        <h2 class="lightbox-title">${cert.title}</h2>
        <div class="lightbox-meta-tag">
          <span>Credential ID: <strong>${cert.credentialId}</strong></span> · 
          <span>Issued: <strong>${cert.issueDate}</strong></span> · 
          <span>${cert.validUntil || 'Active'}</span>
        </div>
      </div>
    </div>

    <div class="cert-learned-section" style="margin-top: 1.5rem;">
      <div class="learned-heading">Verified Curriculum Highlights</div>
      <ul class="learned-list" style="opacity: 1;">
        ${learnedHtml}
      </ul>
    </div>

    <div class="lightbox-actions">
      ${cert.verifyUrl ? `
        <a href="${cert.verifyUrl}" target="_blank" rel="noopener noreferrer" class="card-action-btn primary" style="flex: initial; padding: 0.65rem 1.4rem;">
          <span>Verify on Official Portal</span>
          <span>↗</span>
        </a>
      ` : ''}
      ${cert.pdf ? `
        <a href="${cert.pdf}" download class="card-action-btn" style="flex: initial; padding: 0.65rem 1.4rem;">
          <span>Download Certificate PDF</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
        </a>
      ` : ''}
      <button class="card-action-btn" onclick="closeLightbox()" style="flex: initial; padding: 0.65rem 1.25rem;">
        <span>Close</span>
      </button>
    </div>
  `;

  overlay.classList.add('active');
  overlay.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
};

window.closeLightbox = function() {
  const overlay = document.getElementById('certLightboxOverlay');
  if (overlay) {
    overlay.classList.remove('active');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
};

/* ==========================================================================
   7. THEME SWITCHER
   ========================================================================== */
function setupThemeToggle() {
  const themeBtn = document.getElementById('themeToggleBtn');
  const themeIcon = document.getElementById('themeIcon');
  const htmlEl = document.documentElement;

  const savedTheme = localStorage.getItem('bg_portfolio_theme') || 'light';
  htmlEl.setAttribute('data-theme', savedTheme);
  if (themeIcon) themeIcon.textContent = savedTheme === 'light' ? '☀️' : '🌙';

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const current = htmlEl.getAttribute('data-theme') || 'light';
      const next = current === 'light' ? 'dark' : 'light';
      htmlEl.setAttribute('data-theme', next);
      localStorage.setItem('bg_portfolio_theme', next);
      if (themeIcon) themeIcon.textContent = next === 'light' ? '☀️' : '🌙';
    });
  }
}

/* ==========================================================================
   8. RESIZE RESILIENCE
   ========================================================================== */
function setupResizeHandler() {
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (isDealt) {
        // Ensure cards reset any temporary animation transforms
        document.querySelectorAll('.cert-card').forEach(c => {
          c.style.transform = '';
        });
      }
    }, 150);
  });
}
