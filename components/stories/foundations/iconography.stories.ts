import type { Meta, StoryObj } from '@storybook/angular';
import { HlmIcon, ICON_WEIGHTS } from '@ds/helm/icon';
import { ICON_CATALOG } from '@ds/helm/icon/catalog.generated';
import { IconGallery } from './icon-gallery';
import { IconWeightsExample } from '../../preview/examples/icon/weights';
import { IconSizesExample } from '../../preview/examples/icon/sizes';
import { IconAccessibilityExample } from '../../preview/examples/icon/accessibility';

const GUIDE = `
Icons are [Phosphor](https://phosphoricons.com) (MIT), shipped as a curated set of ${ICON_CATALOG.length} icons in six weights. They are inline SVG that paints with \`currentColor\` and scales with \`font-size\`, so they follow text color, hover, disabled and dark mode without any extra work.

### Usage guidelines

- **Weight.** Regular is the default. Use **fill** for the selected or active state (a filled house in the active nav item) and for status icons. Use **bold** for 12–16px control chrome such as chevrons, checks and close, where regular gets faint. Use thin or light only at xl, and duotone for empty states.
- **One weight per surface.** Don't mix weights in a toolbar or a menu, apart from regular to fill for selection.
- **Size.** Pass \`size\` (xs 10, sm 12, md 16, lg 26, xl 32, from the \`icon-size\` tokens), or leave it unset to match the text beside it. Never size with width and height.
- **Color.** Icons use \`currentColor\`. Set color from a semantic foreground token (\`color.foreground.neutral.subtle\` for quiet, \`color.foreground.danger.default\` for destructive) on the icon or its parent, never hex.
- **Accessibility.** Icons are decorative (\`aria-hidden\`) by default. **Icon-only buttons need an accessible name**: put \`aria-label\` on the button, not the icon. An icon that stands alone and carries meaning, such as a status mark, gets \`label\`, which makes it \`role="img"\`. Never rely on the icon's color alone.
- **Bundle.** Import the constants you use (\`phHouse\`) and pass them with \`[icon]\`. Unused icons are dropped at build time. By name (\`name="house"\`) needs \`registerIcons()\` first.

### Adding more icons

1. Find the icon on [phosphoricons.com](https://phosphoricons.com) and copy its kebab-case name.
2. Add it to a group in \`components/src/helm/icon/icon-set.json\`.
3. Run \`npm run build\` in \`components/\`. It regenerates \`phosphor.generated.ts\` and the gallery.
4. Import \`phName\`, \`phNameFill\`, \`phNameBold\`… from \`@ds/helm/icon\`.

Icons from other sets can be passed as an \`IconDef\` (\`{ name, weight, body }\`, the inner SVG markup on a 256 grid), but Phosphor is the system's icon language.
`;

type Args = { name: string; weight: string; size: string; label: string; color: string };
const meta: Meta<Args> = {
  title: 'Foundations/Iconography',
  parameters: { layout: 'padded', docs: { description: { component: GUIDE } } },
};
export default meta;
type Story = StoryObj<Args>;

export const Gallery: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({ moduleMetadata: { imports: [IconGallery] }, template: `<ds-icon-gallery />` }),
};

export const Weights: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({ moduleMetadata: { imports: [IconWeightsExample] }, template: `<icon-weights-example />` }),
};

export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({ moduleMetadata: { imports: [IconSizesExample] }, template: `<icon-sizes-example />` }),
};

export const Accessibility: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({ moduleMetadata: { imports: [IconAccessibilityExample] }, template: `<icon-accessibility-example />` }),
};

export const Playground: Story = {
  args: { name: 'house', weight: 'regular', size: 'xl', label: '', color: 'var(--color-foreground-neutral-default)' },
  argTypes: {
    name: { control: 'select', options: ICON_CATALOG.map((i) => i.name), description: 'Phosphor icon name.' },
    weight: { control: 'select', options: [...ICON_WEIGHTS] },
    size: { control: 'select', options: ['xs', 'sm', 'md', 'lg', 'xl'] },
    label: { control: 'text', description: 'Accessible name. Empty keeps the icon decorative (aria-hidden).' },
    color: {
      control: 'select',
      options: ['var(--color-foreground-neutral-default)', 'var(--color-foreground-neutral-subtle)', 'var(--color-foreground-primary-default)', 'var(--color-foreground-danger-default)', 'var(--color-foreground-success-default)', 'var(--color-foreground-warning-default)'],
      description: 'currentColor, set from a semantic foreground token.',
    },
  },
  render: (args) => ({ moduleMetadata: { imports: [HlmIcon] }, props: args, template: `<hlm-icon [name]="name" [weight]="weight" [size]="size" [label]="label" [style.color]="color" />` }),
};
