import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { HlmAvatarImports } from '@ds/helm/avatar';
import { HlmIcon } from '@ds/helm/icon';
import { AvatarBasicExample } from '../../preview/examples/avatar/basic';
import { AvatarSizesExample } from '../../preview/examples/avatar/sizes';
import { AvatarGroupExample } from '../../preview/examples/avatar/group';
import spec from '../../metadata/avatar.json';
import { argTypesFor, componentDocs, describe, exampleStory, type ComponentMeta } from '../_helpers';

const m = spec as ComponentMeta;
type Args = { name: string; withImage: boolean; size: string; shape: string; status: string; decorative: boolean };

/** Inline picture so stories work offline. */
const PHOTO = 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="#cce0f1"/><circle cx="20" cy="16" r="7" fill="#1f73b7"/><path d="M6 40c2-9 8-13 14-13s12 4 14 13z" fill="#1f73b7"/></svg>');

const meta: Meta<Args> = {
  title: 'Components/Data display/Avatar',
  decorators: [moduleMetadata({ imports: [HlmAvatarImports, HlmIcon] })],
  parameters: { docs: { description: { component: componentDocs(m) } } },
  argTypes: {
    name: { control: 'text', description: 'Person or team name: accessible name and initials.' },
    withImage: { control: 'boolean', description: 'Pass an image src (off shows the initials fallback).' },
    ...argTypesFor(m, 'hlm-avatar', ['size', 'shape', 'decorative']),
    status: { control: 'select', options: ['', 'online', 'away', 'busy', 'offline'], description: 'Presence dot, added to the accessible name.' },
  },
  args: { name: 'Asha Rao', withImage: false, size: 'md', shape: 'circle', status: '', decorative: false },
  render: (args) => ({
    props: { ...args, src: args.withImage ? PHOTO : null, status: args.status || null },
    template: `<hlm-avatar [name]="name" [src]="src" [size]="size" [shape]="shape" [status]="status" [decorative]="decorative" />`,
  }),
};
export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = {};
export const Initials: Story = { parameters: { docs: { description: { story: 'No image: initials from the first and last words of the name on neutral.muted.' } } } };
export const Image: Story = { args: { withImage: true } };
export const Circle: Story = { args: { shape: 'circle' }, parameters: describe(m, 'variants', 'circle') };
export const Square: Story = { args: { shape: 'square', name: 'Billing team' }, parameters: describe(m, 'variants', 'square') };
export const ExtraSmall: Story = { args: { size: 'xs' } };
export const Small: Story = { args: { size: 'sm' } };
export const Large: Story = { args: { size: 'lg' } };
export const ExtraLarge: Story = { args: { size: 'xl' } };
export const Online: Story = { args: { status: 'online' } };
export const Away: Story = { args: { status: 'away' } };
export const Busy: Story = { args: { status: 'busy' } };
export const Offline: Story = { args: { status: 'offline' } };
export const IconFallback: Story = {
  render: () => ({ template: `<hlm-avatar name="Billing team" shape="square"><hlm-icon name="user" /></hlm-avatar>` }),
  parameters: { docs: { description: { story: 'Project an icon to replace the initials, for teams and bots without a picture.' } } },
};
export const Group: Story = {
  render: () => ({ template: `<hlm-avatar-group aria-label="Assignees" [max]="3"><hlm-avatar name="Asha Rao" /><hlm-avatar name="Ravi Menon" /><hlm-avatar name="Mei Tan" /><hlm-avatar name="Tom Silva" /><hlm-avatar name="Lena Fischer" /></hlm-avatar-group>` }),
};

export const ImageAndFallbacks = exampleStory(m, 'avatar-basic', AvatarBasicExample, 'avatar-basic-example');
export const SizesAndStatus = exampleStory(m, 'avatar-sizes', AvatarSizesExample, 'avatar-sizes-example');
export const GroupExample = exampleStory(m, 'avatar-group', AvatarGroupExample, 'avatar-group-example');
