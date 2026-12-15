import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { expect, fn, userEvent, within } from 'storybook/test';
import { HlmAccordionImports } from '@ds/helm/accordion';
import { AccordionBasicExample } from '../../preview/examples/accordion/basic';
import { AccordionMultipleExample } from '../../preview/examples/accordion/multiple';
import spec from '../../metadata/accordion.json';
import { argTypesFor, componentDocs, describe, exampleStory, forceState, statesStory, type ComponentMeta } from '../_helpers';

const m = spec as ComponentMeta;
type Args = {
  [action: `on${string}`]: (...a: any[]) => void;
  type: string; collapsible: boolean; variant: string; disableLast: boolean };

const meta: Meta<Args> = {
  title: 'Components/Navigation/Accordion',
  decorators: [moduleMetadata({ imports: [HlmAccordionImports] })],
  parameters: { layout: 'padded', docs: { description: { component: componentDocs(m) } } },
  argTypes: {
    onValueChange: { table: { category: 'Events' }, description: 'Output (valueChange). Logged in the Actions panel.' },
    ...argTypesFor(m, 'hlm-accordion', ['type', 'collapsible', 'variant']),
    disableLast: { control: 'boolean', description: 'Disables the last item (hlm-accordion-item disabled).' },
  },
  args: { onValueChange: fn(), type: 'single', collapsible: true, variant: 'divided', disableLast: false },
  render: (args) => ({
    props: args,
    template: `
      <hlm-accordion [type]="type" [collapsible]="collapsible" [variant]="variant" [value]="['sla']" (valueChange)="onValueChange($event)" style="max-width: 560px">
        <hlm-accordion-item value="sla">
          <h3 hlmAccordionHeading><button hlmAccordionTrigger>How are SLA targets calculated?</button></h3>
          <hlm-accordion-content><p style="margin: 0">From ticket creation to the first public reply, in business hours.</p></hlm-accordion-content>
        </hlm-accordion-item>
        <hlm-accordion-item value="merge">
          <h3 hlmAccordionHeading><button hlmAccordionTrigger>What happens when I merge two tickets?</button></h3>
          <hlm-accordion-content><p style="margin: 0">The source ticket is closed and its comments are copied to the target.</p></hlm-accordion-content>
        </hlm-accordion-item>
        <hlm-accordion-item value="export" [disabled]="disableLast">
          <h3 hlmAccordionHeading><button hlmAccordionTrigger>Can I export tickets to CSV?</button></h3>
          <hlm-accordion-content><p style="margin: 0">Yes, from any view's menu.</p></hlm-accordion-content>
        </hlm-accordion-item>
      </hlm-accordion>`,
  }),
};
export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = {
  play: async ({ canvasElement, args, step }) => {
    const c = within(canvasElement);
    const first = c.getByRole('button', { name: /SLA targets/ });
    const second = c.getByRole('button', { name: /merge/ });
    await step('The first item starts open and its region is labelled by its header', async () => {
      await expect(first).toHaveAttribute('aria-expanded', 'true');
      await expect(c.getByRole('region', { name: /SLA targets/ })).toBeVisible();
    });
    await step('ArrowDown moves to the next header; Enter opens it (single closes the other)', async () => {
      first.focus();
      await userEvent.keyboard('{ArrowDown}');
      await expect(second).toHaveFocus();
      await userEvent.keyboard('{Enter}');
      await expect(second).toHaveAttribute('aria-expanded', 'true');
      if (args.type === 'single') await expect(first).toHaveAttribute('aria-expanded', 'false');
      await expect(args['onValueChange']).toHaveBeenCalled();
    });
  },
};
export const Single: Story = { args: { type: 'single' } };
export const Multiple: Story = { args: { type: 'multiple' } };
export const Divided: Story = { args: { variant: 'divided' }, parameters: describe(m, 'variants', 'divided') };
export const Contained: Story = { args: { variant: 'contained' }, parameters: describe(m, 'variants', 'contained') };
export const DisabledItem: Story = { args: { disableLast: true }, parameters: describe(m, 'states', 'disabled') };

export const SingleExample = exampleStory(m, 'accordion-basic', AccordionBasicExample, 'accordion-basic-example', { parameters: { layout: 'padded' } });
export const MultipleContained = exampleStory(m, 'accordion-multiple', AccordionMultipleExample, 'accordion-multiple-example', { parameters: { layout: 'padded' } });

export const States = statesStory({
  minColumn: '200px',
  rows: [
    { label: 'collapsed', open: false },
    { label: 'expanded', open: true },
  ].map((r) => ({
    label: r.label,
    cell: (s) => `<hlm-accordion variant="contained" [value]="${r.open ? "['a']" : '[]'}"><hlm-accordion-item value="a"${s === 'disabled' ? ' disabled' : ''}><h3 hlmAccordionHeading><button hlmAccordionTrigger>Notifications</button></h3><hlm-accordion-content [region]="false"><p style="margin: 0">Email me on new replies.</p></hlm-accordion-content></hlm-accordion-item></hlm-accordion>`,
  })),
});
export const Hover: Story = { parameters: forceState('hover', describe(m, 'states', 'hover')?.['docs']?.description?.story) };
export const FocusVisible: Story = { name: 'Focus-visible', parameters: forceState('focus-visible', describe(m, 'states', 'focus-visible')?.['docs']?.description?.story) };
export const Active: Story = { parameters: forceState('active', describe(m, 'states', 'active')?.['docs']?.description?.story) };
