// Runs the studio's reference cases (src/engine/referenceModes.ts) through the studio's own engine and writes
// scripts/reading-cases.json: a share code per case, at rest and as drawn, and the numbers the chapter
// "Reading a simulation" quotes. Needs the studio repository next to this one (../future-thinking-studio).
//
//   S=../future-thinking-studio; $S/node_modules/.bin/esbuild scripts/reading-probe.ts --bundle --platform=node \
//     --format=esm --outfile=/tmp/reading-probe.mjs && node /tmp/reading-probe.mjs scripts/reading-cases.json
import { REFERENCE_CASES } from '../../future-thinking-studio/src/engine/referenceModes';
import { buildModel, simulate, measure, criterionId, equilibrium } from '../../future-thinking-studio/src/engine/conformance';
import { heldSpans, limitsOf, HELD_NEAR } from '../../future-thinking-studio/src/engine/limits';
import { encodeModel } from '../../future-thinking-studio/src/lib/share';
import { writeFileSync } from 'node:fs';

const round = (x: number) => Math.round(x * 10) / 10;
const out: unknown[] = [];
for (const c of REFERENCE_CASES) {
  const rec: Record<string, unknown> = { id: c.id, name: c.name, kind: c.kind, horizon: c.horizon, disturbance: c.disturbance, carriers: c.carriers };
  for (const style of ['a', 'b'] as const) {
    const { model, nudges } = buildModel(c, style);
    model.meta.description = '';
    const n = model.factors.length;
    // Round the diagram, so the canvas reads; the engine ignores positions.
    model.factors.forEach((f, i) => {
      const a = (2 * Math.PI * i) / n - Math.PI / 2;
      f.position = { x: Math.round(420 + 300 * Math.cos(a)), y: Math.round(260 + 190 * Math.sin(a)) };
      f.pinnedToChart = c.carriers.includes(f.id) || f.id === c.disturbance.factorId;
    });
    const r = simulate(model, nudges);
    rec[`code_${style}`] = await encodeModel(model);
    if (style === 'a') rec.atRest = equilibrium(model, r);
    if (style === 'b') {
      const from = Math.round(c.disturbance.time / model.meta.dt);
      rec.criteria = c.criteria.map((cr) => ({ id: criterionId(cr), ...measure(cr, r, from, model.factors, c.carriers) }));
      rec.variables = model.factors.map((f) => {
        const s = r.values[f.id];
        const { lo, hi } = limitsOf(f);
        const span = Number.isFinite(hi - lo) ? hi - lo : 100;
        let max = 0, min = 0;
        s.forEach((x, i) => { if (x > s[max]) max = i; if (x < s[min]) min = i; });
        return {
          id: f.id, label: f.label, kind: f.kind ?? 'level', role: f.role,
          max: round(s[max]), atMax: round(r.times[max]), min: round(s[min]), atMin: round(r.times[min]), end: round(s[s.length - 1]),
          held: heldSpans(s, lo, hi, { near: HELD_NEAR * span }).map((h) => ({ at: h.bound, from: round(r.times[h.start]) })),
        };
      });
      rec.links = model.links.map((l) => ({ from: l.source, to: l.target, sign: l.polarity > 0 ? 'same' : 'opposite', delay: l.delay, strength: l.strength, ...(l.limit ? { limit: true } : {}) }));
    }
  }
  out.push(rec);
}
writeFileSync(process.argv[2] ?? 'reading-cases.json', JSON.stringify(out, null, 1) + '\n');
console.log(`${out.length} cases`);
