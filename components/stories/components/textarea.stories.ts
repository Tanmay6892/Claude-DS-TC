import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { fn } from 'storybook/test';
import { HlmFieldImports } from '@ds/helm/field';
import { HlmTextareaImports } from '@ds/helm/textarea';
import { TextareaBasicExample } from '../../preview/examples/textarea/basic';
import { TextareaStatesExample } from '../../preview/examples/textarea/states';
import spec from '../../metadata/textarea.json';
import { type ComponentMeta, argTypesFor, componentDocs, describe, exampleStory, forceState, statesStory } from '../_helpers';

const m = spec as ComponentMeta;
type Args = {
  [action: `on${string}`]: (...a: any[]) => void;
  label: string; placeholder: string; rows: number; resizable: boolean; disabled: boolean; readonly: boolean; invalid: boolean; required: boolean };

const meta: Meta<Args> = {
  title: 'Components/Forms/Textarea',
  decorators: [moduleMetadata({ imports: [HlmFieldImports, HlmTextareaImports] })],
  parameters: { docs: { description: { component: componentDocs(m) } } },
  argTypes: { onInput: { table: { category: 'Events' }, description: 'Output (input). Logged in the Actions panel.' },
    label: { control: 'text' }, placeholder: { control: 'text' }, rows: { control: { type: 'number', min: 2, max: 12 } },
    ...argTypesFor(m, 'textarea[hlmTextarea]', ['resizable']),
    disabled: { control: 'boolean' }, readonly: { control: 'boolean' },
    invalid: { control: 'boolean', description: 'Set on the parent hlm-field.' }, required: { control: 'boolean', description: 'Set on the parent hlm-field.' },
  },
  args: { onInput: fn(), label: 'Internal note', placeholder: 'Only agents can see this', rows: 4, resizable: true, disabled: false, readonly: false, invalid: false, required: false },
  render: (args) => ({
    props: args,
    template: `
      <hlm-field [invalid]="invalid" [required]="required" style="width: 360px">
        <label hlmLabel>{{ label }}</label>
        <textarea hlmTextarea [rows]="rows" [resizable]="resizable" [placeholder]="placeholder" [disabled]="disabled" [readOnly]="readonly" (input)="onInput($any($event.target).value)"></textarea>
        @if (invalid) { <hlm-error>Add a note before you escalate.</hlm-error> }
      </hlm-field>`,
  }),
};
export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = {};
export const NotResizable: Story = { args: { resizable: false } };
export const Disabled: Story = { args: { disabled: true }, parameters: describe(m, 'states', 'disabled') };
export const ReadOnly: Story = { args: { readonly: true }, parameters: describe(m, 'states', 'readonly') };
export const Invalid: Story = { args: { invalid: true }, parameters: describe(m, 'states', 'invalid') };
export const Required: Story = { args: { required: true }, parameters: describe(m, 'states', 'required') };

export const Basic = exampleStory(m, 'textarea-basic', TextareaBasicExample, 'textarea-basic-example');
export const AllStates = exampleStory(m, 'textarea-states', TextareaStatesExample, 'textarea-states-example', { parameters: { layout: 'padded' } });

export const States = statesStory({
  states: ['rest', 'hover', 'focus-visible', 'disabled'],
  minColumn: '180px',
  rows: [
    { label: 'Default', cell: (s) => `<textarea hlmTextarea rows="2" aria-label="Note (${s})"${s === 'disabled' ? ' disabled' : ''}></textarea>` },
    { label: 'Invalid', cell: (s) => `<hlm-field invalid><textarea hlmTextarea rows="2" aria-label="Reason (${s})"${s === 'disabled' ? ' disabled' : ''}></textarea></hlm-field>` },
  ],
});
export const Hover: Story = { parameters: forceState('hover') };
export const FocusVisible: Story = { name: 'Focus-visible', parameters: forceState('focus-visible') };
