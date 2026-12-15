// Takes the guide's screenshots from a running studio and saves them as PNG under images/.
//
//   node scripts/screenshots.mjs                 every shot
//   node scripts/screenshots.mjs map-overview    only the shots whose name contains this text
//
// Needs the community edition on http://localhost:4110 (or STUDIO_URL) (npm run dev in future-thinking-studio) and, for the
// member screens, the hosted mock on http://localhost:4120 (npm run dev:mock in the hosted edition's repository).
import { mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { launch } from './cdp.mjs';

const STUDIO = process.env.STUDIO_URL ?? 'http://localhost:4110';
const HOSTED = process.env.HOSTED_URL ?? 'http://localhost:4120';
const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'images');
mkdirSync(OUT, { recursive: true });

const STARTER = 'agency-growth-burnout';
const PDF_DIR = process.env.PDF_DIR ?? '/tmp/fts-guide-pdf';

/** Fresh storage, then the studio's own preference keys: English, light, default text size. */
async function open(b, base, path, prefs = {}) {
  // A fresh query string forces a real page load, even when only the #step would differ.
  await b.goto(`${base}/?fresh=${Date.now()}#/settings`, 800);
  const p = { locale: 'en', theme: 'light', ...prefs };
  await b.evaluate(`(() => {
    localStorage.clear(); sessionStorage.clear();
    localStorage.setItem('fts-locale', JSON.stringify({ state: { locale: ${JSON.stringify(p.locale)} }, version: 0 }));
    localStorage.setItem('fts-theme', JSON.stringify({ state: { theme: ${JSON.stringify(p.theme)} }, version: 0 }));
    ${p.preferences ? `localStorage.setItem('fts-preferences', JSON.stringify({ state: ${JSON.stringify(p.preferences)}, version: 0 }));` : ''}
  })()`);
  await b.goto(`${base}${path}`, 1200);
}

/** The centre of a variable card, found by its name on the canvas. */
async function card(b, name) {
  return b.evaluate(`(() => {
    const el = [...document.querySelectorAll('[data-factor-id]')].find((e) => e.textContent.includes(${JSON.stringify(name)}));
    const r = el.getBoundingClientRect();
    return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
  })()`);
}

/** The centre of a loop marker (R1, B2 ...) on the canvas. */
async function marker(b, code) {
  return b.evaluate(`(() => {
    const el = [...document.querySelectorAll('svg text')].find((e) => e.textContent.trim() === ${JSON.stringify(code)});
    const r = el.getBoundingClientRect();
    return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
  })()`);
}

/** Clicks the polarity mark of a link, which selects it. */
async function clickLink(b, id) {
  const r = await b.evaluate(`(() => {
    const g = document.querySelector('[data-link-visual="${id}"]') ?? document.querySelector('[data-link-id="${id}"]');
    const r = g.getBoundingClientRect();
    return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
  })()`);
  await b.clickAt(r.x, r.y);
}


/** The reference cases of "Reading a simulation", as share codes (scripts/reading-probe.ts writes them). */
const READING = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'reading-cases.json'), 'utf8'));
const reading = (id) => READING.find((c) => c.id === id);

async function viewport(b, width, height) {
  await b.send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1.5, mobile: false });
  await b.sleep(200);
}

/** Opens a reference case, follows its first carrier, and opens the simulation with the disturbance test filled in. */
async function disturbanceTest(b, c) {
  await open(b, STUDIO, `/?m=${c.code_b}#/map`);
  const w = await card(b, c.variables.find((v) => v.id === c.carriers[0]).label);
  await b.clickAt(w.x, w.y);
  await b.click('text=Simulate');
  await b.sleep(300);
  await b.click('text=Pause');
  await b.click('text=Test a disturbance');
  await b.sleep(300);
  const d = c.disturbance;
  await b.evaluate(`(() => {
    const f = document.querySelector('[data-disturbance]');
    const set = (el, v) => {
      Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), 'value').set.call(el, v);
      el.dispatchEvent(new Event(el.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true }));
    };
    set(f.querySelector('select'), ${JSON.stringify(d.factorId)});
    const [step, at] = f.querySelectorAll('input');
    set(step, ${JSON.stringify(String(d.delta))});
    set(at, ${JSON.stringify(String(d.time))});
  })()`);
  await b.sleep(200);
}

/** Runs the filled-in test to the end of the horizon at double speed, on the Full range. */
async function runTest(b, c) {
  await b.click('text=Run the test');
  await b.click('text=1×');
  await b.click('text=Full');
  for (let i = 0; i < 120; i++) {
    await b.sleep(500);
    const done = await b.evaluate(`[...document.querySelectorAll('span, div')].some((e) => e.textContent.trim() === 'Month ${c.horizon} of ${c.horizon}')`);
    if (done) break;
  }
  await b.sleep(300);
}

/** The curve of one reference case, on the enlarged chart. */
async function curve(b, id) {
  const c = reading(id);
  await disturbanceTest(b, c);
  await runTest(b, c);
  await b.click('[data-enlarge]');
  await viewport(b, 1100, 620);
  await b.sleep(500);
  await b.shot(join(OUT, `reading-${id}.png`));
  await viewport(b, 1280, 800);
}

/** Runs code against the studio's own store, imported by the exact module URL the page loaded. */
async function store(b, body) {
  return b.evaluate(`(async () => {
    const url = performance.getEntriesByType('resource').map((e) => e.name).find((n) => n.includes('/src/store/useStudio.ts'));
    const st = (await import(url)).useStudio;
    ${body}
  })()`);
}

/** Eight driving forces for the agency starter, over all five STEEP sectors (B-117, B-126). */
const FORCES = [
  ['AI adoption in the market', 'technological', 'uncertainty', 5],
  ['Client budgets', 'economic', 'uncertainty', 5],
  ['Shortage of senior creatives', 'social', 'predetermined', 4],
  ['Remote work as the norm', 'social', 'predetermined', 2],
  ['EU AI Act obligations', 'political', 'predetermined', 3],
  ['Clients ask for low-carbon campaigns', 'environmental', 'uncertainty', 3],
  ['Open-source AI tools', 'technological', 'predetermined', 3],
  ['Interest rates', 'economic', 'uncertainty', 2],
];
const addForces = (b) =>
  store(b, `for (const [name, category, kind, impact] of ${JSON.stringify(FORCES)}) st.getState().addForce({ name, category, kind, impact });`);

/** Signposts on the four scenarios of the agency starter, some tied to a variable (B-116). */
const SIGNPOSTS = {
  q1: [{ text: 'Clients pay extra for work labelled as made by people' }, { text: 'AI adoption stalls', factorId: 'ai-market', direction: 'below', threshold: 35 }],
  q2: [{ text: 'Briefs ask for AI-made variants as standard' }, { text: 'Client budgets keep rising', factorId: 'budgets', direction: 'above', threshold: 70 }, { text: 'Three competitors launch AI-first offers' }],
  q3: [{ text: 'Clients postpone campaign decisions to the next quarter' }],
  q4: [{ text: 'Prices for standard campaigns halve within a year' }, { text: '', factorId: 'ai-market', direction: 'above', threshold: 75 }],
};
const addSignposts = (b) =>
  store(b, `const m = st.getState().model.scenarioMatrix; const S = ${JSON.stringify(SIGNPOSTS)};
    st.getState().patchModel({ scenarioMatrix: { ...m, scenarios: Object.fromEntries(Object.entries(m.scenarios).map(([k, v]) => [k, { ...v, signposts: S[k] }])) } });`);

/** Waits until the run's time reading says this, for example "Month 24 of 24". */
async function until(b, reading) {
  for (let i = 0; i < 120; i++) {
    if (await b.evaluate(`[...document.querySelectorAll('[data-time-reading]')].some((e) => e.textContent.trim() === ${JSON.stringify(reading)})`)) break;
    await b.sleep(500);
  }
  await b.sleep(300);
}

/** Clicks a step in the Presentation's Steps panel by its title. */
const presentStep = (b, title) =>
  b.evaluate(`[...document.querySelectorAll('aside button')].find((e) => e.textContent.trim().endsWith(${JSON.stringify(title)})).click()`);

const shots = {
  // Getting started
  async 'first-model'(b) {
    // Your first model (B-093): its fourth walkthrough step, then the pushed reinforcing loop on the chart.
    await open(b, STUDIO, `/?starter=first-model#/present`);
    for (let i = 0; i < 3; i++) await b.key('ArrowRight');
    await b.sleep(500);
    await b.shot(join(OUT, 'first-model-walkthrough.png'));
    await open(b, STUDIO, `/?starter=first-model#/map`);
    await b.click('text=Simulate');
    for (let i = 0; i < 60 && !(await b.evaluate(`!!document.querySelector('[data-push-up]')`)); i++) await b.sleep(500);
    await b.click('[data-push-up]');
    for (let i = 0; i < 120; i++) {
      await b.sleep(500);
      const done = await b.evaluate(`[...document.querySelectorAll('span, div')].some((e) => e.textContent.trim() === 'Month 24 of 24')`);
      if (done) break;
    }
    await b.sleep(300);
    await b.shot(join(OUT, 'first-model-push.png'));
  },
  async 'layout-overview'(b) {
    await open(b, STUDIO, `/?starter=${STARTER}#/map`);
    await b.shot(join(OUT, 'layout-overview.png'));
  },
  async 'layout-sidebar-collapsed'(b) {
    await open(b, STUDIO, `/?starter=${STARTER}#/map`);
    await b.click('[aria-label="Collapse sidebar"]');
    await b.sleep(400);
    await b.shot(join(OUT, 'layout-sidebar-collapsed.png'));
  },
  async 'layout-panel-folded'(b) {
    await open(b, STUDIO, `/?starter=${STARTER}#/map`);
    const c = await card(b, 'Active clients');
    await b.clickAt(c.x, c.y);
    await b.sleep(300);
    await b.click('[aria-label="Collapse panel"]');
    await b.sleep(400);
    await b.shot(join(OUT, 'layout-panel-folded.png'));
  },
  // Projects
  async 'projects-my-models'(b) {
    await open(b, STUDIO, `/?starter=${STARTER}#/projects`);
    await b.click('text=New folder');
    await b.type('Workshop March');
    await b.click('text=Create');
    await b.sleep(400);
    await b.shot(join(OUT, 'projects-my-models.png'));
  },
  async 'projects-starters'(b) {
    await open(b, STUDIO, `/?starter=${STARTER}#/projects`);
    await b.click('text=Starter models');
    await b.sleep(400);
    await b.shot(join(OUT, 'projects-starters.png'));
  },
  async 'models-blank'(b) {
    await open(b, STUDIO, `/#/projects`);
    await b.click('text=New model');
    await b.sleep(600);
    await b.shot(join(OUT, 'models-blank.png'));
  },
  // Driving forces
  async 'forces-radar'(b) {
    await open(b, STUDIO, `/?starter=${STARTER}#/map`);
    await addForces(b);
    await b.click('text=Driving forces');
    await b.sleep(600);
    await b.shot(join(OUT, 'forces-radar.png'));
  },
  async 'forces-edit'(b) {
    await open(b, STUDIO, `/?starter=${STARTER}#/map`);
    await addForces(b);
    await b.click('text=Driving forces');
    await b.sleep(400);
    await b.click('text=Shortage of senior creatives');
    await b.sleep(500);
    await b.shot(join(OUT, 'forces-edit.png'));
  },
  // Models step
  async 'models-framing'(b) {
    await open(b, STUDIO, `/?starter=${STARTER}#/map`);
    await b.click('textarea', { nth: 0 });
    await b.type('Why does our service quality drop every time we grow faster?');
    await b.sleep(300);
    await b.shot(join(OUT, 'models-framing.png'));
  },
  async 'models-variable'(b) {
    await open(b, STUDIO, `/?starter=${STARTER}#/map`);
    const c = await card(b, 'Active clients');
    await b.clickAt(c.x, c.y);
    await b.shot(join(OUT, 'models-variable.png'));
  },
  async 'models-variable-fx'(b) {
    await open(b, STUDIO, `/?starter=${STARTER}#/map`);
    const c = await card(b, 'Active clients');
    await b.clickAt(c.x, c.y);
    await b.evaluate(`(() => { const t = document.querySelector('button[title="Exact values"]'); if (t.getAttribute('aria-pressed') !== 'true') t.click(); })()`);
    await b.sleep(300);
    await b.evaluate(`document.querySelector('aside .overflow-y-auto').scrollTop = 520`);
    await b.sleep(300);
    await b.shot(join(OUT, 'models-variable-fx.png'));
  },
  async 'models-formula-lookup'(b) {
    await open(b, STUDIO, `/?starter=${STARTER}#/map`);
    const c = await card(b, 'Service quality');
    await b.clickAt(c.x, c.y);
    await b.evaluate(`(() => { const t = document.querySelector('button[title="Exact values"]'); if (t.getAttribute('aria-pressed') !== 'true') t.click(); })()`);
    await b.sleep(300);
    await b.click('[data-help="factor.formula"] textarea');
    await b.evaluate(`document.execCommand('selectAll')`);
    await b.type('lookup([Team workload]; 0,90; 50,80; 75,45; 100,20)');
    await b.click('[data-formula-open]');
    await b.sleep(600);
    await b.shot(join(OUT, 'models-formula-lookup.png'));
  },
  async 'models-link'(b) {
    await open(b, STUDIO, `/?starter=${STARTER}#/map`);
    await clickLink(b, 'l10');
    await b.shot(join(OUT, 'models-link.png'));
    // This starter link already has exact values, so its ƒx section is open; open it when it is not.
    await b.evaluate(`(() => { const t = document.querySelector('button[title="Exact values"]'); if (t.getAttribute('aria-pressed') !== 'true') t.click(); })()`);
    await b.sleep(300);
    await b.evaluate(`document.querySelector('aside .overflow-y-auto').scrollTop = 2000`);
    await b.sleep(300);
    await b.shot(join(OUT, 'models-link-fx.png'));
  },
  async 'models-comment'(b) {
    await open(b, STUDIO, `/?starter=${STARTER}#/map`);
    await b.click('text=Comment');
    await b.sleep(400);
    await b.type('## Our story\nGrowth feels great until **quality** slips.\n- Who notices first?\n- How long does it take?');
    await b.sleep(300);
    await b.clickAt(930, 760);
    await b.sleep(400);
    const n = await b.locate('[data-note-id]');
    await b.drag({ x: n.x + n.w / 2, y: n.y + 12 }, { x: 390, y: 150 });
    await b.sleep(300);
    await b.shot(join(OUT, 'models-comment.png'));
    const m = await b.locate('[data-note-id]');
    await b.clickAt(m.x + m.w / 2, m.y + m.h / 2, 2);
    await b.sleep(400);
    await b.shot(join(OUT, 'models-comment-editing.png'));
  },
  async 'models-selection'(b) {
    await open(b, STUDIO, `/?starter=${STARTER}#/map`);
    await b.drag({ x: 270, y: 260 }, { x: 700, y: 590 });
    await b.sleep(300);
    await b.shot(join(OUT, 'models-selection.png'));
  },
  async 'models-marks-senge'(b) {
    await open(b, STUDIO, `/?starter=${STARTER}#/map`, { preferences: { polarityNotation: 'senge' } });
    await b.shot(join(OUT, 'models-marks-senge.png'));
  },
  // Simulate
  async 'simulate-running'(b) {
    await open(b, STUDIO, `/?starter=${STARTER}#/map`);
    await b.click('text=Simulate');
    await b.sleep(9000);
    await b.shot(join(OUT, 'simulate-running.png'));
  },
  async 'simulate-pulse'(b) {
    await open(b, STUDIO, `/?starter=${STARTER}#/map`);
    await b.click('text=Simulate');
    await b.sleep(2500);
    await b.click('text=Pause');
    const c = await card(b, 'Marketing push');
    await b.clickAt(c.x, c.y);
    await b.sleep(300);
    await b.shot(join(OUT, 'simulate-pulse.png'));
  },
  async 'simulate-predict'(b) {
    await open(b, STUDIO, `/?starter=${STARTER}#/map`);
    await b.click('text=Simulate');
    await b.sleep(500);
    await b.click('text=Pause');
    await b.click('[aria-label="Start over"]');
    await b.click('text=Predict first');
    await b.sleep(400);
    await b.shot(join(OUT, 'simulate-predict.png'));
    await b.click('text=Overshoot and collapse');
    await b.click('text=Simulate');
    await b.sleep(19000);
    await b.shot(join(OUT, 'simulate-compare.png'));
  },
  async 'simulate-chart-full'(b) {
    await open(b, STUDIO, `/?starter=${STARTER}#/map`);
    await b.click('text=Simulate');
    await b.sleep(19000);
    await b.click('text=Full');
    await b.sleep(400);
    await b.shot(join(OUT, 'simulate-chart-full.png'));
  },
  async 'simulate-controls'(b) {
    // The run header (B-131) and the time reading in the panel (B-111), then the enlarged chart with its time axis.
    await open(b, STUDIO, `/?starter=${STARTER}#/map`);
    await b.click('text=Simulate');
    await until(b, 'Month 27 of 36');
    await b.click('text=Pause');
    await b.sleep(300);
    await b.shot(join(OUT, 'simulate-controls.png'));
    await b.click('[data-enlarge]');
    await b.sleep(700);
    await b.shot(join(OUT, 'simulate-enlarged.png'));
  },
  async 'simulate-resting'(b) {
    // A loop of two new variables at As today, which stays at rest while the rest of the agency moves (B-108).
    await open(b, STUDIO, `/?starter=${STARTER}#/map`);
    await store(b, `const s = st.getState();
      const a = s.addFactor({ x: 370, y: 580 }, 'Team morale');
      const c = s.addFactor({ x: 660, y: 580 }, 'Peer support');
      s.addLink(a, c); s.addLink(c, a); s.select(null);`);
    await b.sleep(300);
    await b.click('text=Simulate');
    await until(b, 'Month 27 of 36');
    await b.click('text=Pause');
    await b.click('text=Fit to screen');
    await b.sleep(600);
    await b.shot(join(OUT, 'simulate-resting.png'));
  },
  async 'simulate-limit-cues'(b) {
    // Your first model pushed up with No limits on: the cards and the chart say how far past 100 it runs (B-112).
    await open(b, STUDIO, `/?starter=first-model#/map`);
    await b.click('text=Simulate');
    for (let i = 0; i < 60 && !(await b.evaluate(`!!document.querySelector('[data-push-up]')`)); i++) await b.sleep(500);
    await b.click('text=No limits');
    await b.click('text=Full');
    await b.click('[data-push-up]');
    await until(b, 'Month 24 of 24');
    await b.shot(join(OUT, 'simulate-limit-cues.png'));
  },
  // Reading a simulation
  async 'reading-at-rest'(b) {
    await open(b, STUDIO, `/?m=${reading('exponential-growth').code_a}#/map`);
    await b.click('text=Simulate');
    await b.sleep(2500);
    await b.click('[aria-label="Fit to screen"]');
    await b.sleep(400);
    await b.shot(join(OUT, 'reading-at-rest.png'));
  },
  async 'reading-disturbance'(b) {
    await disturbanceTest(b, reading('exponential-growth'));
    await b.click('[aria-label="Fit to screen"]');
    await b.sleep(400);
    await b.shot(join(OUT, 'reading-disturbance.png'));
  },
  async 'reading-limit-marker'(b) {
    const c = reading('exponential-growth');
    await disturbanceTest(b, c);
    await runTest(b, c);
    await b.click('[data-enlarge]');
    await viewport(b, 1100, 620);
    await b.sleep(500);
    await b.click('[role=dialog] [data-held="population"] button');
    await b.sleep(300);
    await b.shot(join(OUT, 'reading-limit-marker.png'));
    await viewport(b, 1280, 800);
  },
  async 'reading-pace'(b) {
    const c = reading('exponential-growth');
    await viewport(b, 1280, 900);
    await disturbanceTest(b, c);
    await runTest(b, c);
    await b.evaluate(`document.querySelector('[data-pace-note]')?.scrollIntoView({ block: 'end' })`);
    await b.sleep(300);
    await b.shot(join(OUT, 'reading-pace-notice.png'));
    await b.click('text=Slow down time');
    await b.sleep(300);
    await b.click('text=Full');
    for (let i = 0; i < 120; i++) {
      await b.sleep(500);
      const done = await b.evaluate(`[...document.querySelectorAll('span, div')].some((e) => e.textContent.trim() === 'Month ${c.horizon} of ${c.horizon}')`);
      if (done) break;
    }
    await b.sleep(300);
    await b.click('[data-enlarge]');
    await viewport(b, 1100, 620);
    await b.sleep(500);
    await b.shot(join(OUT, 'reading-pace-slowed.png'));
    await viewport(b, 1280, 800);
  },
  async 'reading-expected'(b) {
    await viewport(b, 1280, 900);
    await open(b, STUDIO, `/?starter=${STARTER}#/map`);
    await b.click('text=Simulate');
    await b.click('text=1×');
    await b.sleep(9000);
    await b.evaluate(`document.querySelector('[data-expected-note]')?.scrollIntoView({ block: 'end' })`);
    await b.sleep(300);
    await b.shot(join(OUT, 'reading-expected.png'));
    await viewport(b, 1280, 800);
  },
  ...Object.fromEntries(READING.map((c) => [`reading-${c.id}`, (b) => curve(b, c.id)])),
  // Feedback loops
  async 'loops-loop'(b) {
    await open(b, STUDIO, `/?starter=${STARTER}#/map`);
    const m = await marker(b, 'B2');
    await b.clickAt(m.x, m.y);
    await b.shot(join(OUT, 'loops-loop.png'));
    await b.evaluate(`document.querySelector('aside .overflow-y-auto').scrollTop = 2000`);
    await b.sleep(300);
    await b.shot(join(OUT, 'loops-loop-archetype.png'));
  },
  async 'loops-overview'(b) {
    await open(b, STUDIO, `/?starter=${STARTER}#/map`);
    await b.evaluate(`document.querySelector('aside .overflow-y-auto').scrollTop = 2000`);
    await b.sleep(300);
    await b.shot(join(OUT, 'loops-overview.png'));
  },
  // Scenarios, wind tunnel, presentation
  async 'scenarios-matrix'(b) {
    await open(b, STUDIO, `/?starter=${STARTER}#/futures`);
    await b.shot(join(OUT, 'scenarios-matrix.png'));
  },
  async 'scenarios-setup'(b) {
    await open(b, STUDIO, `/?starter=${STARTER}#/futures`);
    await b.click('text=Delete the scenario matrix');
    await b.sleep(500);
    await b.shot(join(OUT, 'scenarios-setup.png'));
  },
  async 'scenarios-signposts'(b) {
    await open(b, STUDIO, `/?starter=${STARTER}#/map`);
    await addSignposts(b);
    await b.click('text=Scenarios');
    await b.sleep(700);
    await b.shot(join(OUT, 'scenarios-signposts.png'));
  },
  async 'windtunnel'(b) {
    await open(b, STUDIO, `/?starter=${STARTER}#/stress`);
    await b.shot(join(OUT, 'windtunnel.png'));
  },
  async 'presentation'(b) {
    // The whole story (B-129): driving forces and signposts added, so every kind of slide is in the list.
    await open(b, STUDIO, `/?starter=${STARTER}#/map`);
    await addForces(b);
    await addSignposts(b);
    await b.click('text=Presentation');
    await b.sleep(800);
    for (const [title, file] of [['R1 Word of mouth', 'presentation'], ['Signposts', 'presentation-signposts'], ['Conclusion', 'presentation-conclusion']]) {
      await presentStep(b, title);
      await b.sleep(800);
      await b.shot(join(OUT, `${file}.png`));
    }
  },
  async 'presentation-pdf'(b) {
    // The PDF lands in PDF_DIR. Its 14th page, the signposts, becomes images/presentation-pdf.png:
    //   pdf-tool to-image $PDF_DIR/agency-growth-burnout.pdf --dpi 165 --pages 14 -o $PDF_DIR/img
    //   sips -Z 1920 $PDF_DIR/img/page_14.png --out images/presentation-pdf.png
    await open(b, STUDIO, `/?starter=${STARTER}#/map`);
    await addForces(b);
    await addSignposts(b);
    await b.click('text=Presentation');
    await b.sleep(800);
    await b.send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: PDF_DIR });
    await b.click('[data-present-pdf]');
    await b.sleep(8000);
  },
  async 'presentation-full'(b) {
    await open(b, STUDIO, `/?starter=${STARTER}#/map`);
    await b.click('text=Presentation');
    await b.sleep(800);
    await b.click('[aria-label="Present full screen"]');
    await b.sleep(700);
    await b.key('ArrowRight');
    await b.key('ArrowRight');
    await b.key('ArrowRight');
    await b.sleep(600);
    await b.shot(join(OUT, 'presentation-full.png'));
  },
  // Share
  async 'share-menu'(b) {
    await open(b, STUDIO, `/?starter=${STARTER}#/map`);
    await b.click('text=Share');
    await b.shot(join(OUT, 'share-menu.png'));
  },
  async 'share-qr'(b) {
    await open(b, STUDIO, `/?starter=${STARTER}#/map`);
    await b.click('text=Share');
    await b.click('text=Show QR code');
    await b.sleep(500);
    await b.shot(join(OUT, 'share-qr.png'));
  },
  // Settings
  async 'settings-'(b) {
    for (const [section, file] of [['Appearance', 'settings-appearance'], ['Language', 'settings-language'], ['Diagram', 'settings-diagram'], ['Charts', 'settings-charts'], ['About', 'settings-about']]) {
      await open(b, STUDIO, `/?starter=${STARTER}#/settings`);
      await b.click(`text=${section}`);
      await b.sleep(400);
      await b.shot(join(OUT, `${file}.png`));
    }
  },
  async 'settings-text-larger'(b) {
    await open(b, STUDIO, `/?starter=${STARTER}#/map`, { preferences: { textSize: 'large', cardShadows: true } });
    await b.shot(join(OUT, 'settings-text-larger.png'));
  },
  // Hosted edition (mock)
  async 'hosted-signed-out'(b) {
    await open(b, HOSTED, `/?mock=out&starter=${STARTER}#/projects`);
    await b.shot(join(OUT, 'hosted-signed-out.png'));
  },
  async 'hosted-member-projects'(b) {
    await open(b, HOSTED, `/?mock=assistant&starter=${STARTER}#/projects`);
    await b.sleep(800);
    await b.shot(join(OUT, 'hosted-member-projects.png'));
  },
  async 'hosted-archetypes'(b) {
    await open(b, HOSTED, `/?mock=assistant#/projects`);
    await b.sleep(800);
    await b.click('text=System archetypes');
    await b.sleep(500);
    await b.shot(join(OUT, 'hosted-archetypes.png'));
  },
  async 'hosted-share-menu'(b) {
    await open(b, HOSTED, `/?mock=assistant&starter=${STARTER}#/map`);
    await b.sleep(800);
    await b.click('text=Share');
    await b.shot(join(OUT, 'hosted-share-menu.png'));
  },
  async 'hosted-assistant'(b) {
    await open(b, HOSTED, `/?mock=assistant&starter=${STARTER}#/map`);
    await b.sleep(800);
    await b.click('[aria-label="Open the assistant"]');
    await b.sleep(400);
    await b.click('[placeholder="Ask a question or ask for a change"]');
    await b.type('Add a variable called Burnout risk and link it to Team workload.');
    await b.sleep(300);
    await b.shot(join(OUT, 'hosted-assistant.png'));
  },
  async 'hosted-settings'(b) {
    for (const [section, file] of [['Exporting images', 'hosted-settings-export'], ['Profile', 'hosted-settings-profile']]) {
      await open(b, HOSTED, `/?mock=assistant&starter=${STARTER}#/settings`);
      await b.sleep(800);
      await b.click(`text=${section}`);
      await b.sleep(400);
      await b.shot(join(OUT, `${file}.png`));
    }
  },
  async 'hosted-account-menu'(b) {
    await open(b, HOSTED, `/?mock=assistant&starter=${STARTER}#/map`);
    await b.sleep(800);
    await b.click('[aria-label="Your account"]');
    await b.sleep(300);
    await b.shot(join(OUT, 'hosted-account-menu.png'));
  },
};

const only = process.argv[2];
const b = await launch();
try {
  for (const [name, take] of Object.entries(shots)) {
    if (only && !name.includes(only)) continue;
    process.stdout.write(`${name} ... `);
    try {
      await take(b);
      console.log('ok');
    } catch (e) {
      console.log(`FAILED: ${e.message}`);
      process.exitCode = 1;
    }
  }
} finally {
  await b.close();
}
