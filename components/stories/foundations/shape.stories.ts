import { page, story } from './page';

export default {
  title: 'Foundations/Shape and elevation',
  ...page('Corner radius, border widths, elevation shadows, the focus ring and opacity steps.'),
};

export const Radius = story([{ prefix: 'radius.', heading: 'radius', preview: 'radius' }]);
export const BorderWidth = story([{ prefix: 'border-width.', heading: 'border-width', preview: 'border' }], 'Border width');
export const Shadow = story([{ prefix: 'shadow.', heading: 'shadow', preview: 'shadow' }]);
export const Focus = story([{ prefix: 'focus.', heading: 'focus', preview: 'none' }]);
export const Opacity = story([{ prefix: 'opacity.', heading: 'opacity', preview: 'opacity' }]);
