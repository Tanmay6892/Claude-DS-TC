import { page, story } from './page';

export default {
  title: 'Foundations/Typography',
  ...page('Use the composite `text.*` tokens (or the `.text-*` helper classes in tokens.css), which set font, size, weight and line height together. The `font.*` primitives exist to build them.'),
};

export const TextStyles = story([{ prefix: 'text.', heading: 'text (composite styles)', preview: 'text' }], 'Text styles');
export const FontSize = story([{ prefix: 'font.size.', heading: 'font.size', preview: 'font-size' }], 'Font size');
export const FontOther = story([{ prefix: 'font.family.', heading: 'font.family', preview: 'none' }, { prefix: 'font.weight.', heading: 'font.weight', preview: 'none' }, { prefix: 'font.line-height.', heading: 'font.line-height', preview: 'none' }], 'Family, weight and line height');
