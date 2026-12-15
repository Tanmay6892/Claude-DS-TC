import { page, story } from './page';

export default {
  title: 'Foundations/Motion and layers',
  ...page('Durations and easing curves for transitions (components drop durations to 0 under prefers-reduced-motion), and the z-index scale for stacking layers.'),
};

export const Motion = story([{ prefix: 'motion.', heading: 'motion', preview: 'none' }]);
export const ZIndex = story([{ prefix: 'z-index.', heading: 'z-index', preview: 'none' }], 'Z-index');
