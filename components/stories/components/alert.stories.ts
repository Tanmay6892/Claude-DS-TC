import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { fn } from 'storybook/test';
import { HlmAlertImports } from '@ds/helm/alert';
import { HlmButtonImports } from '@ds/helm/button';
import { AlertVariantsExample } from '../../preview/examples/alert/variants';
import { AlertActionsExample } from '../../preview/examples/alert/actions';
import { AlertLiveExample } from '../../preview/examples/alert/live';
import spec from '../../metadata/alert.json';
import { argTypesFor, componentDocs, describe, exampleStory, type ComponentMeta } from '../_helpers';

const m = spec as ComponentMeta;
type Args = {
  [action: `on${string}`]: (...a: any[]) => void;
  title: string; description: string; variant: string; role: string; showIcon: boolean; dismissible: boolean; dismissLabel: string; withActions: boolean };

const meta: Meta<Args> = {
  title: 'Components/Feedback/Alert',
  decorators: [moduleMetadata({ imports: [HlmAlertImports, HlmButtonImports] }), (story) => ({ ...story(), template: `<div style="width: min(640px, 90vw)">${story().template}</div>` })],
  parameters: { docs: { description: { component: componentDocs(m) } } },
  argTypes: { onDismissed: { table: { category: 'Events' }, description: 'Output (dismissed). Logged in the Actions panel.' },
    title: { control: 'text', description: 'Content of [hlmAlertTitle].' },
    description: { control: 'text', description: 'Content of [hlmAlertDescription].' },
    ...argTypesFor(m, 'hlm-alert', ['variant', 'role', 'dismissible', 'dismissLabel']),
    showIcon: { control: 'boolean', description: 'Off sets [icon]="false". On uses the variant icon.' },
    withActions: { control: 'boolean', description: 'Adds a [hlmAlertActions] row with two buttons.' },
  },
  args: { onDismissed: fn(), title: 'Your trial ends in 3 days', description: 'Add a payment method to keep your tickets, macros and settings.', variant: 'info', role: 'none', showIcon: true, dismissible: false, dismissLabel: 'Dismiss', withActions: false },
  render: (args) => ({
    props: args,
    template: `
      <hlm-alert [variant]="variant" [role]="role" [icon]="showIcon ? undefined : false" [dismissible]="dismissible" [dismissLabel]="dismissLabel" (dismissed)="onDismissed()">
        <h3 hlmAlertTitle>{{ title }}</h3>
        <p hlmAlertDescription>{{ description }}</p>
        @if (withActions) {
          <div hlmAlertActions><button hlmBtn size="sm" variant="secondary">Add payment method</button><button hlmBtn size="sm" variant="link">Compare plans</button></div>
        }
      </hlm-alert>`,
  }),
};
export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = {};
export const Info: Story = { args: { variant: 'info', title: 'Scheduled maintenance on Sunday', description: 'Reporting will be read-only from 02:00 to 03:00 IST. Tickets are not affected.' }, parameters: describe(m, 'variants', 'info') };
export const Success: Story = { args: { variant: 'success', title: 'Email channel connected', description: 'New emails to the support address now create tickets.' }, parameters: describe(m, 'variants', 'success') };
export const Warning: Story = { args: { variant: 'warning' }, parameters: describe(m, 'variants', 'warning') };
export const Danger: Story = { args: { variant: 'danger', title: 'Twitter channel disconnected', description: "We can't fetch new mentions. Reconnect the account to start again." }, parameters: describe(m, 'variants', 'danger') };
export const Neutral: Story = { args: { variant: 'neutral', title: "You're viewing an archived view", description: "Changes won't be saved. Duplicate it to make your own copy." }, parameters: describe(m, 'variants', 'neutral') };
export const WithActions: Story = { args: { variant: 'warning', withActions: true }, parameters: describe(m, 'states', 'with actions') };
export const Dismissible: Story = { args: { variant: 'warning', dismissible: true, dismissLabel: 'Dismiss trial reminder' }, parameters: describe(m, 'states', 'dismissible') };
export const WithoutIcon: Story = { args: { showIcon: false, title: 'Heads up', description: "Without an icon, keep the title or text explicit: color alone doesn't carry the meaning." } };

export const AllVariants = exampleStory(m, 'alert-variants', AlertVariantsExample, 'alert-variants-example');
export const ActionsAndDismiss = exampleStory(m, 'alert-actions', AlertActionsExample, 'alert-actions-example');
export const LiveRegion = exampleStory(m, 'alert-live', AlertLiveExample, 'alert-live-example');
