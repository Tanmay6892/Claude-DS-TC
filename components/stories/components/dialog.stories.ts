import type { Meta, StoryObj } from '@storybook/angular';
import { componentWrapperDecorator, moduleMetadata } from '@storybook/angular';
import { expect, fn, userEvent, within } from 'storybook/test';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmDialogImports } from '@ds/helm/dialog';
import { HlmFieldImports } from '@ds/helm/field';
import { HlmInputImports } from '@ds/helm/input';
import { HlmToastImports } from '@ds/helm/toast';
import { DialogFormExample } from '../../preview/examples/dialog/form';
import { DialogAlertExample } from '../../preview/examples/dialog/alert-dialog';
import { DialogSizesExample } from '../../preview/examples/dialog/sizes';
import { DialogScrollingExample } from '../../preview/examples/dialog/scrolling';
import { DialogNestedExample } from '../../preview/examples/dialog/nested';
import { DialogServiceExample } from '../../preview/examples/dialog/service';
import spec from '../../metadata/dialog.json';
import { argTypesFor, componentDocs, describe, exampleStory, type ComponentMeta } from '../_helpers';

const m = spec as ComponentMeta;
type Args = {
  [action: `on${string}`]: (...a: any[]) => void;
  title: string; description: string; role: string; size: string; showClose: boolean; closeOnBackdrop: boolean; closeOnEscape: boolean; autoFocus: string; restoreFocus: boolean };

const meta: Meta<Args> = {
  title: 'Components/Feedback/Dialog',
  decorators: [
    moduleMetadata({ imports: [HlmButtonImports, HlmDialogImports, HlmFieldImports, HlmInputImports, HlmToastImports] }),
    componentWrapperDecorator((story) => `${story}<hlm-toaster />`),
  ],
  parameters: { docs: { description: { component: componentDocs(m) } } },
  argTypes: { onOpened: { table: { category: 'Events' }, description: 'Output (opened). Logged in the Actions panel.' }, onClosed: { table: { category: 'Events' }, description: 'Output (closed). Logged in the Actions panel.' },
    title: { control: 'text' }, description: { control: 'text' },
    ...argTypesFor(m, 'hlm-dialog', ['role', 'closeOnBackdrop', 'closeOnEscape', 'restoreFocus']),
    autoFocus: { control: 'select', options: ['first-tabbable', 'dialog', 'first-heading'], description: 'Where focus goes on open.' },
    ...argTypesFor(m, 'hlm-dialog-content', ['size', 'showClose']),
  },
  args: { onOpened: fn(), onClosed: fn(), title: 'Edit profile', description: 'Changes are visible to your team right away.', role: 'dialog', size: 'md', showClose: true, closeOnBackdrop: true, closeOnEscape: true, autoFocus: 'first-tabbable', restoreFocus: true },
  render: (args) => ({
    props: args,
    template: `
      <hlm-dialog [role]="role" [closeOnBackdrop]="closeOnBackdrop" [closeOnEscape]="closeOnEscape" [autoFocus]="autoFocus" [restoreFocus]="restoreFocus" (opened)="onOpened()" (closed)="onClosed($event)">
        <button hlmBtn [variant]="role === 'alertdialog' ? 'danger' : 'secondary'" brnDialogTrigger>Open dialog</button>
        <hlm-dialog-content *brnDialogContent [size]="size" [showClose]="showClose">
          <hlm-dialog-header>
            <h2 hlmDialogTitle>{{ title }}</h2>
            <p hlmDialogDescription>{{ description }}</p>
          </hlm-dialog-header>
          @if (role !== 'alertdialog') {
            <hlm-dialog-body>
              <hlm-field><label hlmLabel>Display name</label><input hlmInput value="Asha Rao" /></hlm-field>
            </hlm-dialog-body>
          }
          <hlm-dialog-footer>
            <button hlmBtn variant="secondary" brnDialogClose>Cancel</button>
            <button hlmBtn [variant]="role === 'alertdialog' ? 'danger' : 'primary'" brnDialogClose [result]="true">{{ role === 'alertdialog' ? 'Delete view' : 'Save' }}</button>
          </hlm-dialog-footer>
        </hlm-dialog-content>
      </hlm-dialog>`,
  }),
};
export default meta;
type Story = StoryObj<Args>;

const openOnLoad: Story['play'] = async ({ canvasElement, args, step }) => {
  await step('Open the dialog from its trigger', async () => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: /open dialog/i }));
  });
  await step('Dialog is shown, labelled by its title, and opened fired', async () => {
    const dialog = await within(document.body).findByRole(args.role === 'alertdialog' ? 'alertdialog' : 'dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleName(args.title);
    await expect(args['onOpened']).toHaveBeenCalled();
  });
};

export const Playground: Story = {};
export const Dialog: Story = { parameters: describe(m, 'variants', 'dialog') };
export const AlertDialog: Story = {
  args: { role: 'alertdialog', size: 'sm', showClose: false, closeOnBackdrop: false, title: 'Delete "Urgent – unassigned"?', description: 'The view is removed for all 14 agents who use it. Tickets in it are not deleted.' },
  parameters: describe(m, 'variants', 'alertdialog'),
};
export const Small: Story = { args: { size: 'sm' } };
export const Large: Story = { args: { size: 'lg' } };
/** Opened on load to show the open state. Left out of the Docs page so the overlay doesn't cover it. */
export const Open: Story = { tags: ['!autodocs'], parameters: describe(m, 'states', 'open'), play: openOnLoad };
export const OpenAlertDialog: Story = { ...AlertDialog, tags: ['!autodocs'], play: openOnLoad };

export const Form = exampleStory(m, 'dialog-form', DialogFormExample, 'dialog-form-example');
export const ConfirmDelete = exampleStory(m, 'dialog-alert', DialogAlertExample, 'dialog-alert-example');
export const Sizes = exampleStory(m, 'dialog-sizes', DialogSizesExample, 'dialog-sizes-example');
export const Scrolling = exampleStory(m, 'dialog-scrolling', DialogScrollingExample, 'dialog-scrolling-example');
export const Nested = exampleStory(m, 'dialog-nested', DialogNestedExample, 'dialog-nested-example');
export const FromCode = exampleStory(m, 'dialog-service', DialogServiceExample, 'dialog-service-example');
