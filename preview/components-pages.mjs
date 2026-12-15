// Component docs pages for the preview site, generated from components/metadata/*.json and the
// example files. Live examples are mounted by components/dist/preview.js (Angular) into [data-demo].
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import path from 'node:path';

export function loadComponents(ROOT) {
  const dir = path.join(ROOT, 'components');
  const need = ['dist/preview.js', 'dist/components.css'].map((f) => path.join(dir, f));
  if (!need.every(existsSync)) return null; // components not built yet: preview shows tokens only
  const metas = readdirSync(path.join(dir, 'metadata')).filter((f) => f.endsWith('.json')).sort().map((f) => {
    const m = JSON.parse(readFileSync(path.join(dir, 'metadata', f), 'utf8'));
    m.examples.forEach((e) => { e.code = readFileSync(path.join(dir, e.file), 'utf8').trim(); });
    return m;
  });
  // Sidebar order: categories, then components within each, in the order designers expect.
  const ORDER = ['button', 'dropdown-menu', 'popover', 'field', 'input', 'textarea', 'select', 'checkbox', 'radio-group', 'switch', 'alert', 'toast', 'dialog', 'progress', 'skeleton', 'tabs', 'breadcrumb', 'pagination', 'accordion', 'card', 'badge', 'avatar', 'tooltip', 'table'];
  const rank = (m) => (ORDER.indexOf(m.slug) + 1 || 999);
  metas.sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name));
  return { metas, css: readFileSync(need[1], 'utf8'), js: readFileSync(need[0], 'utf8') };
}

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Tiny TSX highlighter: comments, strings, JSX tag names, keywords. Works on escaped text. */
export function hlTsx(src) {
  return esc(src).split('\n').map((line) => {
    const m = line.match(/^(\s*)(\/\/.*)$/);
    if (m) return `${m[1]}<span class="t-com">${m[2]}</span>`;
    return line
      .replace(/(&#39;|')(?:(?!\1).)*\1|(&quot;)(?:(?!&quot;).)*&quot;/g, (s) => `<span class="t-str">${s}</span>`)
      .replace(/(&lt;\/?)([A-Za-z][\w.]*)/g, '$1<span class="t-fn">$2</span>')
      .replace(/\b(import|from|export|default|function|return|const|as|type)\b(?![^<]*<\/span>)/g, '<span class="t-key">$1</span>');
  }).join('\n');
}

export function componentPages(metas, { page, group, tokenNames }) {
  const chip = (t) => (tokenNames.has(t) ? `<button type="button" class="tok-chip" data-tn="${esc(t)}" title="Inspect ${esc(t)} in the addons panel">${esc(t)}</button>` : `<code>${esc(t)}</code>`);
  const propsTable = (props) => props.length
    ? `<div class="args-wrap"><table class="args args--props"><thead><tr><th scope="col">Prop</th><th scope="col">Type</th><th scope="col">Default</th><th scope="col">Description</th></tr></thead><tbody>${props.map((p) =>
      `<tr><td><code class="prop-name">${esc(p.name)}</code></td><td><code class="prop-type">${esc(p.type)}</code></td><td><code>${esc(p.default)}</code></td><td>${esc(p.description)}</td></tr>`).join('')}</tbody></table></div>`
    : '<p class="muted">No props beyond standard HTML attributes.</p>';
  const simpleTable = (head, rows) => `<div class="args-wrap"><table class="args args--props"><thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const list = (items) => `<ul class="bul">${items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
  const codeBlock = (code, cap = 'TSX') => `<div class="codeblock"><span class="cap">${cap}</span><pre><code>${hlTsx(code)}</code></pre><button type="button" class="copy" data-copy="${esc(code)}" data-kind="snippet">Copy</button></div>`;

  return metas.map((m) => {
    const examples = m.examples.map((e) => `<article class="example" id="ex-${e.id}">
      <h3>${esc(e.title)}</h3><p class="ex-desc">${esc(e.description)}</p>
      <div class="demo-canvas" data-demo="${e.id}"></div>
      <details class="ex-code"><summary>Show code</summary>${codeBlock(e.code)}</details></article>`).join('');
    const body = `
<div class="comp-meta"><span class="tag">${esc(m.category)}</span><span class="tag tag-status">${esc(m.status)}</span><span class="tag">v${esc(m.version)}</span>
  <span class="tag">Headless: <code>${esc(m.layers.brain)}</code></span><span class="tag">Styled: <code>${esc(m.layers.helm)}</code></span></div>
${codeBlock(m.import, 'Import')}
${m.slug === 'button' ? group(`${m.slug}-playground`, 'Playground', 'Change the controls to try every prop. The snippet below updates with them, and clicks show up in the Actions tab.', '<div data-demo="button-playground"></div>') : ''}
${group(`${m.slug}-examples`, 'Examples', 'Live Angular components (compiled from the real source), painted with the real tokens. Switch Light and Dark in the toolbar to check both modes.', examples)}
${group(`${m.slug}-anatomy`, 'Anatomy', '', simpleTable(['Part', 'What it is', 'Key tokens'], m.anatomy.map((a) => [`<strong>${esc(a.part)}</strong>`, esc(a.description), a.tokens.map(chip).join(' ')])))}
${group(`${m.slug}-api`, 'API', `Two layers, like Spartan UI's brain and helm: <code>${esc(m.layers.brain)}</code> owns behaviour and ARIA with no styles, and <code>${esc(m.layers.helm)}</code> adds classes from <code>${esc(m.layers.styles)}</code>.`,
  m.parts.map((p) => `<div class="part"><h3><code>${esc(p.name)}</code>${p.element && p.element !== '—' ? ` <small>renders <code>${esc(p.element)}</code></small>` : ''}</h3><p>${esc(p.description)}</p>${propsTable(p.props)}</div>`).join(''))}
${group(`${m.slug}-variants`, m.sizes.length ? 'Variants and sizes' : 'Item variants', '', simpleTable(['Variant', 'When to use', 'Tokens'], m.variants.map((v) => [`<code>${esc(v.name)}</code>`, esc(v.use), Object.entries(v.tokens).map(([k, t]) => `<div class="tk"><b>${esc(k)}</b> ${esc(t)}</div>`).join('')]))
  + (m.sizes.length ? simpleTable(['Size', 'Height', 'Text', 'Icon', 'Use'], m.sizes.map((s) => [`<code>${esc(s.name)}</code>`, esc(s.height), esc(s.text), esc(s.icon), esc(s.use)])) : ''))}
${group(`${m.slug}-states`, 'States', '', simpleTable(['State', 'Behaviour and tokens'], m.states.map((s) => [`<code>${esc(s.name)}</code>`, esc(s.description)])))}
${group(`${m.slug}-usage`, 'Usage guidelines', '', `<div class="guide-grid">
  <div class="guide"><h3>When to use</h3>${list(m.guidelines.when)}</div>
  <div class="guide"><h3>When not to use</h3>${list(m.guidelines.whenNot)}</div>
  <div class="guide guide-do"><h3>Do</h3>${list(m.guidelines.do)}</div>
  <div class="guide guide-dont"><h3>Don't</h3>${list(m.guidelines.dont)}</div></div>`)}
${group(`${m.slug}-content`, 'Content guidelines', '', list(m.content))}
${group(`${m.slug}-a11y`, 'Accessibility', esc(m.accessibility.role), simpleTable(['Keys', 'Action'], m.accessibility.keyboard.map((k) => [`<kbd>${esc(k.keys)}</kbd>`, esc(k.action)])) + list(m.accessibility.notes))}
${group(`${m.slug}-tokens`, 'Tokens used', `Collected from <code>${esc(m.layers.styles)}</code> by the token lint. Select a token to inspect it in the addons panel.`, `<div class="tok-chips">${m.tokens.map(chip).join('')}</div>`)}
${group(`${m.slug}-ai`, 'For AI agents', `Machine-readable spec: <code>components/metadata/${m.slug}.json</code>. Short reference: <code>components/COMPONENTS.md</code>.`, list(m.aiHints))}
`;
    return [m.slug, m.name, page(m.slug, m.name, esc(m.summary), body)];
  });
}
