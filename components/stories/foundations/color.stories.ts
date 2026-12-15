import { Palette } from './token-table';
import { page, story } from './page';

export default {
  title: 'Foundations/Color',
  ...page('Semantic color tokens say what a color is *for* and switch between light and dark values: switch the theme in the toolbar to see both. Components use only these. Primitives are the raw Garden palette and are for building semantic tokens, not for use in components (the token lint rejects them).'),
};

export const Background = story([{ prefix: 'color.background.', heading: 'color.background', preview: 'color' }]);
export const Foreground = story([{ prefix: 'color.foreground.', heading: 'color.foreground', preview: 'color' }]);
export const Border = story([{ prefix: 'color.border.', heading: 'color.border', preview: 'color' }]);
export const PrimitivePalette = { name: 'Primitive palette', parameters: { layout: 'padded' }, render: () => ({ moduleMetadata: { imports: [Palette] }, template: `<ds-palette />` }) };
