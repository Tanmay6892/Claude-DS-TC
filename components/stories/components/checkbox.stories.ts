import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { HlmFieldImports } from '@ds/helm/field';
import { HlmCheckboxImports } from '@ds/helm/checkbox';
import { CheckboxBasicExample } from '../../preview/examples/checkbox/basic';
import { CheckboxSelectAllExample } from '../../preview/examples/checkbox/select-all';
import spec from '../../metadata/checkbox.json';
import { argTypesFor, componentDocs, describe, exampleStory, type ComponentMeta } from '../_helpers';

const m = spec as ComponentMeta;
type Args = { label: string; hint: string; checked: boolean; indeterminate: boolean; disabled: boolean; invalid: boolean; required: boolean };

const meta: Meta<Args> = {
  title: 'Components/Forms/Checkbox',
  decorators: [moduleMetadata({ imports: [HlmFieldImports, HlmCheckboxImports] })],
  parameters: { docs: { description: { component: componentDocs(m) } } },
  argTypes: {
    label: { control: 'text' }, hint: { control: 'text' },
    checked: { control: 'boolean', description: 'Native checked state.' },
    ...argTypesFor(m, 'input[type=checkbox][hlmCheckbox]', ['indeterminate']),
    disabled: { control: 'boolean' },
    invalid: { control: 'boolean', description: 'Set on the parent hlm-field.' }, required: { control: 'boolean', description: 'Set on the parent hlm-field.' },
  },
  args: { label: 'Notify requester when the ticket is solved', hint: '', checked: false, indeterminate: false, disabled: false, invalid: false, required: false },
  render: (args) => ({
    props: args,
    template: `
      <hlm-field orientation="horizontal" [invalid]="invalid" [required]="required">
        <input type="checkbox" hlmCheckbox [checked]="checked" [indeterminate]="indeterminate" [disabled]="disabled" />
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
