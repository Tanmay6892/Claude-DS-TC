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

const list = (items: string[] = []) => items.map((x) => `- ${x}`).join('\n');
const section = (title: string, body: string) => (body.trim() ? `### ${title}\n\n${body}\n\n` : '');

/** Markdown for the autodocs page: summary, import, usage guidance and accessibility. */
export function componentDocs(m: ComponentMeta): string {
  const g = m.guidelines ?? {};
  const a = m.accessibility ?? {};
  const keys = a.keyboard?.length
    ? `| Keys | Action |\n|---|---|\n${a.keyboard.map((k) => `| ${k.keys} | ${k.action.replace(/\|/g, '\\|')} |`).join('\n')}`
    : '';
  return [
    `${m.summary}\n\n**Status:** ${m.status} · **Version:** ${m.version} · **Selector:** \`${m.selector}\`\n`,
    '```ts\n' + m.import + '\n```\n',
    section('When to use', list(g.when)),
    section('When not to use', list(g.whenNot)),
    section('Do', list(g.do)),
    section("Don't", list(g.dont)),
    section('Content', list(m.content)),
    section('Accessibility', [a.role ? `**Role:** ${a.role}` : '', keys, list(a.notes)].filter(Boolean).join('\n\n')),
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
      description: p.description,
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
      docs: { description: { story: `${ex.description}\n\nSource: \`components/${ex.file}\`` } },
      ...extra.parameters,
    },
  };
}

/** Description for a variant or state story, taken from metadata. */
export function describe(m: ComponentMeta, kind: 'variants' | 'states', name: string): StoryObj['parameters'] {
  const item = (m[kind] ?? []).find((v) => v.name === name) as { use?: string; description?: string } | undefined;
  const text = item?.use ?? item?.description;
  return text ? { docs: { description: { story: text } } } : {};
}
