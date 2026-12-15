import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { Palette, TokenTable, type Preview } from './token-table';

// Foundations: one docs page per token family, generated from dist/tokens.flat.json.
// Rebuild tokens (node scripts/build.mjs at the repo root) and these pages update.
type Section = { prefix: string; heading: string; preview: Preview };
const page = (summary: string): Partial<Meta> => ({
  decorators: [moduleMetadata({ imports: [TokenTable, Palette] })],
  parameters: { layout: 'padded', controls: { disable: true }, a11y: { test: 'off' }, docs: { description: { component: summary } } },
});
const story = (sections: Section[], name?: string): StoryObj => ({
  name,
  render: () => ({
    props: { sections },
    template: `@for (s of sections; track s.prefix) { <ds-token-table [prefix]="s.prefix" [heading]="s.heading" [preview]="s.preview" /> }`,
  }),
});
export { page, story };
