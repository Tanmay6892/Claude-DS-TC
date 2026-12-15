import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { expect, fn, userEvent, within } from 'storybook/test';
import { HlmPaginationImports } from '@ds/helm/pagination';
import { HlmIcon } from '@ds/helm/icon';
import { PaginationBasicExample } from '../../preview/examples/pagination/basic';
import { PaginationCompactExample } from '../../preview/examples/pagination/compact';
import spec from '../../metadata/pagination.json';
import { argTypesFor, componentDocs, describe, exampleStory, forceState, statesStory, type ComponentMeta } from '../_helpers';

const m = spec as ComponentMeta;
type Args = {
  [action: `on${string}`]: (...a: any[]) => void;
  page: number; total: number; pageSize: number; siblings: number; boundaries: number; variant: string; size: string; showLabels: boolean; showSummary: boolean; withPageSize: boolean };

const meta: Meta<Args> = {
  title: 'Components/Navigation/Pagination',
  decorators: [moduleMetadata({ imports: [HlmPaginationImports, HlmIcon] })],
  parameters: { layout: 'padded', docs: { description: { component: componentDocs(m) } } },
  argTypes: {
    onPageChange: { table: { category: 'Events' }, description: 'Output (pageChange). Logged in the Actions panel.' },
    onPageSizeChange: { table: { category: 'Events' }, description: 'Output (pageSizeChange). Logged in the Actions panel.' },
    page: { control: { type: 'number', min: 1 }, description: 'Current page (1-based).' },
    total: { control: { type: 'number', min: 0 }, description: 'Total items.' },
    pageSize: { control: { type: 'number', min: 1 }, description: 'Items per page.' },
    siblings: { control: { type: 'number', min: 0, max: 3 }, description: 'Pages on each side of the current one.' },
    boundaries: { control: { type: 'number', min: 0, max: 3 }, description: 'Pages always shown at each end.' },
    ...argTypesFor(m, 'hlm-pagination', ['variant', 'size', 'showLabels', 'showSummary']),
    withPageSize: { control: 'boolean', description: 'pageSizeOptions = [10, 25, 50].' },
  },
  args: { onPageChange: fn(), onPageSizeChange: fn(), page: 7, total: 312, pageSize: 10, siblings: 1, boundaries: 1, variant: 'pages', size: 'md', showLabels: true, showSummary: true, withPageSize: false },
  render: (args) => ({
    props: { ...args, options: args.withPageSize ? [10, 25, 50] : [] },
    template: `<hlm-pagination aria-label="Tickets pages" [page]="page" [total]="total" [pageSize]="pageSize" [siblings]="siblings" [boundaries]="boundaries" [variant]="variant" [size]="size" [showLabels]="showLabels" [showSummary]="showSummary" [pageSizeOptions]="options" (pageChange)="page = $event; onPageChange($event)" (pageSizeChange)="pageSize = $event; onPageSizeChange($event)" />`,
  }),
};
export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = {
  play: async ({ canvasElement, args, step }) => {
    const c = within(canvasElement);
    await step('The current page is marked with aria-current', async () => {
      await expect(c.getByRole('button', { name: 'Page 7' })).toHaveAttribute('aria-current', 'page');
    });
    await step('Next moves one page and announces the new range', async () => {
      await userEvent.click(c.getByRole('button', { name: 'Next' }));
      await expect(args['onPageChange']).toHaveBeenCalledWith(8);
      await expect(c.getByRole('button', { name: 'Page 8' })).toHaveAttribute('aria-current', 'page');
      await expect(c.getByText('71–80 of 312')).toBeInTheDocument();
    });
  },
};
export const Pages: Story = { parameters: describe(m, 'variants', 'pages') };
export const Compact: Story = { args: { variant: 'compact', showSummary: false }, parameters: describe(m, 'variants', 'compact') };
export const Small: Story = { args: { size: 'sm', showLabels: false } };
export const WithPageSize: Story = { args: { withPageSize: true } };
export const FirstPage: Story = { args: { page: 1 }, parameters: { docs: { description: { story: 'Previous is aria-disabled on the first page: it stays focusable so focus never drops.' } } } };
export const FewPages: Story = { args: { total: 42, page: 2, showSummary: false } };

export const WithSummaryAndPageSize = exampleStory(m, 'pagination-basic', PaginationBasicExample, 'pagination-basic-example', { parameters: { layout: 'padded' } });
export const CompactAndSmall = exampleStory(m, 'pagination-compact', PaginationCompactExample, 'pagination-compact-example', { parameters: { layout: 'padded' } });

const page = (label: string, extra = '') => `<div class="ds-pagination ds-pagination--md"><button type="button" class="ds-pagination__button ds-pagination__page"${extra}>${label}</button></div>`;
const step = (disabled: boolean) => `<div class="ds-pagination ds-pagination--md"><button type="button" class="ds-pagination__button ds-pagination__step"${disabled ? ' aria-disabled="true"' : ''}><span>Next</span><hlm-icon class="ds-pagination__chevron" name="chevron-right" /></button></div>`;
export const States = statesStory({
  rows: [
    { label: 'page', cell: (s) => (s === 'disabled' ? '<span class="text-caption-md">n/a</span>' : page('4', ' aria-label="Page 4"')) },
    { label: 'current', cell: (s) => (s === 'disabled' ? '<span class="text-caption-md">n/a</span>' : page('7', ' aria-label="Page 7" aria-current="page"')) },
    { label: 'next', cell: (s) => step(s === 'disabled') },
  ],
  description: 'Page buttons, the current page (aria-current="page") and a step button. Disabled applies to previous/next only, through aria-disabled.',
});
export const Hover: Story = { parameters: forceState('hover', describe(m, 'states', 'hover')?.['docs']?.description?.story) };
export const FocusVisible: Story = { name: 'Focus-visible', parameters: forceState('focus-visible', describe(m, 'states', 'focus-visible')?.['docs']?.description?.story) };
