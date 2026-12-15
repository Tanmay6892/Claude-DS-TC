import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { fn } from 'storybook/test';
import { HlmTabsImports } from '@ds/helm/tabs';
import { TabsBasicExample } from '../../preview/examples/tabs/basic';
import { TabsContainedExample } from '../../preview/examples/tabs/contained';
import { TabsVerticalExample } from '../../preview/examples/tabs/vertical';
import spec from '../../metadata/tabs.json';
import { type ComponentMeta, argTypesFor, componentDocs, describe, exampleStory, forceState, statesStory } from '../_helpers';

const m = spec as ComponentMeta;
type Args = {
  [action: `on${string}`]: (...a: any[]) => void;
  variant: string; orientation: string; activation: string; disableLast: boolean };

const meta: Meta<Args> = {
  title: 'Components/Navigation/Tabs',
  decorators: [moduleMetadata({ imports: [HlmTabsImports] })],
  parameters: { layout: 'padded', docs: { description: { component: componentDocs(m) } } },
  argTypes: { onValueChange: { table: { category: 'Events' }, description: 'Output (valueChange). Logged in the Actions panel.' },
    ...argTypesFor(m, 'hlm-tabs', ['variant', 'orientation', 'activation']),
    disableLast: { control: 'boolean', description: 'Disables the last trigger (button[hlmTabsTrigger] disabled).' },
  },
  args: { onValueChange: fn(), variant: 'line', orientation: 'horizontal', activation: 'automatic', disableLast: false },
  render: (args) => ({
    props: args,
    template: `
      <hlm-tabs [variant]="variant" [orientation]="orientation" [activation]="activation" (valueChange)="onValueChange($event)" style="max-width: 640px">
        <hlm-tabs-list aria-label="Ticket #4521">
          <button hlmTabsTrigger="conversation">Conversation</button>
          <button hlmTabsTrigger="details">Details</button>
          <button hlmTabsTrigger="activity">Activity</button>
          <button hlmTabsTrigger="related" [disabled]="disableLast">Related tickets</button>
        </hlm-tabs-list>
        <div hlmTabsContent="conversation"><p style="margin: 0">Asha: The export button does nothing on Safari 18. Chrome works.</p></div>
        <div hlmTabsContent="details"><p style="margin: 0">Priority High · Group Billing · Created 14 Dec, 10:42</p></div>
        <div hlmTabsContent="activity"><p style="margin: 0">12 events, newest first.</p></div>
        <div hlmTabsContent="related"><p style="margin: 0">2 tickets mention Safari export.</p></div>
      </hlm-tabs>`,
  }),
};
export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = {};
export const Line: Story = { args: { variant: 'line' }, parameters: describe(m, 'variants', 'line') };
export const Contained: Story = { args: { variant: 'contained' }, parameters: describe(m, 'variants', 'contained') };
export const Vertical: Story = { args: { orientation: 'vertical' } };
export const ManualActivation: Story = { args: { activation: 'manual' }, parameters: { docs: { description: { story: 'Arrow keys move focus; Enter or Space selects. Use when showing a panel is slow.' } } } };
export const DisabledTab: Story = { args: { disableLast: true }, parameters: describe(m, 'states', 'disabled') };

export const Basic = exampleStory(m, 'tabs-basic', TabsBasicExample, 'tabs-basic-example', { parameters: { layout: 'padded' } });
export const ContainedExample = exampleStory(m, 'tabs-contained', TabsContainedExample, 'tabs-contained-example', { parameters: { layout: 'padded' } });
export const VerticalExample = exampleStory(m, 'tabs-vertical', TabsVerticalExample, 'tabs-vertical-example', { parameters: { layout: 'padded' } });

export const States = statesStory({
  states: ['rest', 'hover', 'focus-visible', 'disabled'],
  rows: ['line', 'contained'].map((v) => ({
    label: v,
    cell: (s) => `<hlm-tabs variant="${v}" value="a"><hlm-tabs-list aria-label="${v} ${s}"><button hlmTabsTrigger="a">Selected</button><button hlmTabsTrigger="b"${s === 'disabled' ? ' disabled' : ''}>Other</button></hlm-tabs-list><div hlmTabsContent="a" style="display: none"></div><div hlmTabsContent="b" style="display: none"></div></hlm-tabs>`,
  })),
  description: 'Hover, focus-visible and disabled are applied to both triggers in each cell; the first is the selected tab.',
});
export const Hover: Story = { parameters: forceState('hover', describe(m, 'states', 'hover')?.['docs']?.description?.story) };
export const FocusVisible: Story = { name: 'Focus-visible', parameters: forceState('focus-visible', describe(m, 'states', 'focus-visible')?.['docs']?.description?.story) };
