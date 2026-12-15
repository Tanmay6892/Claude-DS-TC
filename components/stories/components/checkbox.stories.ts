import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { fn } from 'storybook/test';
import { HlmFieldImports } from '@ds/helm/field';
import { HlmCheckboxImports } from '@ds/helm/checkbox';
import { CheckboxBasicExample } from '../../preview/examples/checkbox/basic';
import { CheckboxSelectAllExample } from '../../preview/examples/checkbox/select-all';
import spec from '../../metadata/checkbox.json';
import { type ComponentMeta, argTypesFor, componentDocs, describe, exampleStory, forceState, statesStory } from '../_helpers';

const m = spec as ComponentMeta;
type Args = {
  [action: `on${string}`]: (...a: any[]) => void;
  label: string; hint: string; checked: boolean; indeterminate: boolean; disabled: boolean; invalid: boolean; required: boolean };

const meta: Meta<Args> = {
  title: 'Components/Forms/Checkbox',
  decorators: [moduleMetadata({ imports: [HlmFieldImports, HlmCheckboxImports] })],
  parameters: { docs: { description: { component: componentDocs(m) } } },
  argTypes: { onChange: { table: { category: 'Events' }, description: 'Output (change). Logged in the Actions panel.' },
    label: { control: 'text' }, hint: { control: 'text' },
    checked: { control: 'boolean', description: 'Native checked state.' },
    ...argTypesFor(m, 'input[type=checkbox][hlmCheckbox]', ['indeterminate']),
    disabled: { control: 'boolean' },
    invalid: { control: 'boolean', description: 'Set on the parent hlm-field.' }, required: { control: 'boolean', description: 'Set on the parent hlm-field.' },
  },
  args: { onChange: fn(), label: 'Notify requester when the ticket is solved', hint: '', checked: false, indeterminate: false, disabled: false, invalid: false, required: false },
  render: (args) => ({
    props: args,
    template: `
      <hlm-field orientation="horizontal" [invalid]="invalid" [required]="required">
        <input type="checkbox" hlmCheckbox [checked]="checked" [indeterminate]="indeterminate" [disabled]="disabled" (change)="onChange($any($event.target).checked)" />
        <label hlmLabel>{{ label }}</label>
        @if (hint) { <hlm-hint>{{ hint }}</hlm-hint> }
        @if (invalid) { <hlm-error>Accept the terms to continue.</hlm-error> }
      </hlm-field>`,
  }),
};
export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = {};
export const Unchecked: Story = { parameters: describe(m, 'states', 'unchecked') };
export const Checked: Story = { args: { checked: true }, parameters: describe(m, 'states', 'checked') };
export const Indeterminate: Story = { args: { indeterminate: true, label: 'Select all tickets' }, parameters: describe(m, 'states', 'indeterminate') };
export const Disabled: Story = { args: { disabled: true, label: 'Sync to CRM (not connected)' }, parameters: describe(m, 'states', 'disabled') };
export const DisabledChecked: Story = { args: { disabled: true, checked: true, label: 'Keep a copy (required by your plan)' } };
export const Invalid: Story = { args: { invalid: true, required: true, label: 'I agree to the data processing terms' }, parameters: describe(m, 'states', 'invalid') };
export const WithHint: Story = { args: { label: 'Add to knowledge base', hint: 'Publishes a draft article from this ticket.' } };

export const Basic = exampleStory(m, 'checkbox-basic', CheckboxBasicExample, 'checkbox-basic-example');
export const SelectAll = exampleStory(m, 'checkbox-select-all', CheckboxSelectAllExample, 'checkbox-select-all-example');

export const States = statesStory({
  rows: [
    { label: 'Unchecked', cell: (s) => `<input type="checkbox" hlmCheckbox aria-label="Unchecked (${s})"${s === 'disabled' ? ' disabled' : ''} />` },
    { label: 'Checked', cell: (s) => `<input type="checkbox" hlmCheckbox checked aria-label="Checked (${s})"${s === 'disabled' ? ' disabled' : ''} />` },
    { label: 'Indeterminate', cell: (s) => `<input type="checkbox" hlmCheckbox indeterminate aria-label="Indeterminate (${s})"${s === 'disabled' ? ' disabled' : ''} />` },
    { label: 'Invalid', cell: (s) => `<hlm-field invalid><input type="checkbox" hlmCheckbox aria-label="Invalid (${s})"${s === 'disabled' ? ' disabled' : ''} /></hlm-field>` },
  ],
});
export const Hover: Story = { parameters: forceState('hover', describe(m, 'states', 'hover')?.['docs']?.description?.story) };
export const FocusVisible: Story = { name: 'Focus-visible', parameters: forceState('focus-visible', describe(m, 'states', 'focus-visible')?.['docs']?.description?.story) };
