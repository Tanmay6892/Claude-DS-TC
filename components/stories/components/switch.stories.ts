import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { fn } from 'storybook/test';
import { HlmFieldImports } from '@ds/helm/field';
import { HlmSwitchImports } from '@ds/helm/switch';
import { SwitchBasicExample } from '../../preview/examples/switch/basic';
import spec from '../../metadata/switch.json';
import { type ComponentMeta, componentDocs, describe, exampleStory, forceState, statesStory } from '../_helpers';

const m = spec as ComponentMeta;
type Args = {
  [action: `on${string}`]: (...a: any[]) => void;
  label: string; hint: string; checked: boolean; disabled: boolean; invalid: boolean };

const meta: Meta<Args> = {
  title: 'Components/Forms/Switch',
  decorators: [moduleMetadata({ imports: [HlmFieldImports, HlmSwitchImports] })],
  parameters: { docs: { description: { component: componentDocs(m) } } },
  argTypes: { onChange: { table: { category: 'Events' }, description: 'Output (change). Logged in the Actions panel.' },
    label: { control: 'text' }, hint: { control: 'text' },
    checked: { control: 'boolean', description: 'On or off (native checked).' },
    disabled: { control: 'boolean' },
    invalid: { control: 'boolean', description: 'Set on the parent hlm-field.' },
  },
  args: { onChange: fn(), label: 'Desktop notifications', hint: '', checked: false, disabled: false, invalid: false },
  render: (args) => ({
    props: args,
    template: `
      <hlm-field orientation="horizontal" [invalid]="invalid">
        <input type="checkbox" hlmSwitch [checked]="checked" [disabled]="disabled" (change)="onChange($any($event.target).checked)" />
        <label hlmLabel>{{ label }}</label>
        @if (hint) { <hlm-hint>{{ hint }}</hlm-hint> }
        @if (invalid) { <hlm-error>Turn this on to receive escalations.</hlm-error> }
      </hlm-field>`,
  }),
};
export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = {};
export const Off: Story = { parameters: describe(m, 'states', 'off') };
export const On: Story = { args: { checked: true }, parameters: describe(m, 'states', 'on') };
export const Disabled: Story = { args: { disabled: true, label: 'Two-factor authentication (managed by your admin)' }, parameters: describe(m, 'states', 'disabled') };
export const DisabledOn: Story = { args: { disabled: true, checked: true, label: 'Audit log (always on)' } };
export const Invalid: Story = { args: { invalid: true }, parameters: describe(m, 'states', 'invalid') };

export const Basic = exampleStory(m, 'switch-basic', SwitchBasicExample, 'switch-basic-example');

export const States = statesStory({
  rows: [
    { label: 'Off', cell: (s) => `<input type="checkbox" hlmSwitch aria-label="Off (${s})"${s === 'disabled' ? ' disabled' : ''} />` },
    { label: 'On', cell: (s) => `<input type="checkbox" hlmSwitch checked aria-label="On (${s})"${s === 'disabled' ? ' disabled' : ''} />` },
  ],
});
export const Hover: Story = { parameters: forceState('hover', describe(m, 'states', 'hover')?.['docs']?.description?.story) };
export const FocusVisible: Story = { name: 'Focus-visible', parameters: forceState('focus-visible', describe(m, 'states', 'focus-visible')?.['docs']?.description?.story) };
