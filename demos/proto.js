// Shared helpers for the website demos: icons, escaping, and the ?embed height report.
const VK = window.VK;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const icon = (name, cls = '') => `<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true">${VK.icons[name]}</svg>`;
const STEP = {
  fetch: ['cloud-download', 'Fetch', 'var(--info)', 'var(--info-bg)', 'var(--info-border)'],
  extract: ['scan-text', 'Extract', 'var(--ok)', 'var(--ok-bg)', 'var(--ok-border)'],
  compare: ['scale', 'Compare', 'var(--primary-strong)', 'var(--primary-tint)', 'var(--primary-line)'],
  decide: ['split', 'Decide', 'var(--warn)', 'var(--warn-bg)', 'var(--warn-border)'],
  review: ['user-check', 'Review', 'var(--accent)', 'var(--accent-bg)', 'var(--accent-border)'],
  conclude: ['flag', 'Conclude', '#fff', 'var(--ink)', 'var(--ink)'],
};
const stepOf = (id) => VK.steps.find((s) => s.id === id);
const fmtMs = (ms) => (ms < 1000 ? `${ms} ms` : `${(ms / 1000).toFixed(1)} s`);
const fmtUsd = (v) => (Number(v) ? `$${Number(v).toFixed(2)}` : '');
const show = (v) => (typeof v === 'object' ? JSON.stringify(v) : String(v));
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait = (ms) => new Promise((r) => setTimeout(r, reduced ? 0 : ms));

// ?embed: shown inside a site page. No prototype bar, and the page reports its height so the iframe can fit it.
const EMBED = new URLSearchParams(location.search).has('embed');
if (EMBED) {
  document.body.classList.add('embed');
  // Content changes also report, since resize callbacks can stall in background or throttled frames.
  let lastH = 0;
  const post = () => { const h = document.body.offsetHeight; if (h !== lastH) parent.postMessage({ vkProto: location.pathname, h: (lastH = h) }, '*'); };
  new ResizeObserver(post).observe(document.body);
  new MutationObserver(post).observe(document.body, { childList: true, subtree: true, attributes: true, characterData: true });
}
