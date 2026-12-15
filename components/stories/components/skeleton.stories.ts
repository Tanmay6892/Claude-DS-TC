import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { HlmSkeletonImports } from '@ds/helm/skeleton';
import { SkeletonShapesExample } from '../../preview/examples/skeleton/shapes';
import { SkeletonLoadingExample } from '../../preview/examples/skeleton/loading';
import spec from '../../metadata/skeleton.json';
import { argTypesFor, componentDocs, describe, exampleStory, type ComponentMeta } from '../_helpers';

const m = spec as ComponentMeta;
type Args = { variant: string; lines: number; size: string; static: boolean };

const meta: Meta<Args> = {
  title: 'Components/Feedback/Skeleton',
  decorators: [moduleMetadata({ imports: [HlmSkeletonImports] })],
  parameters: { docs: { description: { component: componentDocs(m) } } },
  argTypes: { ...argTypesFor(m, 'hlm-skeleton, [hlmSkeleton]', ['variant', 'lines', 'size', 'static']) },
  args: { variant: 'text', lines: 3, size: 'md', static: false },
  render: (args) => ({
    props: args,
    template: `<div style="width: 320px"><hlm-skeleton [variant]="variant" [lines]="lines" [size]="size" [static]="static" [style.height]="variant === 'rect' ? '120px' : null" /></div>`,
  }),
};
export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = {};
export const Text: Story = { args: { variant: 'text', lines: 3 }, parameters: describe(m, 'variants', 'text') };
export const Circle: Story = { args: { variant: 'circle' }, parameters: describe(m, 'variants', 'circle') };
export const Rect: Story = { args: { variant: 'rect' }, parameters: describe(m, 'variants', 'rect') };
export const Static: Story = { args: { static: true }, parameters: describe(m, 'states', 'static') };

export const Shapes = exampleStory(m, 'skeleton-shapes', SkeletonShapesExample, 'skeleton-shapes-example');
export const LoadingPattern = exampleStory(m, 'skeleton-loading', SkeletonLoadingExample, 'skeleton-loading-example');
