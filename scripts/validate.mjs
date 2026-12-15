// Validates tokens.json. Run: node scripts/validate.mjs   (exit code 1 on any error)
// Checks: DTCG shape, naming grammar, references, tiers, derived alpha colors, WCAG AA contrast pairs.
import { loadTokens, flatten, resolve, rawValue, isRef, refPath, refsIn, parseColor, over, contrast } from './lib.mjs';

const TYPES = new Set(['color', 'dimension', 'number', 'fontFamily', 'fontWeight', 'duration', 'cubicBezier', 'shadow', 'typography', 'strokeStyle']);
const SEGMENT = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const MODES = ['light', 'dark'];
const tree = loadTokens();
const tokens = flatten(tree);
const errors = [];
const warn = [];
const err = (name, msg) => errors.push(`✗ ${name}: ${msg}`);

// 1. Groups must not mix token and children
(function walk(node, trail) {
  for (const [k, v] of Object.entries(node)) {
    if (k.startsWith('$') || !v || typeof v !== 'object' || Array.isArray(v)) continue;
    if ('$value' in v) {
      const kids = Object.keys(v).filter((x) => !x.startsWith('$'));
      if (kids.length) err([...trail, k].join('.'), `token also has children (${kids.join(', ')})`);
    } else walk(v, [...trail, k]);
  }
})(tree, []);

const contrastRows = [];
for (const [name, t] of tokens) {
  // 2. Shape
  if (!TYPES.has(t.$type)) err(name, `missing or unknown $type "${t.$type}"`);
  if (!t.$description || t.$description.trim().length < 5) err(name, 'missing $description');
  name.split('.').forEach((s) => SEGMENT.test(s) || err(name, `segment "${s}" breaks naming grammar (lowercase, digits, hyphens)`));
  const ext = t.$extensions ?? {};
  const tier = ext['ds.tier'];
  if (!['primitive', 'semantic'].includes(tier)) err(name, 'missing ds.tier');
  if (!['garden', 'garden-derived', 'custom'].includes(ext['ds.provenance'])) err(name, 'missing ds.provenance');
  if (tier === 'semantic' && !ext['ds.usage']?.use) err(name, 'semantic token needs ds.usage.use');

  // 3. References resolve, in both modes, and keep the same $type
  for (const mode of MODES) {
    const raw = rawValue(t, mode);
    refsIn(raw).forEach((p) => tokens.has(p) || err(name, `[${mode}] unresolved reference {${p}}`));
    try { resolve(raw, tokens, mode); } catch (e) { err(name, `[${mode}] ${e.message}`); }
    if (isRef(raw) && tokens.get(refPath(raw)) && tokens.get(refPath(raw)).$type !== t.$type)
      err(name, `[${mode}] $type ${t.$type} references a ${tokens.get(refPath(raw)).$type} token`);
  }

  // 4. Tier rules
  if (tier === 'primitive' && refsIn(t.$value).length) err(name, 'primitives must hold literal values, not references');
  if (tier === 'semantic' && t.$type === 'color') {
    for (const mode of MODES) {
      const raw = rawValue(t, mode);
      if (!isRef(raw) && !ext['ds.derived']) err(name, `[${mode}] semantic color is a raw value without ds.derived`);
    }
  }

  // 5. Derived (translucent) colors must match base x opacity
  if (ext['ds.derived']) {
    for (const mode of MODES) {
      const d = ext['ds.derived'][mode];
      try {
        const base = parseColor(resolve(d.base, tokens, mode));
        const alpha = resolve(d.alpha, tokens, mode);
        const expect = `rgba(${base.r}, ${base.g}, ${base.b}, ${alpha})`;
        if (rawValue(t, mode) !== expect) err(name, `[${mode}] value ${rawValue(t, mode)} != derived ${expect}`);
      } catch (e) { err(name, `[${mode}] derived: ${e.message}`); }
    }
  }

  // 6. Contrast pairs (WCAG 2.x: 4.5 text, 3.0 UI)
  for (const pair of ext['ds.contrast'] ?? []) {
    for (const mode of MODES) {
      try {
        const surface = parseColor(resolve('{color.background.surface.default}', tokens, mode));
        let bg = parseColor(resolve(pair.against, tokens, mode));
        if (bg.a < 1) bg = over(bg, surface);
        let fg = parseColor(resolve(t.$value === undefined ? '' : rawValue(t, mode), tokens, mode));
        if (fg.a < 1) fg = over(fg, bg);
        const ratio = contrast(fg, bg);
        const ok = ratio >= pair.min;
        contrastRows.push({ ok, mode, name, against: refPath(pair.against), ratio: ratio.toFixed(2), min: pair.min });
        if (!ok) err(name, `[${mode}] contrast ${ratio.toFixed(2)}:1 on ${refPath(pair.against)} is below ${pair.min}:1`);
      } catch (e) { err(name, `[${mode}] contrast check failed: ${e.message}`); }
    }
  }
}

const passed = contrastRows.filter((r) => r.ok).length;
console.log(`Checked ${tokens.size} tokens and ${contrastRows.length} contrast pairs (light + dark).`);
if (process.argv.includes('--contrast')) for (const r of contrastRows) console.log(`${r.ok ? '✓' : '✗'} [${r.mode}] ${r.name} on ${r.against}: ${r.ratio}:1 (min ${r.min})`);
warn.forEach((w) => console.log(w));
if (errors.length) {
  errors.forEach((e) => console.error(e));
  console.error(`\n${errors.length} error(s). Contrast: ${passed}/${contrastRows.length} pairs pass.`);
  process.exit(1);
}
console.log(`All checks passed. Contrast: ${passed}/${contrastRows.length} pairs meet WCAG AA.`);
