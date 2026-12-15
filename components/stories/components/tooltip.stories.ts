import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmIcon } from '@ds/helm/icon';
import { HlmTooltipImports } from '@ds/helm/tooltip';
import { TooltipBasicExample } from '../../preview/examples/tooltip/basic';
import { TooltipPlacementExample } from '../../preview/examples/tooltip/placement';
import { TooltipDescriptionExample } from '../../preview/examples/tooltip/description';
import spec from '../../metadata/tooltip.json';
import { argTypesFor, componentDocs, describe, exampleStory, type ComponentMeta } from '../_helpers';

const m = spec as ComponentMeta;
type Args = {
  [action: `on${string}`]: (...a: any[]) => void;
  content: string; tooltipSide: string; tooltipAlign: string; showDelay: number; hideDelay: number; tooltipDisabled: boolean };

const meta: Meta<Args> = {
  title: 'Components/Data display/Tooltip',
  decorators: [moduleMetadata({ imports: [HlmButtonImports, HlmIcon, HlmTooltipImports] })],
  parameters: { layout: 'centered', docs: { description: { component: componentDocs(m) } } },
  argTypes: {
    onTooltipOpenChange: { table: { category: 'Events' }, description: 'Output (tooltipOpenChange). Logged in the Actions panel.' },
    content: { control: 'text', description: 'The tooltip text ([hlmTooltipTrigger]).' },
    ...argTypesFor(m, '[hlmTooltipTrigger]', ['tooltipSide', 'tooltipAlign', 'showDelay', 'hideDelay', 'tooltipDisabled']),
  },
  args: { onTooltipOpenChange: fn(), content: 'Copy ticket link', tooltipSide: 'top', tooltipAlign: 'center', showDelay: 500, hideDelay: 100, tooltipDisabled: false },
  render: (args) => ({
    props: args,
    template: `<button hlmBtn variant="secondary" iconOnly aria-label="Copy ticket link" [hlmTooltipTrigger]="content" [tooltipSide]="tooltipSide" [tooltipAlign]="tooltipAlign" [showDelay]="showDelay" [hideDelay]="hideDelay" [tooltipDisabled]="tooltipDisabled" (tooltipOpenChange)="onTooltipOpenChange($event)"><hlm-icon name="copy" /></button>`,
  }),
};
export default meta;
type Story = StoryObj<Args>;

/** Focuses the trigger with the keyboard, so the tooltip shows at once. */
const showOnFocus: Story['play'] = async ({ canvasElement, args, step }) => {
  const trigger = within(canvasElement).getByRole('button');
  await step('Tab to the trigger: the tooltip shows at once', async () => {
    await userEvent.tab();
    await expect(trigger).toHaveFocus();
    const tip = await within(document.body).findByText(args.content, { selector: '.ds-tooltip' });
    await expect(tip).toBeVisible();
    await expect(args['onTooltipOpenChange']).toHaveBeenCalledWith(true);
  });
  await step('The trigger is described by the tooltip text', async () => {
    await expect(trigger).toHaveAccessibleDescription(args.content === 'Copy ticket link' ? '' : args.content);
  });
};

export const Playground: Story = {};
export const Top: Story = { args: { tooltipSide: 'top' } };
export const Right: Story = { args: { tooltipSide: 'right' } };
export const Bottom: Story = { args: { tooltipSide: 'bottom' } };
export const Left: Story = { args: { tooltipSide: 'left' } };
export const Disabled: Story = { args: { tooltipDisabled: true }, parameters: { docs: { description: { story: 'tooltipDisabled turns the tooltip and its description off. Hover and focus do nothing.' } } } };

/** Shown on load (keyboard focus). Left out of the Docs page so the overlay doesn't cover it. */
export const Visible: Story = {
  tags: ['!autodocs'],
  args: { content: 'Copies a link you can paste in chat' },
  parameters: describe(m, 'states', 'visible'),
  play: showOnFocus,
};
/** Escape hides the tooltip and keeps focus on the trigger. */
export const EscapeHides: Story = {
  tags: ['!autodocs'],
  args: { content: 'Copies a link you can paste in chat' },
  play: async (ctx) => {
    await showOnFocus(ctx);
    await ctx.step('Escape hides it; focus stays', async () => {
      await userEvent.keyboard('{Escape}');
      await waitFor(() => expect(document.querySelector('.ds-tooltip')).toBeNull());
      await expect(within(ctx.canvasElement).getByRole('button')).toHaveFocus();
    });
  },
};

export const IconButtons = exampleStory(m, 'tooltip-basic', TooltipBasicExample, 'tooltip-basic-example');
export const Placement = exampleStory(m, 'tooltip-placement', TooltipPlacementExample, 'tooltip-placement-example', { parameters: { layout: 'padded' } });
export const Descriptions = exampleStory(m, 'tooltip-description', TooltipDescriptionExample, 'tooltip-description-example');
