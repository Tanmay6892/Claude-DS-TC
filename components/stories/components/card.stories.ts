import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { HlmCardImports } from '@ds/helm/card';
import { HlmButtonImports } from '@ds/helm/button';
import { CardBasicExample } from '../../preview/examples/card/basic';
import { CardVariantsExample } from '../../preview/examples/card/variants';
import { CardLinkExample } from '../../preview/examples/card/link';
import spec from '../../metadata/card.json';
import { type ComponentMeta, argTypesFor, componentDocs, describe, exampleStory, statesStory } from '../_helpers';

const m = spec as ComponentMeta;
type Args = { title: string; description: string; body: string; variant: string; flush: boolean; withFooter: boolean };

const meta: Meta<Args> = {
  title: 'Components/Data display/Card',
  decorators: [moduleMetadata({ imports: [HlmCardImports, HlmButtonImports] })],
  parameters: { docs: { description: { component: componentDocs(m) } } },
  argTypes: {
    title: { control: 'text' }, description: { control: 'text' }, body: { control: 'text' },
    ...argTypesFor(m, '[hlmCard] / hlm-card', ['variant', 'flush']),
    withFooter: { control: 'boolean', description: 'Adds hlm-card-footer with actions.' },
  },
  args: { title: 'Weekly summary', description: 'Billing group · last 7 days', body: '128 tickets solved, median first reply 42 minutes.', variant: 'outline', flush: false, withFooter: true },
  render: (args) => ({
    props: args,
    template: `
      <section hlmCard [variant]="variant" [flush]="flush" style="width: 360px" aria-labelledby="card-title">
        <hlm-card-header><h3 hlmCardTitle id="card-title">{{ title }}</h3><p hlmCardDescription>{{ description }}</p></hlm-card-header>
        <hlm-card-content><p style="margin: 0">{{ body }}</p></hlm-card-content>
        @if (withFooter) { <hlm-card-footer><button hlmBtn variant="secondary" size="sm">Open report</button></hlm-card-footer> }
      </section>`,
  }),
};
export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = {};
export const Outline: Story = { args: { variant: 'outline' }, parameters: describe(m, 'variants', 'outline') };
export const Elevated: Story = { args: { variant: 'elevated' }, parameters: describe(m, 'variants', 'elevated') };
export const Filled: Story = { args: { variant: 'filled' }, parameters: describe(m, 'variants', 'filled') };
export const Flush: Story = { args: { flush: true } };

export const Requester = exampleStory(m, 'card-basic', CardBasicExample, 'card-basic-example');
export const AllVariants = exampleStory(m, 'card-variants', CardVariantsExample, 'card-variants-example', { parameters: { layout: 'padded' } });
export const LinkCard = exampleStory(m, 'card-link', CardLinkExample, 'card-link-example');

export const States = statesStory({
  states: ['rest', 'hover', 'focus-visible'],
  minColumn: '220px',
  rows: ['outline', 'elevated', 'filled'].map((v) => ({
    label: v,
    cell: (s) => `<a hlmCard variant="${v}" href="#"><hlm-card-header><h3 hlmCardTitle>Billing</h3><p hlmCardDescription>12 open tickets</p></hlm-card-header></a>`,
  })),
  description: 'Link cards (a[hlmCard]) are the only interactive cards; static cards have no hover or focus state.',
});
