import { page, story } from './page';

export default {
  title: 'Foundations/Space and size',
  ...page('Semantic spacing is split by direction of use: `space.inset` (padding inside), `space.stack` (vertical gaps) and `space.inline` (horizontal gaps). `size.control` sets control heights shared by buttons, inputs and selects.'),
};

export const SemanticSpace = story([{ prefix: 'space.inset.', heading: 'space.inset', preview: 'space' }, { prefix: 'space.stack.', heading: 'space.stack', preview: 'space' }, { prefix: 'space.inline.', heading: 'space.inline', preview: 'space' }], 'Semantic space');
export const SpaceScale = story([{ prefix: 'space.', heading: 'space (all, including the primitive scale)', preview: 'space' }], 'Space scale');
export const Size = story([{ prefix: 'size.', heading: 'size', preview: 'size' }, { prefix: 'icon-size.', heading: 'icon-size', preview: 'size' }, { prefix: 'breakpoint.', heading: 'breakpoint', preview: 'none' }], 'Size, icons and breakpoints');
