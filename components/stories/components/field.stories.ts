import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { HlmFieldImports } from '@ds/helm/field';
import { HlmInputImports } from '@ds/helm/input';
import { HlmCheckboxImports } from '@ds/helm/checkbox';
import { FieldBasicExample } from '../../preview/examples/field/basic';
import { FieldValidationExample } from '../../preview/examples/field/validation';
import spec from '../../metadata/field.json';
import { argTypesFor, componentDocs, describe, exampleStory, type ComponentMeta } from '../_helpers';

const m = spec as ComponentMeta;
type Args = { label: string; hint: string; error: string; orientation: string; invalid: boolean; required: boolean; disabled: boolean };

const meta: Meta<Args> = {
  title: 'Components/Forms/Field',
  decorators: [moduleMetadata({ imports: [HlmFieldImports, HlmInputImports, HlmCheckboxImports] })],
  parameters: { docs: { description: { component: componentDocs(m) } } },
  argTypes: {
    label: { control: 'text', description: 'label[hlmLabel] text.' },
    hint: { control: 'text', description: 'hlm-hint text. Empty hides it.' },
    error: { control: 'text', description: 'hlm-error text, shown when invalid.' },
    ...argTypesFor(m, 'hlm-field'),
    disabled: { control: 'boolean', description: 'Disables the control inside the field.' },
  },
  args: { label: 'Work email', hint: "We'll send the invite here.", error: 'Enter an email address in the format name@company.com.', orientation: 'vertical', invalid: false, required: false, disabled: false },
  render: (args) => ({
    props: args,
    template: `
      <hlm-field [orientation]="orientation" [invalid]="invalid" [required]="required" style="width: 360px">
        <label hlmLabel>{{ label }}</label>
        <input hlmInput type="email" placeholder="name@company.com" [disabled]="disabled" />
        @if (hint) { <hlm-hint>{{ hint }}</hlm-hint> }
        <hlm-error>{{ error }}</hlm-error>
      </hlm-field>`,
  }),
};
export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = {};
export const Vertical: Story = { args: { orientation: 'vertical' }, parameters: describe(m, 'variants', 'vertical') };
export const Horizontal: Story = {
  args: { orientation: 'horizontal', label: 'Email me a copy of my replies', hint: 'Sent to your work email.' },
  parameters: describe(m, 'variants', 'horizontal'),
  render: (args) => ({
    props: args,
    template: `
      <hlm-field orientation="horizontal" [invalid]="invalid" [required]="required">
        <input type="checkbox" hlmCheckbox [disabled]="disabled" />
        <label hlmLabel>{{ label }}</label>
        @if (hint) { <hlm-hint>{{ hint }}</hlm-hint> }
        <hlm-error>{{ error }}</hlm-error>
      </hlm-field>`,
  }),
};
export const Required: Story = { args: { required: true }, parameters: describe(m, 'states', 'required') };
export const Invalid: Story = { args: { invalid: true }, parameters: describe(m, 'states', 'invalid') };
export const Disabled: Story = { args: { disabled: true }, parameters: describe(m, 'states', 'disabled') };

export const Basic = exampleStory(m, 'field-basic', FieldBasicExample, 'field-basic-example');
export const Validation = exampleStory(m, 'field-validation', FieldValidationExample, 'field-validation-example');
