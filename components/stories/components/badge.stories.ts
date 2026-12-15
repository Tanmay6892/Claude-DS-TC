import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { HlmBadgeImports } from '@ds/helm/badge';
import { BadgeVariantsExample } from '../../preview/examples/badge/variants';
import { BadgeUsageExample } from '../../preview/examples/badge/usage';
import spec from '../../metadata/badge.json';
import { argTypesFor, componentDocs, describe, exampleStory, type ComponentMeta } from '../_helpers';

const m = spec as ComponentMeta;
type Args = { label: string; variant: string; appearance: string; size: string; dot: boolean };

const meta: Meta<Args> = {
  title: 'Components/Data display/Badge',
  decorators: [moduleMetadata({ imports: [HlmBadgeImports] })],
  parameters: { docs: { description: { component: componentDocs(m) } } },
  argTypes: { label: { control: 'text', description: 'Badge text (projected content).' }, ...argTypesFor(m, '[hlmBadge]', ['variant', 'appearance', 'size', 'dot']) },
  args: { label: 'Pending', variant: 'neutral', appearance: 'subtle', size: 'md', dot: false },
  render: (args) => ({ props: args, template: `<span hlmBadge [variant]="variant" [appearance]="appearance" [size]="size" [dot]="dot">{{ label }}</span>` }),
};
export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = {};
export const Neutral: Story = { args: { variant: 'neutral', label: 'Closed' } };
export const Info: Story = { args: { variant: 'info', label: 'New' } };
export const Success: Story = { args: { variant: 'success', label: 'Solved' } };
export const Warning: Story = { args: { variant: 'warning', label: 'Pending' } };
export const Danger: Story = { args: { variant: 'danger', label: 'Urgent' } };
export const Subtle: Story = { args: { appearance: 'subtle', variant: 'info', label: 'New' }, parameters: describe(m, 'variants', 'subtle') };
export const Solid: Story = { args: { appearance: 'solid', variant: 'info', label: 'New' }, parameters: describe(m, 'variants', 'solid') };
export const Outline: Story = { args: { appearance: 'outline', variant: 'info', label: 'New' }, parameters: describe(m, 'variants', 'outline') };
export const Small: Story = { args: { size: 'sm' } };
export const WithDot: Story = { args: { dot: true, variant: 'success', label: 'Online' } };

export const AllVariants = exampleStory(m, 'badge-variants', BadgeVariantsExample, 'badge-variants-example');
export const InContext = exampleStory(m, 'badge-usage', BadgeUsageExample, 'badge-usage-example');
