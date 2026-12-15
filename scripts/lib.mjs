// Shared helpers for build.mjs and validate.mjs. No dependencies; Node 18+.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const loadTokens = () => JSON.parse(readFileSync(path.join(ROOT, 'tokens.json'), 'utf8'));

const isToken = (n) => n && typeof n === 'object' && '$value' in n;

/** Flatten the tree into a Map of "dot.path" -> token node. */
export function flatten(tree) {
  const out = new Map();
  (function walk(node, trail) {
    for (const [k, v] of Object.entries(node)) {
      if (k.startsWith('$') || !v || typeof v !== 'object') continue;
      const p = [...trail, k];
      if (isToken(v)) out.set(p.join('.'), v);
      else walk(v, p);
    }
  })(tree, []);
  return out;
}

/** Every {alias} path used anywhere inside a value (strings, arrays, objects). */
export function refsIn(value, acc = []) {
  if (typeof value === 'string') for (const m of value.matchAll(/\{([^{}"]+)\}/g)) acc.push(m[1]);
  else if (Array.isArray(value)) value.forEach((v) => refsIn(v, acc));
  else if (value && typeof value === 'object') Object.values(value).forEach((v) => refsIn(v, acc));
  return acc;
}
export const isRef = (v) => typeof v === 'string' && /^\{[^}]+\}$/.test(v);
export const refPath = (v) => v.slice(1, -1);

/** Raw value of a token for a mode (dark falls back to $value). */
export const rawValue = (tok, mode) =>
  mode === 'dark' && tok.$extensions?.['ds.modes']?.dark !== undefined ? tok.$extensions['ds.modes'].dark : tok.$value;

/** Fully resolve aliases (deep) for a mode. */
export function resolve(value, tokens, mode, seen = []) {
  if (isRef(value)) {
    const p = refPath(value);
    if (seen.includes(p)) throw new Error(`Circular reference: ${[...seen, p].join(' -> ')}`);
    const t = tokens.get(p);
    if (!t) throw new Error(`Unresolved reference {${p}}`);
    return resolve(rawValue(t, mode), tokens, mode, [...seen, p]);
  }
  if (Array.isArray(value)) return value.map((v) => resolve(v, tokens, mode, seen));
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, resolve(v, tokens, mode, seen)]));
  return value;
}

/** Color helpers */
export function parseColor(s) {
  let m = /^#([0-9a-f]{6})$/i.exec(s);
  if (m) return { r: parseInt(m[1].slice(0, 2), 16), g: parseInt(m[1].slice(2, 4), 16), b: parseInt(m[1].slice(4, 6), 16), a: 1 };
  m = /^rgba\((\d+),\s*(\d+),\s*(\d+),\s*([\d.]+)\)$/.exec(s);
  if (m) return { r: +m[1], g: +m[2], b: +m[3], a: +m[4] };
  throw new Error(`Unparseable color ${s}`);
}
export const over = (fg, bg) => ({ r: fg.r * fg.a + bg.r * (1 - fg.a), g: fg.g * fg.a + bg.g * (1 - fg.a), b: fg.b * fg.a + bg.b * (1 - fg.a), a: 1 });
const lin = (c) => ((c /= 255) <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const lum = ({ r, g, b }) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
export function contrast(a, b) {
  const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}
