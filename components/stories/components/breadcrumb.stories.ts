import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { fn } from 'storybook/test';
import { HlmBreadcrumbImports } from '@ds/helm/breadcrumb';
import { BreadcrumbBasicExample } from '../../preview/examples/breadcrumb/basic';
import { BreadcrumbCollapsedExample } from '../../preview/examples/breadcrumb/collapsed';
import spec from '../../metadata/breadcrumb.json';
import { type ComponentMeta, argTypesFor, componentDocs, describe, exampleStory, forceState } from '../_helpers';

const m = spec as ComponentMeta;
type Args = {
  [action: `on${string}`]: (...a: any[]) => void;
  items: { label: string; href?: string }[]; maxVisible: number; moreLabel: string; ariaLabel: string };

const ITEMS = [
  { label: 'Admin center', href: '#' },
  { label: 'Objects and rules', href: '#' },
  { label: 'Business rules', href: '#' },
  { label: 'Triggers', href: '#' },
  { label: 'Notify requester of comment update', href: '#' },
  { label: 'Edit trigger' },
];

const meta: Meta<Args> = {
  title: 'Components/Navigation/Breadcrumb',
  decorators: [moduleMetadata({ imports: [HlmBreadcrumbImports] })],
  parameters: { docs: { description: { component: componentDocs(m) } } },
  argTypes: { onNavigate: { table: { category: 'Events' }, description: 'Output (navigate). Logged in the Actions panel.' },
    items: { control: 'object', description: 'Trail items. The last one is the current page (no href).' },
    ...argTypesFor(m, 'hlm-breadcrumb-trail', ['maxVisible', 'moreLabel', 'ariaLabel']),
  },
  args: { onNavigate: fn(), items: ITEMS.slice(-3), maxVisible: 4, moreLabel: 'Show more pages', ariaLabel: 'Breadcrumb' },
  render: (args) => ({ props: args, template: `<hlm-breadcrumb-trail [items]="items" [maxVisible]="maxVisible" [moreLabel]="moreLabel" [ariaLabel]="ariaLabel" (navigate)="onNavigate($event.item)" />` }),
};
export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = {};
export const Default: Story = { args: { items: ITEMS.slice(-3) }, parameters: describe(m, 'variants', 'default') };
export const Collapsed: Story = { args: { items: ITEMS, maxVisible: 4 }, parameters: describe(m, 'states', 'collapsed') };

export const Composed = exampleStory(m, 'breadcrumb-basic', BreadcrumbBasicExample, 'breadcrumb-basic-example');
export const CollapsedExample = exampleStory(m, 'breadcrumb-collapsed', BreadcrumbCollapsedExample, 'breadcrumb-collapsed-example');

export const Hover: Story = { args: { items: ITEMS.slice(-3) }, parameters: forceState('hover', describe(m, 'states', 'hover')?.['docs']?.description?.story) };
export const FocusVisible: Story = { name: 'Focus-visible', args: { items: ITEMS.slice(-3) }, parameters: forceState('focus-visible', describe(m, 'states', 'focus-visible')?.['docs']?.description?.story) };
