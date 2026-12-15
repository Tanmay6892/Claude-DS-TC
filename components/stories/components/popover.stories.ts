import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmFieldImports } from '@ds/helm/field';
import { HlmInputImports } from '@ds/helm/input';
import { HlmPopoverImports } from '@ds/helm/popover';
import { PopoverBasicExample } from '../../preview/examples/popover/basic';
import { PopoverFormExample } from '../../preview/examples/popover/form';
import { PopoverModalExample } from '../../preview/examples/popover/modal';
import spec from '../../metadata/popover.json';
import { argTypesFor, componentDocs, describe, exampleStory, type ComponentMeta } from '../_helpers';

const m = spec as ComponentMeta;
type Args = {
  [action: `on${string}`]: (...a: any[]) => void;
  title: string; side: string; align: string; modal: boolean; autoFocus: string; restoreFocus: boolean; closeOnOutsideClick: boolean; width: string; showClose: boolean };

const meta: Meta<Args> = {
  title: 'Components/Actions/Popover',
  decorators: [moduleMetadata({ imports: [HlmButtonImports, HlmFieldImports, HlmInputImports, HlmPopoverImports] })],
  parameters: { layout: 'centered', docs: { description: { component: componentDocs(m) } } },
  argTypes: {
    onOpened: { table: { category: 'Events' }, description: 'Output (opened). Logged in the Actions panel.' },
    onClosed: { table: { category: 'Events' }, description: 'Output (closed). Logged in the Actions panel.' },
    title: { control: 'text' },
    ...argTypesFor(m, 'hlm-popover', ['side', 'align', 'modal', 'restoreFocus', 'closeOnOutsideClick']),
    autoFocus: { control: 'select', options: ['first-tabbable', 'dialog'], description: 'Where focus goes on open.' },
    ...argTypesFor(m, 'hlm-popover-content', ['width', 'showClose']),
  },
  args: { onOpened: fn(), onClosed: fn(), title: 'Assign ticket', side: 'bottom', align: 'start', modal: false, autoFocus: 'first-tabbable', restoreFocus: true, closeOnOutsideClick: true, width: 'fixed', showClose: false },
  render: (args) => ({
    props: args,
    template: `
      <hlm-popover [side]="side" [align]="align" [modal]="modal" [autoFocus]="autoFocus" [restoreFocus]="restoreFocus" [closeOnOutsideClick]="closeOnOutsideClick" (opened)="onOpened()" (closed)="onClosed()">
        <button hlmBtn variant="secondary" brnPopoverTrigger>Assign</button>
        <hlm-popover-content *brnPopoverContent [width]="width" [showClose]="showClose">
          <hlm-popover-header>
            <h3 hlmPopoverTitle>{{ title }}</h3>
            <p hlmPopoverDescription>The assignee is notified by email.</p>
          </hlm-popover-header>
          <hlm-field><label hlmLabel>Agent</label><input hlmInput value="Ravi Menon" /></hlm-field>
          <hlm-popover-footer>
            <button hlmBtn variant="secondary" size="sm" brnPopoverClose>Cancel</button>
            <button hlmBtn size="sm" brnPopoverClose>Assign</button>
          </hlm-popover-footer>
        </hlm-popover-content>
      </hlm-popover>`,
  }),
};
export default meta;
type Story = StoryObj<Args>;

const openOnLoad: Story['play'] = async ({ canvasElement, args, step }) => {
  const trigger = within(canvasElement).getByRole('button', { name: /assign/i });
  await step('Open from the trigger', async () => {
    await userEvent.click(trigger);
  });
  await step('Panel is a dialog named by its title, and focus moved into it', async () => {
    const dialog = await within(document.body).findByRole('dialog');
    await expect(dialog).toHaveAccessibleName(args.title);
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await waitFor(() => expect(dialog.contains(document.activeElement)).toBe(true));
    await expect(args['onOpened']).toHaveBeenCalled();
  });
};

export const Playground: Story = {};
export const NonModal: Story = { parameters: describe(m, 'variants', 'non-modal') };
export const Modal: Story = { args: { modal: true }, parameters: describe(m, 'variants', 'modal') };
export const AutoWidth: Story = { args: { width: 'auto' } };
export const WithCloseButton: Story = { args: { showClose: true } };
export const OpenAbove: Story = { args: { side: 'top' } };

/** Opened on load. Left out of the Docs page so the overlay doesn't cover it. */
export const Open: Story = { tags: ['!autodocs'], parameters: { layout: 'padded', ...describe(m, 'states', 'open') }, play: openOnLoad };
/** Escape closes and returns focus to the trigger. */
export const EscapeCloses: Story = {
  tags: ['!autodocs'],
  play: async (ctx) => {
    await openOnLoad(ctx);
    await ctx.step('Escape closes it and focus returns to the trigger', async () => {
      await userEvent.keyboard('{Escape}');
      await waitFor(() => expect(within(document.body).queryByRole('dialog')).toBeNull());
      await expect(within(ctx.canvasElement).getByRole('button', { name: /assign/i })).toHaveFocus();
      await expect(ctx.args['onClosed']).toHaveBeenCalled();
    });
  },
};

export const Details = exampleStory(m, 'popover-basic', PopoverBasicExample, 'popover-basic-example');
export const QuickFilters = exampleStory(m, 'popover-form', PopoverFormExample, 'popover-form-example');
export const ModalExample = exampleStory(m, 'popover-modal', PopoverModalExample, 'popover-modal-example');
