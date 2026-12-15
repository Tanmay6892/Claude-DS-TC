import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { expect, fn, userEvent, within } from 'storybook/test';
import { FormsModule } from '@angular/forms';
import { HlmFieldImports } from '@ds/helm/field';
import { HlmSelectImports } from '@ds/helm/select';
import { SelectBasicExample } from '../../preview/examples/select/basic';
import { SelectStatesExample } from '../../preview/examples/select/states';
import spec from '../../metadata/select.json';
import { type ComponentMeta, argTypesFor, componentDocs, describe, exampleStory, forceState, statesStory } from '../_helpers';

const m = spec as ComponentMeta;
type Args = {
  [action: `on${string}`]: (...a: any[]) => void;
  label: string; placeholder: string; size: string; disabled: boolean; invalid: boolean; required: boolean };

const meta: Meta<Args> = {
  title: 'Components/Forms/Select',
  decorators: [moduleMetadata({ imports: [FormsModule, HlmFieldImports, HlmSelectImports] })],
  parameters: { docs: { description: { component: componentDocs(m) } } },
  argTypes: { onChange: { table: { category: 'Events' }, description: 'Output (ngModelChange). Logged in the Actions panel.' },
    label: { control: 'text' },
    ...argTypesFor(m, 'hlm-select', ['placeholder', 'size', 'disabled']),
    invalid: { control: 'boolean', description: 'Set on the parent hlm-field.' }, required: { control: 'boolean', description: 'Set on the parent hlm-field.' },
  },
  args: { onChange: fn(), label: 'Group', placeholder: 'Choose a group', size: 'md', disabled: false, invalid: false, required: false },
  render: (args) => ({
    props: args,
    template: `
      <hlm-field [invalid]="invalid" [required]="required" style="width: 300px">
        <label hlmLabel>{{ label }}</label>
        <hlm-select [placeholder]="placeholder" [size]="size" [disabled]="disabled" ngModel (ngModelChange)="onChange($event)">
          <hlm-option value="billing">Billing</hlm-option>
          <hlm-option value="support">Support</hlm-option>
          <hlm-option value="sales">Sales</hlm-option>
          <hlm-option value="legacy" disabled>Legacy (archived)</hlm-option>
        </hlm-select>
        @if (invalid) { <hlm-error>Choose a group to route the ticket.</hlm-error> }
      </hlm-field>`,
  }),
};
export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = {};
export const Small: Story = { args: { size: 'sm' } };
export const Large: Story = { args: { size: 'lg' } };
export const Disabled: Story = { args: { disabled: true }, parameters: describe(m, 'states', 'disabled') };
export const Invalid: Story = { args: { invalid: true, required: true }, parameters: describe(m, 'states', 'invalid') };
/** Opens the list with a click. Left out of the Docs page so the overlay doesn't cover it. */
export const Open: Story = {
  tags: ['!autodocs'],
  parameters: { ...describe(m, 'states', 'open'), layout: 'padded' },
  play: async ({ canvasElement, step }) => {
    const combobox = within(canvasElement).getByRole('combobox');
    await step('Open the list with a click', async () => { await userEvent.click(combobox); });
    await step('Listbox is shown and the trigger says it is expanded', async () => {
      await expect(await within(document.body).findByRole('listbox')).toBeVisible();
      await expect(combobox).toHaveAttribute('aria-expanded', 'true');
    });
  },
};

export const WithNgModel = exampleStory(m, 'select-basic', SelectBasicExample, 'select-basic-example');
export const AllStates = exampleStory(m, 'select-states', SelectStatesExample, 'select-states-example', { parameters: { layout: 'padded' } });

export const States = statesStory({
  states: ['rest', 'hover', 'focus-visible', 'disabled'],
  minColumn: '200px',
  rows: [{ label: '', cell: (s) => `<hlm-select aria-label="Group (${s})" placeholder="Choose a group"${s === 'disabled' ? ' disabled' : ''}><hlm-option value="billing">Billing</hlm-option></hlm-select>` }],
});
export const Hover: Story = { parameters: forceState('hover', describe(m, 'states', 'hover')?.['docs']?.description?.story) };
export const FocusVisible: Story = { name: 'Focus-visible', parameters: forceState('focus-visible', describe(m, 'states', 'focus-visible')?.['docs']?.description?.story) };
