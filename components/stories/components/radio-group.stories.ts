import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { HlmFieldImports } from '@ds/helm/field';
import { HlmRadioGroupImports } from '@ds/helm/radio-group';
import { RadioGroupBasicExample } from '../../preview/examples/radio-group/basic';
import { RadioGroupHorizontalExample } from '../../preview/examples/radio-group/horizontal';
import spec from '../../metadata/radio-group.json';
import { argTypesFor, componentDocs, describe, exampleStory, type ComponentMeta } from '../_helpers';

const m = spec as ComponentMeta;
type Args = { label: string; orientation: string; disabled: boolean; disableLast: boolean; invalid: boolean; required: boolean };

const meta: Meta<Args> = {
  title: 'Components/Forms/Radio group',
  decorators: [moduleMetadata({ imports: [HlmFieldImports, HlmRadioGroupImports] })],
  parameters: { docs: { description: { component: componentDocs(m) } } },
  argTypes: {
    label: { control: 'text' },
    ...argTypesFor(m, 'hlm-radio-group', ['orientation', 'disabled']),
    disableLast: { control: 'boolean', description: 'Disables only the last option (hlm-radio disabled).' },
    invalid: { control: 'boolean', description: 'Set on the parent hlm-field.' }, required: { control: 'boolean', description: 'Set on the parent hlm-field.' },
  },
  args: { label: 'Priority', orientation: 'vertical', disabled: false, disableLast: false, invalid: false, required: false },
  render: (args) => ({
    props: args,
    template: `
      <hlm-field [invalid]="invalid" [required]="required">
        <label hlmLabel>{{ label }}</label>
        <hlm-radio-group [orientation]="orientation" [disabled]="disabled">
          <hlm-radio value="low">Low</hlm-radio>
          <hlm-radio value="normal">Normal</hlm-radio>
          <hlm-radio value="high">High</hlm-radio>
          <hlm-radio value="urgent" [disabled]="disableLast">Urgent</hlm-radio>
        </hlm-radio-group>
        @if (invalid) { <hlm-error>Choose a priority.</hlm-error> }
      </hlm-field>`,
  }),
};
export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = {};
export const Vertical: Story = { args: { orientation: 'vertical' }, parameters: describe(m, 'variants', 'vertical') };
export const Horizontal: Story = { args: { orientation: 'horizontal' }, parameters: describe(m, 'variants', 'horizontal') };
export const Disabled: Story = { args: { disabled: true }, parameters: describe(m, 'states', 'disabled') };
export const DisabledOption: Story = { args: { disableLast: true } };
export const Invalid: Story = { args: { invalid: true, required: true }, parameters: describe(m, 'states', 'invalid') };

export const WithReactiveForms = exampleStory(m, 'radio-group-basic', RadioGroupBasicExample, 'radio-group-basic-example');
export const HorizontalExample = exampleStory(m, 'radio-group-horizontal', RadioGroupHorizontalExample, 'radio-group-horizontal-example');
