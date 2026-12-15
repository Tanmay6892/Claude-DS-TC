import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { HlmFieldImports } from '@ds/helm/field';
import { HlmSwitchImports } from '@ds/helm/switch';
import { SwitchBasicExample } from '../../preview/examples/switch/basic';
import spec from '../../metadata/switch.json';
import { componentDocs, describe, exampleStory, type ComponentMeta } from '../_helpers';

const m = spec as ComponentMeta;
type Args = { label: string; hint: string; checked: boolean; disabled: boolean; invalid: boolean };

const meta: Meta<Args> = {
  title: 'Components/Forms/Switch',
  decorators: [moduleMetadata({ imports: [HlmFieldImports, HlmSwitchImports] })],
  parameters: { docs: { description: { component: componentDocs(m) } } },
  argTypes: {
    label: { control: 'text' }, hint: { control: 'text' },
    checked: { control: 'boolean', description: 'On or off (native checked).' },
    disabled: { control: 'boolean' },
    invalid: { control: 'boolean', description: 'Set on the parent hlm-field.' },
  },
  args: { label: 'Desktop notifications', hint: '', checked: false, disabled: false, invalid: false },
  render: (args) => ({
    props: args,
    template: `
      <hlm-field orientation="horizontal" [invalid]="invalid">
        <input type="checkbox" hlmSwitch [checked]="checked" [disabled]="disabled" />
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
