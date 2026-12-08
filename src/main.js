import './styles.css';
import {
  CARTRIDGE_PARTS,
  CAMERA_COMPATIBILITY,
  BOM_ITEMS,
  FAQ_ITEMS,
} from './data.js';
import { createCartridgeViewer } from './cartridge3d.js';

// Progressive enhancement for scroll reveal + never-blank safety fallback
document.documentElement.classList.add('js-ready');
const revealEls = Array.from(document.querySelectorAll('.reveal'));
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
  );
  revealEls.forEach((el) => io.observe(el));
  // Safety fallback so nothing ever remains hidden
  setTimeout(() => {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }, 2400);
} else {
  revealEls.forEach((el) => el.classList.add('is-visible'));
}

// =========================================================================
// Mobile Navigation Toggle
// =========================================================================
const menuToggle = document.getElementById('menuToggle');
const mobileNav = document.getElementById('mobileNav');
if (menuToggle && mobileNav) {
  menuToggle.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!open));
    mobileNav.hidden = open;
  });
  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileNav.hidden = true;
    });
  });
}

// =========================================================================
// Interactive 3D Cartridge Explorer + Inspector + Scroll Choreography
// =========================================================================
const viewportEl = document.getElementById('cartridgeViewport');
const explodeSlider = document.getElementById('explodeSlider');
const explodePct = document.getElementById('explodePct');
const explodeToggleBtn = document.getElementById('explodeToggleBtn');
const scrollSyncBtn = document.getElementById('scrollSyncBtn');
const partListEl = document.getElementById('partList');
const partDetailEl = document.getElementById('partDetailCard');
const clearPartBtn = document.getElementById('clearPartBtn');
const workbenchTrack = document.getElementById('cartridge');
const presetButtons = Array.from(document.querySelectorAll('.preset-btn'));

let selectedPartId = null;
let hoveredPartId = null;
let scrollSyncEnabled = true;
let currentSliderRatio = 0;

function renderPartList() {
  partListEl.innerHTML = CARTRIDGE_PARTS.map(
    (part) => `
      <button
        type="button"
        class="part-row ${selectedPartId === part.id ? 'is-selected' : ''} ${hoveredPartId === part.id ? 'is-hovered' : ''}"
        data-part-id="${part.id}"
        role="listitem"
      >
        <span class="part-row-left">
          <span class="part-code">${part.code}</span>
          <span class="part-name">${part.shortName}</span>
        </span>
        <span class="part-mass">${part.mass}</span>
      </button>
    `
  ).join('');

  partListEl.querySelectorAll('.part-row').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.partId;
      setScrollSync(false);
      viewer.focusPart(selectedPartId === id ? null : id);
    });
  });
}

function renderPartDetail(partId) {
  clearPartBtn.hidden = !partId;
  if (!partId) {
    partDetailEl.innerHTML = `
      <div class="detail-header">
        <h3>Complete Cartridge Assembly</h3>
        <span class="mono-label">52.0 g TARGET</span>
      </div>
      <div class="detail-specs">
        <div class="detail-spec-item">
          <span>Outer Shell</span>
          <strong>Ø25.4 × 47.5 mm</strong>
        </div>
        <div class="detail-spec-item">
          <span>Sensor Sled</span>
          <strong>1.85 mm height</strong>
        </div>
        <div class="detail-spec-item detail-spec-wide">
          <span>Architecture</span>
          <strong>6 modular sub-assemblies · Zero external brick</strong>
        </div>
      </div>
      <p class="detail-summary">
        Drag to orbit the cartridge in 3D, scrub the separation slider, or click any component
        directly on the model or ledger above to inspect its mechanical and electrical role.
      </p>
      <p class="detail-body">
        All internal geometry follows ISO 1007 135-cassette dimensions so ROLL drops cleanly into
        standard mechanical 35mm supply chambers while seating an APS-C BSI CMOS sensor directly on
        the inner film guide rails.
      </p>
    `;
    return;
  }

  const part = CARTRIDGE_PARTS.find((p) => p.id === partId);
  if (!part) return;
  partDetailEl.innerHTML = `
    <div class="detail-header">
      <h3>${part.name}</h3>
      <span class="part-code">${part.code}</span>
    </div>
    <div class="detail-specs">
      <div class="detail-spec-item">
        <span>Envelope</span>
        <strong>${part.dimensions}</strong>
      </div>
      <div class="detail-spec-item">
        <span>Target Mass</span>
        <strong>${part.mass}</strong>
      </div>
      <div class="detail-spec-item detail-spec-wide">
        <span>Materials</span>
        <strong>${part.material}</strong>
      </div>
    </div>
    <p class="detail-summary">${part.summary}</p>
    <p class="detail-body">${part.detail}</p>
  `;
}

function updateExplodeUI(ratio) {
  currentSliderRatio = Math.max(0, Math.min(1, ratio));
  const pct = Math.round(currentSliderRatio * 100);
  explodeSlider.value = String(pct);
  explodePct.textContent = `${pct}%`;
  explodeToggleBtn.textContent = pct >= 50 ? 'Assemble Parts' : 'Explode Parts';
}

function setScrollSync(enabled) {
  scrollSyncEnabled = enabled;
  scrollSyncBtn.classList.toggle('is-active', enabled);
  scrollSyncBtn.textContent = enabled ? 'Scroll Sync: ON' : 'Scroll Sync: OFF';
}

const viewer = createCartridgeViewer(viewportEl, {
  onSelectPart(partId) {
    selectedPartId = partId;
    renderPartList();
    renderPartDetail(partId);
  },
  onHoverPart(partId) {
    hoveredPartId = partId;
    partListEl.querySelectorAll('.part-row').forEach((row) => {
      row.classList.toggle('is-hovered', row.dataset.partId === partId);
    });
  },
  onExplodeChange(ratio) {
    updateExplodeUI(ratio);
  },
});

renderPartList();
renderPartDetail(null);

explodeSlider.addEventListener('input', () => {
  setScrollSync(false);
  const ratio = Number(explodeSlider.value) / 100;
  updateExplodeUI(ratio);
  viewer.setExplode(ratio);
});

explodeToggleBtn.addEventListener('click', () => {
  setScrollSync(false);
  const next = currentSliderRatio >= 0.5 ? 0 : 1;
  updateExplodeUI(next);
  viewer.setExplode(next);
  presetButtons.forEach((b) =>
    b.classList.toggle('is-active', b.dataset.preset === (next === 1 ? 'exploded' : 'assembled'))
  );
});

scrollSyncBtn.addEventListener('click', () => {
  setScrollSync(!scrollSyncEnabled);
  if (scrollSyncEnabled) handleScrollExplode();
});

clearPartBtn.addEventListener('click', () => {
  viewer.focusPart(null);
});

presetButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    setScrollSync(false);
    presetButtons.forEach((b) => b.classList.toggle('is-active', b === btn));
    viewer.setViewPreset(btn.dataset.preset);
  });
});

document.getElementById('zoomInBtn').addEventListener('click', () => viewer.zoomBy(-1.1));
document.getElementById('zoomOutBtn').addEventListener('click', () => viewer.zoomBy(1.1));
document.getElementById('resetCamBtn').addEventListener('click', () => {
  setScrollSync(false);
  presetButtons.forEach((b) => b.classList.toggle('is-active', b.dataset.preset === 'assembled'));
  viewer.resetView();
});

// Scroll-driven explode choreography on desktop sticky track
function handleScrollExplode() {
  if (!scrollSyncEnabled || !workbenchTrack || window.innerWidth <= 960) return;
  const rect = workbenchTrack.getBoundingClientRect();
  const scrollable = workbenchTrack.offsetHeight - window.innerHeight;
  if (scrollable <= 0) return;
  const progress = Math.max(0, Math.min(1, -rect.top / scrollable));
  updateExplodeUI(progress);
  viewer.setExplode(progress);
}

window.addEventListener('scroll', handleScrollExplode, { passive: true });

// =========================================================================
// Interactive Camera Compatibility Finder
// =========================================================================
const cameraSearch = document.getElementById('cameraSearch');
const cameraListEl = document.getElementById('cameraList');
const cameraDetailEl = document.getElementById('cameraDetail');
const filterChips = Array.from(document.querySelectorAll('.filter-chip'));

let activeTier = 'all';
let searchTerm = '';
let selectedCameraId = CAMERA_COMPATIBILITY[0].id;

function getFilteredCameras() {
  return CAMERA_COMPATIBILITY.filter((cam) => {
    const matchesTier = activeTier === 'all' || cam.tier === activeTier;
    const q = searchTerm.trim().toLowerCase();
    const matchesQuery =
      !q ||
      cam.brand.toLowerCase().includes(q) ||
      cam.model.toLowerCase().includes(q) ||
      cam.shutter.toLowerCase().includes(q);
    return matchesTier && matchesQuery;
  });
}

function renderCameraDetail(cam) {
  if (!cam) {
    cameraDetailEl.innerHTML = `
      <p class="section-lead">No cameras match that filter. Try clearing your search or checking our full COMPATIBILITY.md study.</p>
    `;
    return;
  }
  cameraDetailEl.innerHTML = `
    <div class="compat-detail-top">
      <div>
        <span class="mono-label">${cam.brand} · ${cam.loading}</span>
        <h3>${cam.brand} ${cam.model}</h3>
      </div>
      <span class="tier-pill tier-${cam.tier}">${cam.tierLabel}</span>
    </div>

    <div class="compat-facts">
      <div class="compat-fact">
        <span class="compat-fact-label">Shutter Architecture</span>
        <p>${cam.shutter}</p>
      </div>
      <div class="compat-fact">
        <span class="compat-fact-label">Channel &amp; Pressure Plate</span>
        <p>${cam.clearance}</p>
      </div>
      <div class="compat-fact">
        <span class="compat-fact-label">Sync Approach</span>
        <p>${cam.sync}</p>
      </div>
      <div class="compat-fact">
        <span class="compat-fact-label">Wind &amp; Advance</span>
        <p>${cam.advance}</p>
      </div>
      <div class="compat-fact detail-spec-wide">
        <span class="compat-fact-label">Viewfinder Framing (1.5× APS-C)</span>
        <p>${cam.framing}</p>
      </div>
    </div>

    <div class="compat-note">
      <strong>Engineering Note:</strong> ${cam.notes}
    </div>
  `;
}

function renderCameraList() {
  const list = getFilteredCameras();
  if (list.length > 0 && !list.some((c) => c.id === selectedCameraId)) {
    selectedCameraId = list[0].id;
  }

  if (list.length === 0) {
    cameraListEl.innerHTML = `<div style="padding: 20px; color: var(--ink-muted); font-size: 0.9rem;">No matching camera bodies in matrix.</div>`;
    renderCameraDetail(null);
    return;
  }

  cameraListEl.innerHTML = list
    .map(
      (cam) => `
      <button
        type="button"
        class="camera-option ${cam.id === selectedCameraId ? 'is-selected' : ''}"
        data-cam-id="${cam.id}"
        role="option"
        aria-selected="${cam.id === selectedCameraId}"
      >
        <span>
          <span class="camera-option-title">${cam.brand} ${cam.model}</span>
          <span class="camera-option-sub">${cam.loading}</span>
        </span>
        <span class="tier-pill tier-${cam.tier}">${cam.tier}</span>
      </button>
    `
    )
    .join('');

  cameraListEl.querySelectorAll('.camera-option').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedCameraId = btn.dataset.camId;
      renderCameraList();
    });
  });

  renderCameraDetail(list.find((c) => c.id === selectedCameraId));
}

cameraSearch.addEventListener('input', () => {
  searchTerm = cameraSearch.value;
  renderCameraList();
});

filterChips.forEach((chip) => {
  chip.addEventListener('click', () => {
    activeTier = chip.dataset.tier;
    filterChips.forEach((c) => c.classList.toggle('is-active', c === chip));
    renderCameraList();
  });
});

renderCameraList();

// =========================================================================
// BOM Table Render
// =========================================================================
const bomTableBody = document.getElementById('bomTableBody');
bomTableBody.innerHTML = BOM_ITEMS.map(
  (row) => `
    <tr>
      <th scope="row">${row.subsystem}</th>
      <td>${row.component}</td>
      <td class="mono-val">${row.proto10}</td>
      <td class="mono-val bom-highlight">${row.pilot1k}</td>
      <td class="mono-val">${row.scale5k}</td>
    </tr>
  `
).join('');

// =========================================================================
// Accessible FAQ Accordion
// =========================================================================
const faqListEl = document.getElementById('faqList');
faqListEl.innerHTML = FAQ_ITEMS.map(
  (item, idx) => `
    <div class="faq-item ${idx === 0 ? 'is-open' : ''}">
      <button
        type="button"
        class="faq-trigger"
        aria-expanded="${idx === 0 ? 'true' : 'false'}"
        aria-controls="faq-panel-${idx}"
      >
        <span>${item.q}</span>
        <span class="faq-icon" aria-hidden="true">+</span>
      </button>
      <div class="faq-answer" id="faq-panel-${idx}" ${idx === 0 ? '' : 'hidden'}>
        ${item.a}
      </div>
    </div>
  `
).join('');

faqListEl.querySelectorAll('.faq-trigger').forEach((btn) => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const panel = document.getElementById(btn.getAttribute('aria-controls'));
    const open = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!open));
    item.classList.toggle('is-open', !open);
    panel.hidden = open;
  });
});

// =========================================================================
// Honest Concept Waitlist Form (localStorage stub + dynamic mailto fallback)
// =========================================================================
const waitlistForm = document.getElementById('waitlistForm');
const waitlistEmail = document.getElementById('waitlistEmail');
const waitlistCamera = document.getElementById('waitlistCamera');
const waitlistStatus = document.getElementById('waitlistStatus');
const mailtoFallback = document.getElementById('mailtoFallback');

function updateMailtoHref() {
  const email = waitlistEmail.value.trim();
  const cam = waitlistCamera.value.trim() || 'Not specified';
  const body = encodeURIComponent(
    `ROLL Concept Interest\nEmail: ${email || '(reply-to)'}\nPrimary 35mm camera body: ${cam}\n\nPlease share Phase 1 benchtop & EVT updates.`
  );
  mailtoFallback.href = `mailto:roll-concept@battlettt.github.io?subject=${encodeURIComponent(
    'ROLL Digital Film — Concept Waitlist Interest'
  )}&body=${body}`;
}

waitlistEmail.addEventListener('input', updateMailtoHref);
waitlistCamera.addEventListener('input', updateMailtoHref);
updateMailtoHref();

// Restore saved local interest if returning visitor
try {
  const saved = JSON.parse(localStorage.getItem('roll_concept_waitlist') || 'null');
  if (saved && saved.email) {
    waitlistEmail.value = saved.email;
    if (saved.camera) waitlistCamera.value = saved.camera;
    waitlistStatus.textContent = `Saved locally on this device (${saved.email}${
      saved.camera ? ` · ${saved.camera}` : ''
    }). Use "Send via Email" anytime to transmit directly.`;
    updateMailtoHref();
  }
} catch {
  // Ignore storage errors in private contexts
}

waitlistForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = waitlistEmail.value.trim();
  const camera = waitlistCamera.value.trim();

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    waitlistStatus.classList.add('is-error');
    waitlistStatus.textContent = 'Please enter a valid email address.';
    waitlistEmail.focus();
    return;
  }

  waitlistStatus.classList.remove('is-error');
  try {
    localStorage.setItem(
      'roll_concept_waitlist',
      JSON.stringify({ email, camera, savedAt: new Date().toISOString() })
    );
  } catch {
    // Ignore storage quota issues
  }
  updateMailtoHref();
  waitlistStatus.textContent = `Interest recorded locally for ${email}${
    camera ? ` (${camera})` : ''
  }. Note: This is a static concept-stage form stub — click "Send via Email" if you want to email Marcel directly.`;
});
