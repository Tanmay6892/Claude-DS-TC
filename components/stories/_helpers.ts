// Shared helpers for the component stories. Usage guidance and control definitions come from
// metadata/*.json, the same source as docs/*.md and COMPONENTS.md, so Storybook never drifts from them.
import type { ArgTypes, StoryObj } from '@storybook/angular';
import type { Type } from '@angular/core';

export interface ComponentMeta {
  name: string;
  slug: string;
  category: string;
  status: string;
  version: string;
  summary: string;
  import: string;
  selector: string;
  parts: { name: string; element: string; description: string; props?: { name: string; type: string; default?: string; description: string }[] }[];
  guidelines?: { when?: string[]; whenNot?: string[]; do?: string[]; dont?: string[] };
  content?: string[];
  accessibility?: { role?: string; keyboard?: { keys: string; action: string }[]; notes?: string[] };
  examples: { id: string; title: string; description: string; file: string }[];
  variants?: { name: string; use: string }[];
  states?: { name: string; description: string }[];
}

/** Markdown-safe text: wraps raw HTML tags such as <button> in backticks so they show instead of vanishing. */
export const md = (text: string) => text.replace(/`[^`]*`|<\/?[a-zA-Z][^<>]*>/g, (t) => (t.startsWith('`') ? t : '`' + t + '`'));
const list = (items: string[] = []) => items.map((x) => `- ${md(x)}`).join('\n');
const section = (title: string, body: string) => (body.trim() ? `### ${title}\n\n${body}\n\n` : '');

/** Markdown for the autodocs page: summary, import, usage guidance and accessibility. */
export function componentDocs(m: ComponentMeta): string {
  const g = m.guidelines ?? {};
  const a = m.accessibility ?? {};
  const keys = a.keyboard?.length
    ? `| Keys | Action |\n|---|---|\n${a.keyboard.map((k) => `| ${md(k.keys)} | ${md(k.action).replace(/\|/g, '\\|')} |`).join('\n')}`
    : '';
  return [
    `${md(m.summary)}\n\n**Status:** ${m.status} · **Version:** ${m.version} · **Selector:** \`${m.selector}\`\n`,
    '```ts\n' + m.import + '\n```\n',
    section('When to use', list(g.when)),
    section('When not to use', list(g.whenNot)),
    section('Do', list(g.do)),
    section("Don't", list(g.dont)),
    section('Content', list(m.content)),
    section('Accessibility', [a.role ? `**Role:** ${md(a.role)}` : '', keys, list(a.notes)].filter(Boolean).join('\n\n')),
    `Full reference: \`components/docs/${m.slug}.md\` · machine-readable spec: \`components/metadata/${m.slug}.json\`.`,
  ].join('\n');
}

/** Storybook controls for one part's inputs, built from its metadata props. */
export function argTypesFor(m: ComponentMeta, partName: string, only?: string[]): ArgTypes {
  const part = m.parts.find((p) => p.name === partName);
  if (!part) throw new Error(`${m.name}: no part named ${partName}`);
  const out: ArgTypes = {};
  for (const p of part.props ?? []) {
    if (only && !only.includes(p.name)) continue;
    if (!/^[a-zA-Z-]+$/.test(p.name)) continue; // outputs, methods, forms bindings
    const literals = [...p.type.matchAll(/'([^']+)'/g)].map((x) => x[1]);
    const control =
      literals.length > 1 && /^('[^']+'\s*\|?\s*)+$/.test(p.type.trim()) ? { type: 'select' as const }
      : /^boolean/.test(p.type) ? { type: 'boolean' as const }
      : /^number/.test(p.type) ? { type: 'number' as const }
      : /^string/.test(p.type) ? { type: 'text' as const }
      : false;
    out[p.name] = {
      description: md(p.description),
      control,
      ...(control && control.type === 'select' ? { options: literals } : {}),
      table: { type: { summary: p.type }, defaultValue: p.default ? { summary: p.default } : undefined, category: part.name },
    };
  }
  return out;
}

/** A story that mounts one of the live examples from preview/examples/ unchanged. */
export function exampleStory(m: ComponentMeta, id: string, component: Type<unknown>, selector: string, extra: Partial<StoryObj> = {}): StoryObj {
  const ex = m.examples.find((e) => e.id === id);
  if (!ex) throw new Error(`${m.name}: no example ${id}`);
  return {
    name: ex.title,
    render: () => ({ template: `<${selector} />`, moduleMetadata: { imports: [component] } }),
    ...extra,
    parameters: {
      controls: { disable: true },
      docs: { description: { story: `${md(ex.description)}\n\nSource: \`components/${ex.file}\`` } },
      ...extra.parameters,
    },
  };
}

/** Description for a variant or state story, taken from metadata. */
export function describe(m: ComponentMeta, kind: 'variants' | 'states', name: string): StoryObj['parameters'] {
  const item = (m[kind] ?? []).find((v) => v.name === name) as { use?: string; description?: string } | undefined;
  const text = item?.use ?? item?.description;
  return text ? { docs: { description: { story: md(text) } } } : {};
}

// ---------- Interaction states ----------
// storybook-addon-pseudo-states rewrites :hover, :focus-visible, :focus and :active rules so they can be
// forced with a class. A cell marked data-state="hover" (etc.) gets that state on itself and every element
// inside it, so a States story can show every state side by side, statically, in Docs too.

export type StateName = 'rest' | 'hover' | 'focus-visible' | 'focus' | 'active' | 'disabled';

const STATE_LABEL: Record<StateName, string> = { rest: 'Rest', hover: 'Hover', 'focus-visible': 'Focus-visible', focus: 'Focus', active: 'Active (pressed)', disabled: 'Disabled' };

export const PSEUDO_FROM_DATA_STATE = {
  hover: ['[data-state~="hover"]', '[data-state~="hover"] *'],
  focusVisible: ['[data-state~="focus-visible"]', '[data-state~="focus-visible"] *'],
  focus: ['[data-state~="focus"]', '[data-state~="focus"] *'],
  active: ['[data-state~="active"]', '[data-state~="active"] *'],
};

/** Parameters that force one state on the whole story (for single-state stories). */
export const forceState = (s: 'hover' | 'focus-visible' | 'focus' | 'active', text?: string) => ({
  pseudo: { [s === 'focus-visible' ? 'focusVisible' : s]: true },
  ...(text ? { docs: { description: { story: text } } } : {}),
});

/**
 * A grid story: one row per entry in `rows`, one column per state. `cell(state)` returns the markup for
 * one cell; use the state to add attributes such as `disabled`.
 */
export function statesStory(opts: {
  rows: { label: string; cell: (s: StateName) => string }[];
  states?: StateName[];
  description?: string;
  minColumn?: string;
}): StoryObj {
  const states = opts.states ?? ['rest', 'hover', 'focus-visible', 'active', 'disabled'];
  const cols = `${opts.rows.length > 1 || opts.rows[0]?.label ? 'max-content ' : ''}repeat(${states.length}, minmax(${opts.minColumn ?? 'max-content'}, 1fr))`;
  const showRowLabels = opts.rows.length > 1 || !!opts.rows[0]?.label;
  const head = `${showRowLabels ? '<span></span>' : ''}${states.map((s) => `<span class="text-label-sm" style="color: var(--color-foreground-neutral-subtle)">${STATE_LABEL[s]}</span>`).join('')}`;
  const body = opts.rows
    .map((r) => `${showRowLabels ? `<span class="text-label-sm" style="color: var(--color-foreground-neutral-subtle)">${r.label}</span>` : ''}${states.map((s) => `<div data-state="${s}">${r.cell(s)}</div>`).join('')}`)
    .join('');
  return {
    name: 'States',
    render: () => ({
      template: `<div style="display: grid; grid-template-columns: ${cols}; gap: var(--space-stack-md) var(--space-inline-lg); align-items: center">${head}${body}</div>`,
    }),
    parameters: {
      layout: 'padded',
      controls: { disable: true },
      pseudo: PSEUDO_FROM_DATA_STATE,
      docs: { description: { story: opts.description ?? 'Every interaction state side by side. Hover, focus-visible and active are forced with the pseudo-states addon, so they render exactly as the CSS defines them, in both themes.' } },
    },
  };
}
