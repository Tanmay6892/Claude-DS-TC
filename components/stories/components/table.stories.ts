import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { DatePipe } from '@angular/common';
import { HlmTableImports } from '@ds/helm/table';
import { HlmBadgeImports } from '@ds/helm/badge';
import { STATUS_BADGE, TICKETS } from '../../preview/examples/table/data';
import { TableBasicExample } from '../../preview/examples/table/basic';
import { TableSortableExample } from '../../preview/examples/table/sortable';
import { TableEmptyExample } from '../../preview/examples/table/empty';
import { TableStickyExample } from '../../preview/examples/table/sticky';
import spec from '../../metadata/table.json';
import { type ComponentMeta, argTypesFor, componentDocs, describe, exampleStory, forceState } from '../_helpers';

const m = spec as ComponentMeta;
type Args = { size: string; hoverable: boolean; stickyHeader: boolean; selectedRow: number; rows: number };

const meta: Meta<Args> = {
  title: 'Components/Data display/Table',
  decorators: [moduleMetadata({ imports: [HlmTableImports, HlmBadgeImports, DatePipe] })],
  parameters: { layout: 'padded', docs: { description: { component: componentDocs(m) } } },
  argTypes: {
    ...argTypesFor(m, 'table[hlmTable]', ['size', 'hoverable', 'stickyHeader']),
    selectedRow: { control: { type: 'number', min: -1, max: 7 }, description: 'Index of the row with tr[hlmTr] selected (-1 for none).' },
    rows: { control: { type: 'range', min: 0, max: 8 }, description: 'Number of sample rows.' },
  },
  args: { size: 'md', hoverable: true, stickyHeader: false, selectedRow: -1, rows: 5 },
  render: (args) => ({
    props: { ...args, tickets: TICKETS, badge: STATUS_BADGE },
    template: `
      <div hlmTableContainer aria-label="Recent tickets">
        <table hlmTable [size]="size" [hoverable]="hoverable" [stickyHeader]="stickyHeader">
          <caption hlmCaption>Recent tickets</caption>
          <thead hlmThead>
            <tr hlmTr><th hlmTh shrink>ID</th><th hlmTh>Subject</th><th hlmTh>Requester</th><th hlmTh>Status</th><th hlmTh align="end">Replies</th><th hlmTh align="end">Updated</th></tr>
          </thead>
          <tbody hlmTbody>
            @for (t of tickets.slice(0, rows); track t.id; let i = $index) {
              <tr hlmTr [selected]="i === selectedRow">
                <td hlmTd shrink>#{{ t.id }}</td><td hlmTd>{{ t.subject }}</td><td hlmTd>{{ t.requester }}</td>
                <td hlmTd><span hlmBadge size="sm" [variant]="badge[t.status]">{{ t.status }}</span></td>
                <td hlmTd align="end">{{ t.replies }}</td><td hlmTd align="end">{{ t.updated | date: 'd MMM, HH:mm' }}</td>
              </tr>
            } @empty {
              <tr hlmTr><td hlmTableEmpty colspan="6">No tickets match this view.</td></tr>
            }
          </tbody>
        </table>
      </div>`,
  }),
};
export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = {};
export const Small: Story = { args: { size: 'sm' } };
export const Large: Story = { args: { size: 'lg' } };
export const RowSelected: Story = { args: { selectedRow: 1 }, parameters: describe(m, 'states', 'row selected') };
export const NotHoverable: Story = { args: { hoverable: false } };
export const Empty: Story = { args: { rows: 0 }, parameters: describe(m, 'states', 'empty') };

export const Basic = exampleStory(m, 'table-basic', TableBasicExample, 'table-basic-example', { parameters: { layout: 'padded' } });
export const Sortable = exampleStory(m, 'table-sortable', TableSortableExample, 'table-sortable-example', { parameters: { layout: 'padded' } });
export const EmptyExample = exampleStory(m, 'table-empty', TableEmptyExample, 'table-empty-example', { parameters: { layout: 'padded' } });
export const StickyHeader = exampleStory(m, 'table-sticky', TableStickyExample, 'table-sticky-example', { parameters: { layout: 'padded' } });

export const RowHover: Story = { name: 'Row hover', args: { rows: 3 }, parameters: forceState('hover', 'Every row is forced to hover here; in use only the row under the pointer changes.') };
export const SortHeaderStates = exampleStory(m, 'table-sortable', TableSortableExample, 'table-sortable-example', {
  name: 'Sort header hover and focus',
  parameters: { layout: 'padded', pseudo: { hover: ['th:nth-child(2) button'], focusVisible: ['th:nth-child(3) button'] } },
});
