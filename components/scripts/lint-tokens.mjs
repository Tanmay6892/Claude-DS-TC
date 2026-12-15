// Token lint for component CSS. Run: node scripts/lint-tokens.mjs   (exit 1 on any error)
// Enforces the system's first rule: components use semantic tokens only.
//  - every var(--x) must be a real token (or a private --_x / runtime --ds-x property)
//  - the token must be semantic, or from a category with no semantic layer (radius, border-width,
//    icon-size, motion, opacity, z-index)
//  - no raw colors (hex, rgb, hsl) and no raw lengths (px, rem, em) other than 0
// Also returns the tokens each component uses, which build.mjs writes into the metadata JSON.
// App and prototype CSS under apps/ is held to the same rules (errors only, no usage report).
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
export const PKG = path.resolve(HERE, '..');
const FLAT = path.resolve(PKG, '../dist/tokens.flat.json');
const DIRECT = /^(radius|border-width|icon-size|motion|opacity|z-index)\./;
const SKIP = new Set(['base.css']); // a11y utility, see the comment in that file

export function lintComponents() {
  const tokens = new Map(JSON.parse(readFileSync(FLAT, 'utf8')).tokens.map((t) => [t.cssVar, t]));
  const byVar = (v) => tokens.get(v) || tokens.get(v.replace(/-letter-spacing$/, ''));
  const errors = [], usage = {};
  const uiDir = path.join(PKG, 'src/helm');
  const files = [];
  for (const dir of readdirSync(uiDir, { withFileTypes: true }).filter((d) => d.isDirectory())) {
    for (const file of readdirSync(path.join(uiDir, dir.name)).filter((f) => f.endsWith('.css') && !SKIP.has(f))) files.push({ rel: `src/helm/${dir.name}/${file}`, key: dir.name });
  }
  const appsDir = path.join(PKG, 'apps');
  if (existsSync(appsDir)) {
    for (const f of readdirSync(appsDir, { recursive: true }).map(String).filter((f) => f.endsWith('.css')).sort()) files.push({ rel: `apps/${f.replace(/\\/g, '/')}`, key: null });
  }
  for (const { rel, key } of files) {
    {
      const used = new Set();
      readFileSync(path.join(PKG, rel), 'utf8').split('\n').forEach((raw, i) => {
        const line = raw.replace(/\/\*.*?\*\//g, '');
        const at = `${rel}:${i + 1}`;
        for (const [, v] of line.matchAll(/var\((--[\w-]+)/g)) {
          if (v.startsWith('--_') || v.startsWith('--ds-')) continue; // private or runtime (set by JS) properties
          const t = byVar(v);
          if (!t) { errors.push(`${at} ${v} is not a token`); continue; }
          if (t.tier !== 'semantic' && !DIRECT.test(t.name)) errors.push(`${at} ${v} is a primitive (${t.name}); use a semantic token`);
          used.add(t.name);
        }
        if (/#[0-9a-f]{3,8}\b/i.test(line)) errors.push(`${at} raw hex color`);
        if (/\b(rgba?|hsla?|oklch)\(/i.test(line)) errors.push(`${at} raw color function`);
        const len = line.match(/(?<![\w-])(\d*\.?\d+)(px|rem|em)\b/);
        if (len && parseFloat(len[1]) !== 0) errors.push(`${at} raw length ${len[0]}`);
      });
      if (key) usage[key] = [...(usage[key] || []), ...used].sort();
    }
  }
  return { errors, usage };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { errors, usage } = lintComponents();
  for (const [c, list] of Object.entries(usage)) console.log(`${c}: ${list.length} tokens`);
  if (errors.length) { errors.forEach((e) => console.error('✗ ' + e)); process.exit(1); }
  console.log('Token lint passed: semantic tokens only, no raw colors or lengths.');
}
