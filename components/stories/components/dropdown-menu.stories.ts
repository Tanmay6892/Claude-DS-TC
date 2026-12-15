import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { expect, fn, userEvent, within } from 'storybook/test';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmDropdownMenuImports } from '@ds/helm/dropdown-menu';
import { HlmIcon } from '@ds/helm/icon';
import { DropdownMenuBasicExample } from '../../preview/examples/dropdown-menu/basic';
import { DropdownMenuCheckboxExample } from '../../preview/examples/dropdown-menu/checkbox-items';
import { DropdownMenuRadioExample } from '../../preview/examples/dropdown-menu/radio-items';
import { DropdownMenuSubmenuExample } from '../../preview/examples/dropdown-menu/submenu';
import { DropdownMenuEventsExample } from '../../preview/examples/dropdown-menu/events';
import { DropdownMenuPlacementExample } from '../../preview/examples/dropdown-menu/placement';
import spec from '../../metadata/dropdown-menu.json';
import { argTypesFor, componentDocs, exampleStory, PSEUDO_FROM_DATA_STATE, type ComponentMeta } from '../_helpers';

const m = spec as ComponentMeta;
type Args = {
  [action: `on${string}`]: (...a: any[]) => void;
  side: string; align: string; destructiveItem: boolean; disabledItem: boolean; inset: boolean };

const meta: Meta<Args> = {
  title: 'Components/Actions/Dropdown Menu',
  decorators: [moduleMetadata({ imports: [HlmButtonImports, HlmDropdownMenuImports, HlmIcon] })],
  parameters: { docs: { description: { component: componentDocs(m) } } },
  argTypes: { onOpened: { table: { category: 'Events' }, description: 'Output (hlmDropdownMenuOpened). Logged in the Actions panel.' }, onClosed: { table: { category: 'Events' }, description: 'Output (hlmDropdownMenuClosed). Logged in the Actions panel.' }, onTriggered: { table: { category: 'Events' }, description: 'Output (triggered). Logged in the Actions panel.' },
    ...argTypesFor(m, '[hlmDropdownMenuTrigger]', ['side', 'align']),
    destructiveItem: { control: 'boolean', description: 'Shows a variant="destructive" item.' },
    disabledItem: { control: 'boolean', description: 'Disables the Billing item.' },
    inset: { control: 'boolean', description: 'inset on items and the label (aligns text with items that have indicators).' },
  },
  args: { onOpened: fn(), onClosed: fn(), onTriggered: fn(), side: 'bottom', align: 'start', destructiveItem: true, disabledItem: true, inset: false },
  render: (args) => ({
    props: args,
    template: `
      <button hlmBtn variant="secondary" [hlmDropdownMenuTrigger]="menu" [side]="side" [align]="align" (hlmDropdownMenuOpened)="onOpened()" (hlmDropdownMenuClosed)="onClosed()">My account <hlm-icon name="chevron-down" /></button>
      <ng-template #menu>
        <hlm-dropdown-menu>
          <hlm-dropdown-menu-label [inset]="inset">Signed in as Asha</hlm-dropdown-menu-label>
          <button hlmDropdownMenuItem [inset]="inset" (triggered)="onTriggered('Profile')">Profile <hlm-dropdown-menu-shortcut>⇧⌘P</hlm-dropdown-menu-shortcut></button>
          <button hlmDropdownMenuItem [inset]="inset" (triggered)="onTriggered('Settings')">Settings</button>
          <button hlmDropdownMenuItem [inset]="inset" [disabled]="disabledItem">Billing (admins only)</button>
          <hlm-dropdown-menu-separator />
          @if (destructiveItem) { <button hlmDropdownMenuItem [inset]="inset" variant="destructive" (triggered)="onTriggered('Delete account')">Delete account</button> }
          <button hlmDropdownMenuItem [inset]="inset" (triggered)="onTriggered('Sign out')">Sign out</button>
        </hlm-dropdown-menu>
      </ng-template>`,
  }),
};
export default meta;
type Story = StoryObj<Args>;

const openOnLoad: Story['play'] = async ({ canvasElement, args, step }) => {
  await step('Open the menu from its trigger', async () => { await userEvent.click(within(canvasElement).getAllByRole('button')[0]); });
  await step('Menu is shown with its items and opened fired', async () => {
    const menu = await within(document.body).findByRole('menu');
    await expect(menu).toBeVisible();
    await expect(within(menu).getAllByRole('menuitem').length).toBeGreaterThan(3);
    await expect(args['onOpened']).toHaveBeenCalled();
  });
};

export const Playground: Story = {};
export const DefaultItems: Story = { args: { destructiveItem: false, disabledItem: false } };
export const DestructiveItem: Story = { args: { destructiveItem: true } };
export const OpenAbove: Story = { args: { side: 'top' } };
/** Opened on load to show the menu panel. Left out of the Docs page so the overlay doesn't cover it. */
export const Open: Story = { tags: ['!autodocs'], parameters: { layout: 'padded' }, play: openOnLoad };

export const WithIconsAndShortcuts = exampleStory(m, 'menu-basic', DropdownMenuBasicExample, 'dropdown-menu-basic-example');
export const CheckboxItems = exampleStory(m, 'menu-checkbox', DropdownMenuCheckboxExample, 'dropdown-menu-checkbox-example');
export const RadioItems = exampleStory(m, 'menu-radio', DropdownMenuRadioExample, 'dropdown-menu-radio-example');
export const Submenu = exampleStory(m, 'menu-submenu', DropdownMenuSubmenuExample, 'dropdown-menu-submenu-example');
export const Events = exampleStory(m, 'menu-events', DropdownMenuEventsExample, 'dropdown-menu-events-example');
export const Placement = exampleStory(m, 'menu-placement', DropdownMenuPlacementExample, 'dropdown-menu-placement-example');

/** Item states on a menu rendered inline (no trigger), so every state is visible at once. */
export const ItemStates: Story = {
  name: 'Item states',
  parameters: {
    layout: 'padded',
    controls: { disable: true },
    pseudo: PSEUDO_FROM_DATA_STATE,
    docs: { description: { story: 'Menu items highlight on :focus (the CDK moves focus on hover and with the arrow keys), darken while pressed, and an open submenu keeps its trigger highlighted. Forced here with the pseudo-states addon.' } },
  },
  render: () => ({
    template: `
      <hlm-dropdown-menu aria-label="Item states" style="width: 260px">
        <button hlmDropdownMenuItem>Rest</button>
        <button hlmDropdownMenuItem data-state="focus">Highlighted (focus / hover)</button>
        <button hlmDropdownMenuItem data-state="focus active">Pressed</button>
        <button hlmDropdownMenuItem disabled>Disabled</button>
        <hlm-dropdown-menu-separator />
        <button hlmDropdownMenuItem variant="destructive">Destructive</button>
        <button hlmDropdownMenuItem variant="destructive" data-state="focus">Destructive, highlighted</button>
      </hlm-dropdown-menu>`,
  }),
};
