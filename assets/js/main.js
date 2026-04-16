/* ============================================================
   CLI Portfolio — main.js
   ============================================================ */

'use strict';

/* ---------- ASCII Banner ---------- */
(function renderBanner() {
  const el = document.getElementById('ascii-banner');
  if (!el) return;
  el.textContent = [
    '░░░░░ ░░░░░ ░░░░░ ░     ░ ░░░░░ ░ ░░░░░ ░░░░░ ░',
    '░   ░ ░   ░ ░     ░     ░ ░   ░ ░ ░   ░ ░   ░ ░',
    '▒   ▒ ▒   ▒ ▒▒▒▒▒ ▒▒▒▒▒ ▒   ▒ ▒ ▒▒▒▒▒ ▒▒▒▒▒ ▒',
    '▒   ▒ ▒   ▒ ▒     ▒   ▒ ▒   ▒ ▒ ▒   ▒ ▒   ▒ ▒',
    '▓   ▓ ▓   ▓ ▓▓▓▓▓ ▓   ▓ ▓   ▓ ▓ ▓   ▓ ▓   ▓ ▓',
    ' ▓▓▓▓  ▓▓▓▓ ▓▓▓▓▓ ▓▓▓▓▓  ▓▓▓▓ ▓ ▓▓▓▓▓ ▓▓▓▓▓ ▓'
  ].join('\n');
})();

/* ---------- Mobile hamburger ---------- */
(function mobileNav() {
  const btn    = document.getElementById('nav-hamburger');
  const menu   = document.getElementById('nav-mobile');
  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    btn.classList.toggle('open', isOpen);
    btn.setAttribute('aria-expanded', String(isOpen));
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!btn.contains(e.target) && !menu.contains(e.target)) {
      menu.classList.remove('open');
      btn.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    }
  });

  // Close on link click
  menu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      menu.classList.remove('open');
      btn.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    });
  });
})();

/* ---------- Background grid lines (generated in JS for exact count) ---------- */
(function buildGrid() {
  const container = document.getElementById('bg-grid');
  if (!container) return;
  const count = 120;
  const frag = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const div = document.createElement('div');
    div.className = 'bg-grid-line';
    frag.appendChild(div);
  }
  container.appendChild(frag);
})();
