import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { fn } from 'storybook/test';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmIcon } from '@ds/helm/icon';
import { ButtonHierarchyExample } from '../../preview/examples/button/hierarchy';
import { ButtonAsLinkExample } from '../../preview/examples/button/as-link';
import spec from '../../metadata/button.json';
import { type ComponentMeta, argTypesFor, componentDocs, describe, exampleStory, forceState, statesStory } from '../_helpers';

const m = spec as ComponentMeta;

type Args = {
  [action: `on${string}`]: (...a: any[]) => void;
  label: string; variant: string; size: string; iconOnly: boolean; loading: boolean; loadingLabel: string; disabled: boolean; fullWidth: boolean; type: string };

const meta: Meta<Args> = {
  title: 'Components/Actions/Button',
  decorators: [moduleMetadata({ imports: [HlmButtonImports, HlmIcon] })],
  parameters: { docs: { description: { component: componentDocs(m) } } },
  argTypes: { onClick: { table: { category: 'Events' }, description: 'Output (click). Logged in the Actions panel.' }, label: { control: 'text', description: 'Button text (projected content).' }, ...argTypesFor(m, 'hlmBtn', ['variant', 'size', 'loading', 'loadingLabel', 'disabled', 'fullWidth', 'type']) },
  args: { onClick: fn(), label: 'Save changes', variant: 'primary', size: 'md', loading: false, loadingLabel: 'Loading', disabled: false, fullWidth: false, type: 'button' },
  render: (args) => ({
    props: args,
    template: `<button hlmBtn [variant]="variant" [size]="size" [loading]="loading" [loadingLabel]="loadingLabel" [disabled]="disabled" [fullWidth]="fullWidth" [type]="type" (click)="onClick($event)">{{ label }}</button>`,
  }),
};
export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = {};

export const Primary: Story = { args: { variant: 'primary', label: 'Save changes' }, parameters: describe(m, 'variants', 'primary') };
export const Secondary: Story = { args: { variant: 'secondary', label: 'Cancel' }, parameters: describe(m, 'variants', 'secondary') };
export const Outline: Story = { args: { variant: 'outline', label: 'Add filter' }, parameters: describe(m, 'variants', 'outline') };
export const Ghost: Story = { args: { variant: 'ghost', label: 'Skip' }, parameters: describe(m, 'variants', 'ghost') };
export const Danger: Story = { args: { variant: 'danger', label: 'Delete project' }, parameters: describe(m, 'variants', 'danger') };
export const Link: Story = { args: { variant: 'link', label: 'Learn more' }, parameters: describe(m, 'variants', 'link') };

export const Small: Story = { args: { size: 'sm' } };
export const Large: Story = { args: { size: 'lg' } };

export const WithIcon: Story = {
  args: { variant: 'secondary', label: 'Export' },
  render: (args) => ({ props: args, template: `<button hlmBtn [variant]="variant" [size]="size" [disabled]="disabled"><hlm-icon name="download-simple" />{{ label }}</button>` }),
};

export const IconOnly: Story = {
  args: { variant: 'ghost', label: 'Settings' },
  parameters: { docs: { description: { story: 'Square button with only an icon. It must have an aria-label, which the label control sets here.' } } },
  render: (args) => ({ props: args, template: `<button hlmBtn iconOnly [variant]="variant" [size]="size" [disabled]="disabled" [attr.aria-label]="label"><hlm-icon name="gear" /></button>` }),
};

export const Loading: Story = { args: { loading: true, label: 'Saving' }, parameters: describe(m, 'states', 'loading') };
export const Disabled: Story = { args: { disabled: true }, parameters: describe(m, 'states', 'disabled') };
export const FullWidth: Story = {
  args: { fullWidth: true },
  decorators: [(story) => ({ ...story(), template: `<div style="width: 320px">${story().template}</div>` })],
};

export const Hierarchy = exampleStory(m, 'button-hierarchy', ButtonHierarchyExample, 'button-hierarchy-example');
export const AsLink = exampleStory(m, 'button-as-link', ButtonAsLinkExample, 'button-as-link-example');

const VARIANTS = ['primary', 'secondary', 'outline', 'ghost', 'danger', 'link'];
export const States = statesStory({
  rows: VARIANTS.map((v) => ({ label: v, cell: (s) => `<button hlmBtn variant="${v}"${s === 'disabled' ? ' disabled' : ''}>Save</button>` })),
});
export const Hover: Story = { parameters: forceState('hover', describe(m, 'states', 'hover')?.['docs']?.description?.story) };
export const FocusVisible: Story = { name: 'Focus-visible', parameters: forceState('focus-visible', describe(m, 'states', 'focus-visible')?.['docs']?.description?.story) };
export const Active: Story = { parameters: forceState('active', describe(m, 'states', 'active')?.['docs']?.description?.story) };
