import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { expect, within } from 'storybook/test';
import { HlmProgressImports } from '@ds/helm/progress';
import { ProgressLinearExample } from '../../preview/examples/progress/linear';
import { ProgressIndeterminateExample } from '../../preview/examples/progress/indeterminate';
import { ProgressCircleExample } from '../../preview/examples/progress/circle';
import spec from '../../metadata/progress.json';
import { argTypesFor, componentDocs, describe, exampleStory, type ComponentMeta } from '../_helpers';

const m = spec as ComponentMeta;
type Args = { shape: string; indeterminate: boolean; value: number; max: number; label: string; showValue: boolean; valueLabel: string; size: string; variant: string };

const meta: Meta<Args> = {
  title: 'Components/Feedback/Progress',
  decorators: [moduleMetadata({ imports: [HlmProgressImports] })],
  parameters: { docs: { description: { component: componentDocs(m) } } },
  argTypes: {
    shape: { control: 'select', options: ['linear', 'circle'], description: 'hlm-progress or hlm-progress-circle.' },
    indeterminate: { control: 'boolean', description: 'value = null.' },
    value: { control: { type: 'range', min: 0, max: 100, step: 1 }, description: 'Current value.' },
    max: { control: { type: 'number', min: 1 }, description: 'Maximum.' },
    label: { control: 'text', description: 'Visible label; also the accessible name.' },
    valueLabel: { control: 'text', description: 'Replaces the percentage (empty = percentage).' },
    ...argTypesFor(m, 'hlm-progress', ['showValue', 'size', 'variant']),
  },
  args: { shape: 'linear', indeterminate: false, value: 42, max: 100, label: 'Uploading report.pdf', showValue: true, valueLabel: '', size: 'md', variant: 'primary' },
  render: (args) => ({
    props: { ...args, v: args.indeterminate ? null : args.value, vl: args.valueLabel || null },
    template: args.shape === 'circle'
      ? `<hlm-progress-circle [value]="v" [max]="max" [label]="label" [showValue]="showValue" [valueLabel]="vl" [size]="size" [variant]="variant" />`
      : `<div style="width: 360px"><hlm-progress [value]="v" [max]="max" [label]="label" [showValue]="showValue" [valueLabel]="vl" [size]="size" [variant]="variant" /></div>`,
  }),
};
export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = {
  play: async ({ canvasElement, args, step }) => {
    await step('role=progressbar, named by the label, with value text', async () => {
      const bar = within(canvasElement).getByRole('progressbar', { name: args.label });
      if (args.indeterminate) await expect(bar).not.toHaveAttribute('aria-valuenow');
      else await expect(bar).toHaveAttribute('aria-valuenow', String(Math.min(args.value, args.max)));
    });
  },
};
export const Determinate: Story = { parameters: describe(m, 'states', 'loading') };
export const Indeterminate: Story = { args: { indeterminate: true, label: 'Connecting to your mail server' }, parameters: describe(m, 'states', 'indeterminate') };
export const Complete: Story = { args: { value: 100, variant: 'success', label: 'Export complete' }, parameters: describe(m, 'states', 'complete') };
export const StepCount: Story = { args: { value: 2, max: 5, valueLabel: 'Step 2 of 5', label: 'Importing tickets' } };
export const Small: Story = { args: { size: 'sm' } };
export const Large: Story = { args: { size: 'lg' } };
export const Primary: Story = { args: { variant: 'primary' }, parameters: describe(m, 'variants', 'primary') };
export const Success: Story = { args: { variant: 'success', value: 100, label: 'Export complete' }, parameters: describe(m, 'variants', 'success') };
export const Warning: Story = { args: { variant: 'warning', value: 85, label: 'Storage used' }, parameters: describe(m, 'variants', 'warning') };
export const Danger: Story = { args: { variant: 'danger', value: 100, label: 'Seats used' }, parameters: describe(m, 'variants', 'danger') };
export const Circle: Story = { args: { shape: 'circle', size: 'lg', value: 75, label: 'Profile complete' } };
export const CircleIndeterminate: Story = { args: { shape: 'circle', indeterminate: true, label: 'Loading conversation' } };

export const Linear = exampleStory(m, 'progress-linear', ProgressLinearExample, 'progress-linear-example');
export const IndeterminateExample = exampleStory(m, 'progress-indeterminate', ProgressIndeterminateExample, 'progress-indeterminate-example');
export const Circular = exampleStory(m, 'progress-circle', ProgressCircleExample, 'progress-circle-example');
