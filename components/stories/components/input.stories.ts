import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { fn } from 'storybook/test';
import { HlmFieldImports } from '@ds/helm/field';
import { HlmInputImports } from '@ds/helm/input';
import { InputTypesExample } from '../../preview/examples/input/types';
import { InputSizesExample } from '../../preview/examples/input/sizes';
import { InputStatesExample } from '../../preview/examples/input/states';
import { InputNgModelExample } from '../../preview/examples/input/ngmodel';
import spec from '../../metadata/input.json';
import { type ComponentMeta, argTypesFor, componentDocs, describe, exampleStory, forceState, statesStory } from '../_helpers';

const m = spec as ComponentMeta;
type Args = {
  [action: `on${string}`]: (...a: any[]) => void;
  label: string; placeholder: string; value: string; type: string; size: string; disabled: boolean; readonly: boolean; invalid: boolean; required: boolean };

const meta: Meta<Args> = {
  title: 'Components/Forms/Input',
  decorators: [moduleMetadata({ imports: [HlmFieldImports, HlmInputImports] })],
  parameters: { docs: { description: { component: componentDocs(m) } } },
  argTypes: { onInput: { table: { category: 'Events' }, description: 'Output (input). Logged in the Actions panel.' },
    label: { control: 'text' }, placeholder: { control: 'text' }, value: { control: 'text' },
    type: { control: 'select', options: ['text', 'email', 'password', 'search', 'tel', 'url', 'number'], description: 'Native input type.' },
    ...argTypesFor(m, 'input[hlmInput]', ['size']),
    disabled: { control: 'boolean' }, readonly: { control: 'boolean' },
    invalid: { control: 'boolean', description: 'Set on the parent hlm-field.' }, required: { control: 'boolean', description: 'Set on the parent hlm-field.' },
  },
  args: { onInput: fn(), label: 'Subject', placeholder: 'Short summary of the issue', value: '', type: 'text', size: 'md', disabled: false, readonly: false, invalid: false, required: false },
  render: (args) => ({
    props: args,
    template: `
      <hlm-field [invalid]="invalid" [required]="required" style="width: 320px">
        <label hlmLabel>{{ label }}</label>
        <input hlmInput [type]="type" [size]="size" [placeholder]="placeholder" [value]="value" [disabled]="disabled" [readOnly]="readonly" (input)="onInput($any($event.target).value)" />
        @if (invalid) { <hlm-error>Enter a subject so agents can triage the ticket.</hlm-error> }
      </hlm-field>`,
  }),
};
export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = {};
export const Small: Story = { args: { size: 'sm' } };
export const Large: Story = { args: { size: 'lg' } };
export const Disabled: Story = { args: { disabled: true, value: 'Managed by your admin' }, parameters: describe(m, 'states', 'disabled') };
export const ReadOnly: Story = { args: { readonly: true, value: 'ACC-20931' }, parameters: describe(m, 'states', 'readonly') };
export const Invalid: Story = { args: { invalid: true }, parameters: describe(m, 'states', 'invalid') };
export const Required: Story = { args: { required: true }, parameters: describe(m, 'states', 'required') };

export const Types = exampleStory(m, 'input-types', InputTypesExample, 'input-types-example');
export const Sizes = exampleStory(m, 'input-sizes', InputSizesExample, 'input-sizes-example');
export const AllStates = exampleStory(m, 'input-states', InputStatesExample, 'input-states-example', { parameters: { layout: 'padded' } });
export const WithNgModel = exampleStory(m, 'input-ngmodel', InputNgModelExample, 'input-ngmodel-example');

export const States = statesStory({
  states: ['rest', 'hover', 'focus-visible', 'disabled'],
  minColumn: '180px',
  rows: [
    { label: 'Default', cell: (s) => `<input hlmInput aria-label="Subject (${s})" placeholder="Placeholder"${s === 'disabled' ? ' disabled' : ''} />` },
    { label: 'Invalid', cell: (s) => `<hlm-field invalid><input hlmInput aria-label="Email (${s})" value="asha@"${s === 'disabled' ? ' disabled' : ''} /></hlm-field>` },
  ],
});
export const Hover: Story = { parameters: forceState('hover') };
export const FocusVisible: Story = { name: 'Focus-visible', parameters: forceState('focus-visible') };
