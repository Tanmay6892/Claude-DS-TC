// Generates preview/index.html, a self-contained Storybook-style token docs site, from tokens.json + dist/tokens.css.
// Run: node preview/build-preview.mjs   (build.mjs also runs it after regenerating dist/).
// No dependencies; Node 18+. Edit preview/src/* for the site's styles and behaviour.
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { ROOT, loadTokens, flatten, resolve, rawValue, isRef, refPath, refsIn, parseColor, over, contrast } from '../scripts/lib.mjs';
import { loadComponents, componentPages } from './components-pages.mjs';

const SYSTEM_NAME = 'Claude Design System TC';
const tree = loadTokens();
const tokens = flatten(tree);
const all = [...tokens];
const tokensCss = readFileSync(path.join(ROOT, 'dist/tokens.css'), 'utf8');
const siteCss = readFileSync(path.join(ROOT, 'preview/src/preview.css'), 'utf8');
const siteJs = readFileSync(path.join(ROOT, 'preview/src/preview.js'), 'utf8');

// ---------- helpers ----------
const cssVar = (n) => `--${n.replace(/\./g, '-')}`;
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const tier = (n) => tokens.get(n).$extensions['ds.tier'];
const ext = (n) => tokens.get(n).$extensions;
const quoteFamily = (f) => (/^[a-z-]+$/i.test(f) ? f : `"${f}"`);
function css(value, type) { // same mapping as build.mjs
  if (isRef(value)) return `var(${cssVar(refPath(value))})`;
  switch (type) {
    case 'fontFamily': return value.map(quoteFamily).join(', ');
    case 'cubicBezier': return `cubic-bezier(${value.join(', ')})`;
    case 'shadow': return (Array.isArray(value) ? value : [value])
      .map((s) => [s.inset ? 'inset' : '', css(s.offsetX), css(s.offsetY), css(s.blur), css(s.spread), css(s.color)].filter(Boolean).join(' ')).join(', ');
    case 'typography': return `${css(value.fontWeight)} ${css(value.fontSize)}/${css(value.lineHeight)} ${css(value.fontFamily)}`;
    default: return String(value);
  }
}
const resolved = (n, mode) => resolve(rawValue(tokens.get(n), mode), tokens, mode);
function show(n, mode) { // human-readable resolved value
  const t = tokens.get(n), v = resolved(n, mode);
  switch (t.$type) {
    case 'fontFamily': return `${v[0]}, … ${v[v.length - 1]}`;
    case 'cubicBezier': return `cubic-bezier(${v.join(', ')})`;
    case 'shadow': return css(v, 'shadow');
    case 'typography': return `${v.fontWeight} · ${v.fontSize}/${v.lineHeight} · ${v.fontFamily[v.fontFamily.length - 1]} · ${v.letterSpacing}`;
    default: return String(v);
  }
}
const modeDiffers = (n) => show(n, 'light') !== show(n, 'dark');
const aliasOf = (n, mode) => { const r = rawValue(tokens.get(n), mode); return isRef(r) ? refPath(r) : null; };
const PROV = { garden: 'Garden', 'garden-derived': 'Garden rule', custom: 'This system' };

// usedBy: which tokens reference a token (either mode)
const usedBy = new Map();
for (const [n, t] of all) for (const mode of ['light', 'dark'])
  for (const r of refsIn(rawValue(t, mode))) { if (!usedBy.has(r)) usedBy.set(r, new Set()); usedBy.get(r).add(n); }

// contrast: computed per mode for every declared pair
const surface = (mode) => parseColor(resolved('color.background.surface.default', mode));
function ratio(fgName, bgName, mode) {
  let bg = parseColor(resolved(bgName, mode)); if (bg.a < 1) bg = over(bg, surface(mode));
  let fg = parseColor(resolved(fgName, mode)); if (fg.a < 1) fg = over(fg, bg);
  return contrast(fg, bg);
}
const contrastOf = (n) => (ext(n)['ds.contrast'] || []).map((c) => {
  const against = refPath(c.against);
  return { against, min: c.min, light: +ratio(n, against, 'light').toFixed(2), dark: +ratio(n, against, 'dark').toFixed(2) };
});
const WHITE = parseColor('#ffffff'), BLACK = parseColor('#000000');
function refRatios(n) { // contrast against pure white / black, opaque colors only
  if (tokens.get(n).$type !== 'color') return null;
  const out = {};
  for (const [m, k] of [['light', 'l'], ['dark', 'd']]) {
    const c = parseColor(resolved(n, m)); if (c.a < 1) return null;
    out[k] = { w: +contrast(c, WHITE).toFixed(2), b: +contrast(c, BLACK).toFixed(2) };
  }
  return out;
}

// ---------- data embedded for the addons panel ----------
const data = Object.fromEntries(all.map(([n, t]) => {
  const e = t.$extensions;
  return [n, {
    type: t.$type, tier: e['ds.tier'], desc: t.$description,
    use: e['ds.usage']?.use || null, avoid: e['ds.usage']?.avoid || null,
    light: show(n, 'light'), dark: show(n, 'dark'), aliasLight: aliasOf(n, 'light'), aliasDark: aliasOf(n, 'dark'),
    prov: PROV[e['ds.provenance']] || e['ds.provenance'], source: e['ds.source'] || null,
    usedBy: [...(usedBy.get(n) || [])], contrast: contrastOf(n), ref: refRatios(n),
    raw: { value: t.$value, type: t.$type, desc: t.$description, dark: e['ds.modes']?.dark },
  }];
}));

// ---------- icons ----------
const I = {
  chevron: '<svg class="i-chev" viewBox="0 0 8 8" width="8" height="8" aria-hidden="true"><path d="M2 1l4 3-4 3z" fill="currentColor"/></svg>',
  comp: '<svg class="i-comp" viewBox="0 0 14 14" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M1 1h5v5H1zM8 1h5v5H8zM1 8h5v5H1zM9.4 7.6l3 3-3 3-3-3z"/></svg>',
  doc: '<svg class="i-doc" viewBox="0 0 14 14" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M2 1h7l3 3v9H2z"/><path fill="none" stroke="#fff" stroke-opacity=".8" d="M4 7.5h6M4 9.5h6M4 11.5h4"/></svg>',
  search: '<svg viewBox="0 0 14 14" width="14" height="14" aria-hidden="true"><circle cx="6" cy="6" r="4.2" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M9.2 9.2L13 13" stroke="currentColor" stroke-width="1.5"/></svg>',
  menu: '<svg viewBox="0 0 14 14" width="14" height="14" aria-hidden="true"><path d="M1 3h12M1 7h12M1 11h12" stroke="currentColor" stroke-width="1.5"/></svg>',
  close: '<svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" stroke-width="1.6"/></svg>',
  plus: '<svg viewBox="0 0 14 14" width="14" height="14" aria-hidden="true"><path d="M7 2v10M2 7h10" stroke="currentColor" stroke-width="1.6"/></svg>',
  minus: '<svg viewBox="0 0 14 14" width="14" height="14" aria-hidden="true"><path d="M2 7h10" stroke="currentColor" stroke-width="1.6"/></svg>',
  reset: '<svg viewBox="0 0 14 14" width="14" height="14" aria-hidden="true"><path d="M2.5 7a4.5 4.5 0 1 0 1.4-3.2M2 1.5v3h3" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
  posBottom: '<svg viewBox="0 0 14 14" width="14" height="14" aria-hidden="true"><rect x="1.5" y="1.5" width="11" height="11" rx="1" fill="none" stroke="currentColor"/><rect x="1.5" y="8" width="11" height="4.5" fill="currentColor"/></svg>',
  posRight: '<svg viewBox="0 0 14 14" width="14" height="14" aria-hidden="true"><rect x="1.5" y="1.5" width="11" height="11" rx="1" fill="none" stroke="currentColor"/><rect x="8" y="1.5" width="4.5" height="11" fill="currentColor"/></svg>',
  folder: '<svg class="i-folder" viewBox="0 0 14 14" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M1 3h4.5l1.2 1.4H13V12H1z"/></svg>',
  panel: '<svg viewBox="0 0 14 14" width="14" height="14" aria-hidden="true"><rect x="1.5" y="1.5" width="11" height="11" rx="1" fill="none" stroke="currentColor"/><path d="M1.5 8.5h11" stroke="currentColor"/></svg>',
};

// ---------- building blocks ----------
const PRIM_USE = 'Inside tokens.json, as the value a semantic token points at.';
const PRIM_AVOID = "Don't reference it directly in components; use the semantic token built on it.";
function useAvoid(n) {
  const e = ext(n);
  if (e['ds.tier'] === 'primitive') {
    const direct = /^(radius|border-width|icon-size|motion|breakpoint|font\.family|opacity)/.test(n);
    return direct
      ? { use: 'Directly in components. This category has no semantic layer, so the primitive is the public token.', avoid: "Don't hard-code the raw value; always use the variable." }
      : { use: PRIM_USE, avoid: PRIM_AVOID };
  }
  return { use: e['ds.usage']?.use || '—', avoid: e['ds.usage']?.avoid || '—' };
}
function badge(r, min) {
  const pass = r >= min, cls = pass ? 'pass' : 'fail';
  const label = min >= 4.5 ? 'AA text' : 'AA UI';
  return `<span class="badge ${cls}" title="${pass ? 'Passes' : 'Fails'} WCAG ${label} (min ${min}:1)">${r.toFixed(2)}:1 ${pass ? '✓' : '✗'}</span>`;
}
function contrastHtml(n) {
  const cs = contrastOf(n); if (!cs.length) return '';
  return `<div class="contrast"><span class="k">Contrast</span><ul>${cs.map((c) =>
    `<li><code>${esc(c.against.replace('color.background.', 'bg.'))}</code> <span class="mode-tag">L</span>${badge(c.light, c.min)} <span class="mode-tag">D</span>${badge(c.dark, c.min)}</li>`).join('')}</ul></div>`;
}
const copyBtns = (n) => `<div class="copies">
  <button type="button" class="copy" data-copy="var(${cssVar(n)})" data-kind="css-variable" data-tn-copy="${n}" aria-label="Copy CSS variable ${cssVar(n)}">Copy var</button>
  <button type="button" class="copy" data-copy="${n}" data-kind="json-path" data-tn-copy="${n}" aria-label="Copy JSON path ${n}">Copy path</button></div>`;
function valueHtml(n) {
  const L = show(n, 'light'), D = show(n, 'dark'), aL = aliasOf(n, 'light'), aD = aliasOf(n, 'dark');
  const one = (v, a) => `<code class="pill">${esc(v)}</code>${a ? `<span class="alias">→ ${esc(a)}</span>` : ''}`;
  if (!modeDiffers(n) && aL === aD) return `<div class="vals">${one(L, aL)}</div>`;
  return `<div class="vals"><div><span class="mode-tag">Light</span>${one(L, aL)}</div><div><span class="mode-tag">Dark</span>${one(D, aD)}</div></div>`;
}
const searchText = (n) => esc([n, cssVar(n), tokens.get(n).$description, ext(n)['ds.usage']?.use, show(n, 'light'), show(n, 'dark')].join(' ').toLowerCase());

/** One ArgsTable-style row: Preview | Name | Description | Value */
function row(n, preview = '', extra = '', hasPrev = true) {
  const t = tokens.get(n), ua = useAvoid(n), ub = usedBy.get(n);
  return `<tr class="tok" data-tn="${n}" data-search="${searchText(n)}">
  ${hasPrev ? `<td class="c-prev"><div class="tok-preview">${preview}</div></td>` : ''}
  <td class="c-name"><button type="button" class="tok-name">${esc(n).replace(/\./g, '.<wbr>')}</button>
    <div class="var"><code>${cssVar(n)}</code></div>
    <div class="tags"><span class="tag tag-${ext(n)['ds.tier']}">${ext(n)['ds.tier']}</span><span class="tag">${PROV[ext(n)['ds.provenance']]}</span></div>
    ${copyBtns(n)}</td>
  <td class="c-desc"><p class="desc">${esc(t.$description)}</p>${extra}
    <dl class="ua"><div><dt>Use</dt><dd>${esc(ua.use)}</dd></div><div><dt class="avoid">Avoid</dt><dd>${esc(ua.avoid)}</dd></div></dl>
    ${ub && ext(n)['ds.tier'] === 'primitive' ? `<p class="used">Used by ${ub.size} token${ub.size > 1 ? 's' : ''}: ${[...ub].slice(0, 3).map((u) => `<code>${esc(u)}</code>`).join(', ')}${ub.size > 3 ? ', …' : ''}</p>` : ''}
    ${contrastHtml(n)}</td>
  <td class="c-val">${valueHtml(n)}</td>
</tr>`;
}
const names = (prefix) => all.map(([n]) => n).filter((n) => n === prefix || n.startsWith(prefix + '.'));
/** ArgsTable wrapper. pv/ex are optional (name) => html functions; cls adds a width modifier. */
const tbl = (list, pv, ex, cls = '') => `<div class="args-wrap"><table class="args ${cls}"><thead><tr>${pv ? '<th scope="col">Preview</th>' : ''}<th scope="col">Name</th><th scope="col">Description</th><th scope="col">Value</th></tr></thead><tbody>${list.map((n) => row(n, pv ? pv(n) : '', ex ? ex(n) : '', !!pv)).join('')}</tbody></table></div>`;
const group = (id, title, intro, body) => `<section class="group" id="${id}" aria-labelledby="${id}-h"><h2 id="${id}-h">${title}</h2>${intro ? `<p class="intro">${intro}</p>` : ''}<div class="group-body">${body}</div></section>`;
const page = (id, title, lede, body) => `<section class="page" id="page-${id}" data-page="${id}" aria-labelledby="page-${id}-h" tabindex="-1">
  <header class="page-head"><h1 id="page-${id}-h">${title}</h1><p class="lede">${lede}</p></header>${body}</section>`;
const dual = (inner, cls = '') => `<div class="dual ${cls}"><div class="scheme" data-color-scheme="light"><span class="scheme-label">Light</span>${inner}</div><div class="scheme" data-color-scheme="dark"><span class="scheme-label">Dark</span>${inner}</div></div>`;

// ---------- pages ----------
const count = { all: all.length, prim: all.filter(([n]) => tier(n) === 'primitive').length };
count.sem = count.all - count.prim;
const provCount = all.reduce((a, [n]) => ((a[PROV[ext(n)['ds.provenance']]] = (a[PROV[ext(n)['ds.provenance']]] || 0) + 1), a), {});
const cats = [...new Set(all.map(([n]) => n.split('.')[0]))].map((c) => [c, all.filter(([n]) => n.split('.')[0] === c).length]);

const overview = page('overview', `Introduction`, `Foundation tokens for ${SYSTEM_NAME}. Every value on this site is read from <code>tokens.json</code>, and every swatch, text style and demo is painted with the real <code>dist/tokens.css</code> variables, so what you see is what components get.`, `
<div class="stats">
  <div class="stat"><span class="stat-n">${count.all}</span><span class="stat-l">tokens</span></div>
  <div class="stat"><span class="stat-n">${count.prim}</span><span class="stat-l">primitives</span></div>
  <div class="stat"><span class="stat-n">${count.sem}</span><span class="stat-l">semantic</span></div>
  <div class="stat"><span class="stat-n">2</span><span class="stat-l">modes (light, dark)</span></div>
</div>
${group('ov-tiers', 'Two layers: primitive and semantic', '', `
<div class="tiers">
  <div class="tier-card"><h3>Primitive · what a value <em>is</em></h3>
    <p>The raw ingredients: a palette step, a pixel size, a duration. Names describe the value itself, like <code>color.blue.700</code> or <code>space.4</code>. They have one value and don't change with the theme.</p></div>
  <div class="tier-arrow" aria-hidden="true">→</div>
  <div class="tier-card"><h3>Semantic · what a value is <em>for</em></h3>
    <p>Intent-named aliases that point at primitives, like <code>color.background.primary.emphasis</code>. Each one carries a light and a dark value, so components get dark mode and rebrands for free.</p></div>
</div>
<div class="chain" aria-label="Example alias chain">
  <span class="chip"><span class="sw-dot" style="background:var(--color-blue-700)"></span>color.blue.700 <small>#1f73b7</small></span><span aria-hidden="true">→</span>
  <span class="chip">color.background.primary.emphasis</span><span aria-hidden="true">→</span>
  <button type="button" class="demo-btn focus-ring">Primary button</button>
</div>
<p class="note">The rule that makes this work: <strong>components use semantic tokens only.</strong> Categories with no semantic layer (radius, border width, icon size, motion, breakpoints) are used directly.</p>`)}
${group('ov-grammar', 'Naming grammar', 'Every name is built from small, fixed word lists, so a person or an AI agent can predict a token without looking it up.', `
<p class="grammar-formula"><code>{category}.{property}.{role}.{variant}[-{state}]</code></p>
<div class="grammar" role="img" aria-label="color.background.danger.emphasis-hover broken into category, property, role, variant and state">
  <span class="seg seg-1"><code>color</code><small>category</small></span><span class="dot">.</span>
  <span class="seg seg-2"><code>background</code><small>property</small></span><span class="dot">.</span>
  <span class="seg seg-3"><code>danger</code><small>role</small></span><span class="dot">.</span>
  <span class="seg seg-4"><code>emphasis</code><small>variant</small></span><span class="dot">-</span>
  <span class="seg seg-5"><code>hover</code><small>state</small></span>
</div>
<dl class="vocab">
  <div><dt>Properties</dt><dd><code>background</code> <code>foreground</code> <code>border</code></dd></div>
  <div><dt>Roles</dt><dd><code>surface</code> <code>neutral</code> <code>primary</code> <code>success</code> <code>warning</code> <code>danger</code> <code>disabled</code> <code>overlay</code></dd></div>
  <div><dt>Variants</dt><dd><code>default</code> <code>subtle</code> <code>emphasis</code> <code>ghost</code> <code>raised</code> <code>recessed</code> <code>on-emphasis</code></dd></div>
  <div><dt>States</dt><dd><code>hover</code> <code>active</code></dd></div>
</dl>
<p class="note">The CSS variable is the same path with hyphens: <code>color.background.danger.emphasis-hover</code> → <code>--color-background-danger-emphasis-hover</code>.</p>`)}
${group('ov-rules', 'Rules for people and AI agents', '', `
<ol class="rules">
  <li><strong>Semantic first.</strong> Never use a palette step like <code>color.blue.700</code> or a raw hex in a component.</li>
  <li><strong>Pair by fill.</strong> Text on <code>*.emphasis</code> fills uses <code>foreground.neutral.on-emphasis</code>. Text on <code>*.subtle</code> fills uses <code>foreground.{role}.emphasis</code>.</li>
  <li><strong>States are explicit.</strong> Rest uses the base token, hover uses <code>-hover</code>, press uses <code>-active</code>. No variant means no state change.</li>
  <li><strong>Don't pick modes.</strong> Use the variable; <code>data-color-scheme</code> switches light and dark.</li>
  <li><strong>Missing a token?</strong> Don't invent a value. Add it to <code>tokens.json</code> and run <code>node scripts/build.mjs</code>.</li>
</ol>`)}
${group('ov-use', 'Using the tokens', '', `
<pre class="code"><code>&lt;link rel="stylesheet" href="dist/tokens.css"&gt;
&lt;html data-color-scheme="dark"&gt;  &lt;!-- optional; follows the OS if omitted --&gt;

.button-primary {
  background: var(--color-background-primary-emphasis);
  color: var(--color-foreground-neutral-on-emphasis);
  padding: var(--space-inset-sm) var(--space-inset-md);
  border-radius: var(--radius-md);
  font: var(--text-label-md);
}
.button-primary:hover { background: var(--color-background-primary-emphasis-hover); }</code></pre>`)}
${group('ov-map', 'What\'s inside', 'Token count by category, and where each value comes from. Select any token in the docs to inspect it in the addons panel.', `
<div class="cat-grid">${cats.map(([c, k]) => `<div class="cat"><code>${c}</code><span>${k}</span></div>`).join('')}</div>
<dl class="vocab prov">
  <div><dt>Garden (${provCount.Garden || 0})</dt><dd>Copied from Zendesk Garden 9.16.1 source.</dd></div>
  <div><dt>Garden rule (${provCount['Garden rule'] || 0})</dt><dd>Derived with Garden's own logic, e.g. hover is one palette step darker in light mode.</dd></div>
  <div><dt>This system (${provCount['This system'] || 0})</dt><dd>Garden doesn't have it; defined here.</dd></div>
</dl>`)}
`);

// --- Color ---
const PREVIEW_BG = (n) => contrastOf(n)[0]?.against || 'color.background.surface.default';
function colorPreview(n) {
  if (n.startsWith('color.foreground.')) {
    const bg = PREVIEW_BG(n);
    return dual(`<span class="sw sw-text" style="background:var(${cssVar(bg)});color:var(${cssVar(n)})">Aa</span>`, 'dual-sw');
  }
  if (n.startsWith('color.border.')) return dual(`<span class="sw sw-border" style="border-color:var(${cssVar(n)})"></span>`, 'dual-sw');
  return dual(`<span class="sw"><span class="sw-fill" style="background:var(${cssVar(n)})"></span></span>`, 'dual-sw');
}
const semGroup = (prop, title, intro) => group(`color-${prop}`, title, intro, tbl(names(`color.${prop}`), colorPreview, null, 'args--dual'));
const hues = [...new Set(all.map(([n]) => n).filter((n) => /^color\.[a-z]+\.\d+$/.test(n)).map((n) => n.split('.')[1]))];
function swatch(n) {
  const hex = resolved(n, 'light'), c = parseColor(hex), w = contrast(c, WHITE), b = contrast(c, BLACK);
  const ink = w >= b ? 'light' : 'dark', best = Math.max(w, b);
  const step = n.split('.').pop();
  return `<button type="button" class="pal-sw ink-${ink}" data-tn="${n}" data-search="${searchText(n)}" style="background:var(${cssVar(n)})"
    aria-label="${n}, ${hex}. Contrast ${w.toFixed(2)} to 1 with white, ${b.toFixed(2)} to 1 with black.">
    <span class="pal-step">${step}</span><span class="pal-hex">${hex}</span>
    <span class="pal-cr" title="Best text contrast (${ink === 'light' ? 'white' : 'black'} text)">${best.toFixed(1)}${best >= 4.5 ? ' AA' : best >= 3 ? ' AA·L' : ''}</span></button>`;
}
const palette = `<div class="palette" role="list">${hues.map((h) => `<div class="pal-row" role="listitem"><span class="pal-name"><code>color.${h}</code></span><div class="pal-steps">${names(`color.${h}`).map(swatch).join('')}</div></div>`).join('')}
<div class="pal-row" role="listitem"><span class="pal-name"><code>white / black</code></span><div class="pal-steps">${swatch('color.white')}${swatch('color.black')}</div></div></div>`;
const colorPage = page('color', 'Color', 'Semantic roles first, shown side by side in light and dark (the swatches ignore the theme toggle on purpose). Then the 19 primitive palettes, 12 steps each. Badges show WCAG contrast for the pairs the validator checks.', `
${semGroup('background', 'Background', 'Fills for surfaces, containers and controls. Emphasis fills take <code>foreground.neutral.on-emphasis</code> text; subtle fills take <code>foreground.{role}.emphasis</code>.')}
${semGroup('foreground', 'Foreground', 'Text and icon colors. Each sample sits on the background it is checked against.')}
${semGroup('border', 'Border', 'Edges, dividers and control outlines. Emphasis borders are checked at 3:1 for non-text UI.')}
${group('color-palette', 'Primitive palettes', 'Building blocks only. Select a swatch to inspect it. The number on each swatch is the best text contrast it can carry (white or black text): <strong>AA</strong> ≥ 4.5:1, <strong>AA·L</strong> ≥ 3:1 for large text and UI.', palette)}
${group('color-opacity', 'Opacity', 'Alpha steps used to derive ghost and overlay colors.', tbl(names('opacity'), (n) => `<span class="sw sw-check"><span class="sw-fill" style="background:var(--color-background-primary-emphasis);opacity:var(${cssVar(n)})"></span></span>`))}
`);

// --- Typography ---
const SAMPLE = { display: 'Design that scales', heading: 'Settings and preferences', body: 'Tokens turn design decisions into names that people, code and AI agents can share without guessing.', label: 'Email address', caption: 'Last updated 3 minutes ago', code: 'var(--color-background-primary-emphasis)' };
const textPreview = (n) => `<p class="${n.replace(/\./g, '-')} type-sample">${esc(SAMPLE[n.split('.')[1]])}</p>`;
function textSpec(n) {
  const v = resolved(n, 'light'), raw = tokens.get(n).$value, last = (r) => refPath(r).split('.').pop();
  const cls = n.replace(/\./g, '-');
  return `<dl class="spec">
    <div><dt>Family</dt><dd>${last(raw.fontFamily)}</dd></div><div><dt>Size / line</dt><dd>${v.fontSize} / ${v.lineHeight}</dd></div>
    <div><dt>Weight</dt><dd>${last(raw.fontWeight)} (${v.fontWeight})</dd></div><div><dt>Tracking</dt><dd>${last(raw.letterSpacing)} (${v.letterSpacing})</dd></div>
    <div><dt>Class</dt><dd><button type="button" class="copy inline" data-copy="${cls}" data-kind="class-name" data-tn-copy="${n}" aria-label="Copy class name ${cls}"><code>.${cls}</code></button></dd></div></dl>`;
}
const typePage = page('typography', 'Typography', 'Fourteen composite text styles, each rendered live with its token. Use the <code>.text-*</code> helper class, or <code>font: var(--text-…)</code> plus the matching <code>-letter-spacing</code> variable.', `
${group('type-styles', 'Text styles', '', tbl(names('text'), textPreview, textSpec, 'args--type'))}
${group('type-family', 'Font families', '', tbl(names('font.family'), (n) => `<span class="type-chip" style="font-family:var(${cssVar(n)})">Ag 0123</span>`))}
${group('type-size', 'Font sizes', '', tbl(names('font.size'), (n) => `<span class="type-chip" style="font-size:var(${cssVar(n)});line-height:1.2">Ag</span>`))}
${group('type-lh', 'Line heights', '', tbl(names('font.line-height'), (n) => `<span class="lh-demo" style="height:var(${cssVar(n)})"></span>`))}
${group('type-weight', 'Font weights', '', tbl(names('font.weight'), (n) => `<span class="type-chip" style="font-weight:var(${cssVar(n)})">Ag</span>`))}
${group('type-ls', 'Letter spacing', '', tbl(names('font.letter-spacing'), (n) => `<span class="type-chip" style="letter-spacing:var(${cssVar(n)});font-size:var(--font-size-lg)">Tracking</span>`))}
`);

// --- Space ---
const spacePage = page('space', 'Space', 'A linear 4px scale named by its multiple of four. Components use the three semantic aliases: <strong>inset</strong> for padding, <strong>stack</strong> for vertical gaps, <strong>inline</strong> for horizontal gaps.', `
${group('space-scale', 'Scale', 'Primitive steps.', tbl(names('space').filter((n) => /^space\.\d+$/.test(n)), (n) => `<span class="bar" style="width:var(${cssVar(n)})"></span>`))}
${group('space-inset', 'Inset', 'Padding inside a container.', tbl(names('space.inset'), (n) => `<span class="inset-demo" style="padding:var(${cssVar(n)})"><span>content</span></span>`))}
${group('space-stack', 'Stack', 'Vertical gap between siblings.', tbl(names('space.stack'), (n) => `<span class="stack-demo" style="gap:var(${cssVar(n)})"><span></span><span></span></span>`))}
${group('space-inline', 'Inline', 'Horizontal gap between siblings.', tbl(names('space.inline'), (n) => `<span class="inline-demo" style="gap:var(${cssVar(n)})"><span></span><span></span><span></span></span>`))}
${group('space-icon', 'Icon sizes', '', tbl(names('icon-size'), (n) => `<span class="icon-demo" style="width:var(${cssVar(n)});height:var(${cssVar(n)})"></span>`))}
`);

// --- Radii & borders ---
const shapePage = page('shape', 'Radii and borders', 'Corner radius and stroke widths. These have no semantic layer, so components use them directly. Border colors live on the Color page.', `
${group('shape-radius', 'Radius', '', tbl(names('radius'), (n) => `<span class="radius-demo" style="border-radius:var(${cssVar(n)})"></span>`))}
${group('shape-border', 'Border width', '', tbl(names('border-width'), (n) => `<span class="border-demo" style="border-width:var(${cssVar(n)})"></span>`))}
`);

// --- Elevation ---
const elevPage = page('elevation', 'Elevation', 'Three shadow levels from Garden\'s tooltip, menu and modal. Dark mode uses much denser shadow colors so layers still separate on dark surfaces.', `
${group('elev-levels', 'Levels', '', tbl(names('shadow.elevation'), (n) => dual(`<span class="elev-demo" style="box-shadow:var(${cssVar(n)})">${n.split('.').pop()}</span>`, 'dual-elev'), null, 'args--dual'))}
${group('elev-color', 'Shadow colors', 'Referenced by the elevation tokens. Rarely used on their own.', tbl(names('shadow.color'), (n) => dual(`<span class="sw sw-check"><span class="sw-fill" style="background:var(${cssVar(n)})"></span></span>`, 'dual-sw'), null, 'args--dual'))}
`);

// --- Focus ---
const focusPage = page('focus', 'Focus ring', 'Garden\'s recipe: a 1px spacer in the surface color, then a 3px ring in the primary border color. Apply it on <code>:focus-visible</code> with the <code>.focus-ring</code> helper.', `
${group('focus-demo', 'Try it', 'Press <kbd>Tab</kbd> to move through these controls. Every interactive element on this site uses the same ring.', `
<div class="focus-try"><button type="button" class="demo-btn focus-ring">Primary</button><button type="button" class="demo-btn demo-btn-basic focus-ring">Basic</button><a href="#focus" class="demo-link focus-ring">A link</a><input class="demo-input focus-ring" aria-label="Demo input" placeholder="Input"></div>
${dual('<span class="focus-static">Always-on preview</span>', 'dual-focus')}`)}
${group('focus-tokens', 'Tokens', '', tbl(names('focus.ring')))}
`);

// --- Motion ---
function bezierSvg(v) {
  const [x1, y1, x2, y2] = v, W = 120, H = 80, pad = 16, X = (x) => pad + x * (W - 2 * pad), Y = (y) => H - pad - y * (H - 2 * pad);
  return `<svg class="curve" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true"><path class="curve-axis" d="M${X(0)} ${Y(0)}H${X(1)}M${X(0)} ${Y(0)}V${Y(1)}"/><path class="curve-handle" d="M${X(0)} ${Y(0)}L${X(x1)} ${Y(y1)}M${X(1)} ${Y(1)}L${X(x2)} ${Y(y2)}"/><path class="curve-line" d="M${X(0)} ${Y(0)}C${X(x1)} ${Y(y1)} ${X(x2)} ${Y(y2)} ${X(1)} ${Y(1)}"/></svg>`;
}
const motionPage = page('motion', 'Motion', 'Durations from 100 to 300ms and three easing curves taken from Garden components. With <em>reduce motion</em> turned on in the OS, every duration becomes 0ms.', `
<p class="note reduced-note" hidden>Your system has reduced motion turned on, so these durations resolve to 0ms and the demos jump instead of animating. That is the token system working as intended.</p>
${group('motion-dur', 'Durations', 'Press Play to move every dot at once with its duration and the standard easing.', `<button type="button" class="demo-btn focus-ring play" data-play="motion-dur" aria-pressed="false">▶ Play</button>` +
  tbl(names('motion.duration'), (n) => `<span class="track"><span class="dot-move" style="transition-duration:var(${cssVar(n)});transition-timing-function:var(--motion-easing-standard)"></span></span>`, null, 'args--wide'))}
${group('motion-ease', 'Easing', 'Shown at 4× the 300ms duration so the curve is visible.', `<button type="button" class="demo-btn focus-ring play" data-play="motion-ease" aria-pressed="false">▶ Play</button>` +
  tbl(names('motion.easing'), (n) => `${bezierSvg(resolved(n, 'light'))}<span class="track"><span class="dot-move" style="transition-duration:calc(var(--motion-duration-300) * 4);transition-timing-function:var(${cssVar(n)})"></span></span>`, null, 'args--wide'))}
`);

// --- Z-index ---
const zs = names('z-index').sort((a, b) => resolved(a, 'light') - resolved(b, 'light'));
const zPage = page('z-index', 'Z-index', 'A layering scale built around Garden\'s modal (400), drawer (500) and menu (1000). Always use the named layer, never a magic number.', `
${group('z-stack', 'Stack', '', `<div class="z-stack" aria-hidden="true">${zs.map((n, i) => `<span class="z-layer" style="--i:${i};z-index:var(${cssVar(n)})"><b>${n.split('.').pop()}</b> ${resolved(n, 'light')}</span>`).join('')}</div>`)}
${group('z-tokens', 'Tokens', '', tbl(zs))}
`);

// --- Breakpoints ---
const bps = names('breakpoint'), MAXBP = 1400;
const bpPage = page('breakpoints', 'Breakpoints', 'Viewport min-widths from Garden. CSS can\'t read variables inside <code>@media</code>, so treat these as the reference values for media queries and container logic.', `
${group('bp-ruler', 'Ruler', 'The marker shows your current window width.', `<div class="ruler" data-max="${MAXBP}">${bps.map((n) => { const px = parseFloat(resolved(n, 'light')); return `<span class="bp" style="left:${(px / MAXBP) * 100}%"><b>${n.split('.').pop()}</b>${px}px</span>`; }).join('')}<span class="vw-marker" aria-hidden="true"></span></div>
<p class="vw-readout" aria-live="polite"></p>`)}
${group('bp-tokens', 'Tokens', '', tbl(bps))}
`);

const PAGES = [['color', 'Color', colorPage], ['typography', 'Typography', typePage], ['space', 'Space', spacePage], ['shape', 'Radii and borders', shapePage], ['elevation', 'Elevation', elevPage], ['focus', 'Focus ring', focusPage], ['motion', 'Motion', motionPage], ['z-index', 'Z-index', zPage], ['breakpoints', 'Breakpoints', bpPage]];

// --- Components (Angular, from components/metadata + the compiled live examples) ---
const COMP = loadComponents(ROOT);
const COMP_PAGES = COMP ? componentPages(COMP.metas, { page, group, tokenNames: new Set(all.map(([n]) => n)) }) : [];
if (!COMP) console.warn('components/dist not built: the preview shows tokens only. Run npm run build in components/.');

// ---------- sidebar tree (built from the groups on each page) ----------
const leaves = (html) => [...html.matchAll(/<section class="group" id="([^"]+)"[^>]*><h2[^>]*>(.*?)<\/h2>/g)].map((m) => [m[1], m[2].replace(/<[^>]+>/g, '').split(' · ')[0]]);
const node = (id, label, html) => `<li class="node" data-node="${id}"><button type="button" class="node-btn" aria-expanded="false" aria-controls="n-${id}">${I.chevron}${I.comp}<span>${label}</span></button>
  <ul id="n-${id}" class="leaf-list" hidden><li><a class="leaf" href="#${id}" data-nav="${id}">${I.doc}<span>Docs</span></a></li>${leaves(html).map(([gid, gl]) => `<li><a class="leaf" href="#${gid}" data-nav="${gid}">${I.doc}<span>${gl}</span></a></li>`).join('')}</ul></li>`;
const treeHtml = `<ul class="tree-list">
<li><a class="leaf leaf-top" href="#overview" data-nav="overview">${I.doc}<span>Introduction</span></a></li>
<li class="root-label" aria-hidden="true">Foundations</li>
${PAGES.map(([id, label, html]) => node(id, label, html)).join('\n')}
${COMP_PAGES.length ? `<li class="root-label" aria-hidden="true">Components</li>
${[...new Set(COMP.metas.map((m) => m.category))].map((cat) => { const key = 'cat-' + cat.toLowerCase().replace(/\W+/g, '-'); return `<li class="node node-folder" data-node="${key}"><button type="button" class="node-btn" aria-expanded="false" aria-controls="n-${key}">${I.chevron}${I.folder}<span>${cat}</span></button>
  <ul id="n-${key}" class="leaf-list" hidden>${COMP_PAGES.filter((_, i) => COMP.metas[i].category === cat).map(([id, label, html]) => node(id, label, html)).join('')}</ul></li>`; }).join('\n')}` : ''}
</ul>`;

// Light-scoped re-declaration of semantic tokens, so [data-color-scheme="light"] areas stay light inside a dark page.
const semLight = all.filter(([n]) => tier(n) === 'semantic').flatMap(([n, t]) => {
  const out = [`  ${cssVar(n)}: ${css(rawValue(t, 'light'), t.$type)};`];
  if (t.$type === 'typography') out.push(`  ${cssVar(n)}-letter-spacing: ${css(rawValue(t, 'light').letterSpacing)};`);
  return out;
}).join('\n');

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${SYSTEM_NAME} · Tokens and components</title>
<meta name="claude:search" content="A Storybook-style documentation site for the foundation design tokens of a design system: sidebar tree, docs pages with token tables, toolbar with theme, zoom and viewport controls, and an addons panel with details, actions, accessibility contrast and code snippets. Covers color, typography, space, radii, elevation, focus ring, motion, z-index and breakpoints, plus live Angular components (Button, Dropdown Menu) with examples, input tables and usage guidelines. Also called a token explorer or style guide.">
<meta name="description" content="Live preview of the ${SYSTEM_NAME} foundation tokens, generated from tokens.json.">
<!-- GENERATED by preview/build-preview.mjs from tokens.json and dist/tokens.css. Do not edit by hand. -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@400;600;700;800&display=swap">
<style id="tokens-css">
${tokensCss}
/* Preview only: keep explicitly light-scoped regions light inside a dark page. */
[data-color-scheme="light"] {
  color-scheme: light;
${semLight}
}
</style>
${COMP ? `<style id="components-css">\n${COMP.css}\n</style>\n` : ''}<style id="preview-css">
${siteCss}
</style>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<div class="app" data-panel="bottom">
  <aside class="sidebar" id="sidebar" aria-label="Sidebar">
    <div class="side-top">
      <div class="brand"><span class="brand-mark" aria-hidden="true"></span><span class="brand-text"><strong>${SYSTEM_NAME}</strong><small>${count.all} tokens · ${COMP_PAGES.length} components</small></span></div>
      <div class="search"><span class="search-ico">${I.search}</span>
        <label for="q" class="sr-only">Find tokens</label>
        <input id="q" type="search" placeholder="Find tokens" autocomplete="off" aria-describedby="q-status">
        <kbd class="search-key" aria-hidden="true">/</kbd><span id="q-status" class="sr-only" aria-live="polite"></span></div>
    </div>
    <div class="tree-scroll">
      <nav id="tree" aria-label="Token documentation">${treeHtml}</nav>
      <div id="results" class="results" hidden aria-label="Search results"></div>
    </div>
    <p class="side-foot">Generated from <code>tokens.json</code> · ${new Date().toISOString().slice(0, 10)}</p>
  </aside>
  <div class="stage">
    <div class="box">
      <div class="toolbar" role="toolbar" aria-label="Preview tools">
        <button type="button" class="tool" id="t-sidebar" aria-label="Toggle sidebar (S)" title="Toggle sidebar (S)" aria-expanded="true">${I.menu}</button>
        <span class="sep" aria-hidden="true"></span>
        <button type="button" class="tool" id="z-out" aria-label="Zoom out" title="Zoom out">${I.minus}</button>
        <button type="button" class="tool" id="z-in" aria-label="Zoom in" title="Zoom in">${I.plus}</button>
        <button type="button" class="tool tool-txt" id="z-reset" aria-label="Reset zoom" title="Reset zoom">${I.reset}<span id="z-val">100%</span></button>
        <span class="sep" aria-hidden="true"></span>
        <div class="theme" role="radiogroup" aria-label="Color scheme">
          <button type="button" role="radio" data-scheme="light" aria-checked="false">Light</button>
          <button type="button" role="radio" data-scheme="dark" aria-checked="false">Dark</button>
          <button type="button" role="radio" data-scheme="system" aria-checked="true">System</button>
        </div>
        <span class="sep" aria-hidden="true"></span>
        <label class="vp"><span class="sr-only">Viewport</span><select id="vp"><option value="">Responsive</option><option value="375">Mobile · 375</option><option value="768">Tablet · 768</option><option value="1200">Desktop · 1200</option></select></label>
        <span class="grow"></span>
        <button type="button" class="tool" id="t-panel" aria-label="Toggle addons panel (A)" title="Toggle addons panel (A)" aria-expanded="true">${I.panel}</button>
      </div>
      <div class="preview" id="preview">
        <main id="main" class="frame">
${[overview, ...PAGES.map((p) => p[2]), ...COMP_PAGES.map((p) => p[2])].join('\n')}
          <p class="empty" hidden>No tokens match your search.</p>
        </main>
      </div>
    </div>
    <section class="panel" id="panel" aria-label="Addons">
      <div class="panel-bar">
        <div role="tablist" aria-label="Addon tabs" class="tabs">
          <button type="button" role="tab" id="tab-details" aria-controls="pane-details" aria-selected="true">Details</button>
          <button type="button" role="tab" id="tab-actions" aria-controls="pane-actions" aria-selected="false" tabindex="-1">Actions <span class="count" id="act-count" hidden>0</span></button>
          <button type="button" role="tab" id="tab-a11y" aria-controls="pane-a11y" aria-selected="false" tabindex="-1">Accessibility</button>
          <button type="button" role="tab" id="tab-code" aria-controls="pane-code" aria-selected="false" tabindex="-1">Code</button>
        </div>
        <div class="panel-tools"><button type="button" class="tool" id="t-pos" aria-label="Move panel to the right (D)" title="Move panel (D)">${I.posRight}</button><button type="button" class="tool" id="t-close" aria-label="Hide addons panel (A)" title="Hide panel (A)">${I.close}</button></div>
      </div>
      <div class="panes">
        <div role="tabpanel" id="pane-details" aria-labelledby="tab-details" tabindex="0"></div>
        <div role="tabpanel" id="pane-actions" aria-labelledby="tab-actions" tabindex="0" hidden></div>
        <div role="tabpanel" id="pane-a11y" aria-labelledby="tab-a11y" tabindex="0" hidden></div>
        <div role="tabpanel" id="pane-code" aria-labelledby="tab-code" tabindex="0" hidden></div>
      </div>
    </section>
  </div>
</div>
<div class="toast" role="status" aria-live="polite"></div>
<script id="token-data" type="application/json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>
<script>
${siteJs}
</script>
${COMP ? `<script type="module" id="components-js">\n${COMP.js.replace(/<\/script/gi, '<\\/script')}\n</script>` : ''}
</body>
</html>
`;
writeFileSync(path.join(ROOT, 'preview/index.html'), html);
console.log(`Built preview/index.html (${all.length} tokens, ${COMP_PAGES.length} components, ${(html.length / 1024).toFixed(0)} KB).`);
