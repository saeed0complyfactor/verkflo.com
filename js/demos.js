// Interactive demos (sample data) placed into site pages. Each demo lives in /demos/ and runs in an iframe that
// reports its own height. Map: [selector, demo, mode, query]; replace = hide the current visual and show the demo
// in its place, after = add below, append = add at the end.
const SRC = '/demos/';
const MAP = {
  '/': [
    ['#product .stage', 'compile', 'replace'],
    ['#build-card', 'trace', 'replace'],
    ['#review .bento', 'run', 'replace'],
    ['#channels .chan-layout', 'review', 'replace'],
    ['#oversight [data-insights]', 'autonomy', 'replace'],
    ['#controls .section__head', 'audit', 'after'],
    ['#rules .router', 'canvas', 'replace'],
    ['#integrations .integrations', 'connections', 'replace'],
  ],
  '/platform/': [
    ['#build', 'questions', 'append'],
    ['#versions', 'versions', 'append'],
    ['#versions', 'scenarios', 'append'],
    ['#review', 'operations', 'append'],
    ['#channels', 'respond', 'append'],
  ],
  '/use-cases/': [['.uc-band', 'templates', 'after']],
  '/kyc-automation/': [['[aria-labelledby="steps-title"]', 'run', 'append']],
  '/kyb-automation/': [['[aria-labelledby="steps-title"]', 'canvas', 'append', 'p=kyb']],
  '/aml-automation/': [['[aria-labelledby="screening-title"]', 'review', 'append']],
  '/compliance-operations-automation/': [['[aria-labelledby="intro-title"]', 'operations', 'append']],
  '/banking-operations-automation/': [['[aria-labelledby="intro-title"]', 'respond', 'append']],
  '/fintech-operations-automation/': [['[aria-labelledby="intro-title"]', 'templates', 'append']],
  '/integrations/': [['[aria-labelledby="live-title"]', 'connections', 'append']],
  '/security/': [['#controls .section__head', 'audit', 'after']],
};
const NAMES = { review: 'Blind review', run: 'Run replay', canvas: 'Procedure canvas', trace: 'Step to source', versions: 'Version diff', compile: 'Compile a procedure', autonomy: 'Earning autonomy',
  questions: 'Compile questions', scenarios: 'Test scenarios', operations: 'Operations', audit: 'Audit log', connections: 'Connections', respond: 'Customer request', templates: 'Templates' };


document.head.insertAdjacentHTML('beforeend', `<style>
  .vk-demo { margin: 24px 0; }
  .vk-demo iframe { display: block; width: 100%; height: 640px; border: 0; border-radius: 14px; background: #fafafa; }
</style>`);

const frames = new Map();
for (const [sel, name, mode, query] of MAP[location.pathname] ?? []) {
  const target = document.querySelector(sel);
  if (!target) continue;
  const fig = document.createElement('figure');
  fig.className = 'vk-demo';
  fig.innerHTML = `<iframe src="${SRC}${name}.html?embed${query ? `&${query}` : ''}" title="${NAMES[name]}, interactive demo with sample data" loading="lazy"></iframe>`;
  if (mode === 'append') target.append(fig);
  else { target.after(fig); if (mode === 'replace') target.hidden = true; }
  frames.set(`${SRC}${name}.html`, fig.querySelector('iframe'));
}
addEventListener('message', (e) => {
  const f = e.origin === location.origin && frames.get(e.data?.vkProto);
  if (f) f.style.height = `${Math.min(Math.max(Number(e.data.h) || 0, 320), 1400)}px`;
});
