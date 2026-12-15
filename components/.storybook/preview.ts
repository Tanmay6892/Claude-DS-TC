import type { Preview } from '@storybook/angular';
import { withThemeByDataAttribute } from '@storybook/addon-themes';

const preview: Preview = {
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    controls: { expanded: true, sort: 'requiredFirst' },
    // The canvas background comes from the surface token (see preview-head.html), so the
    // backgrounds addon is off: switch light/dark with the theme toolbar instead.
    backgrounds: { disable: true },
    a11y: { test: 'todo' },
    options: {
      storySort: { order: ['Introduction', 'Foundations', ['Color', 'Typography', 'Space and size', 'Shape and elevation', 'Motion and layers'], 'Components', ['Actions', 'Forms', 'Feedback', 'Navigation', 'Data display']] },
    },
  },
  decorators: [
    // Sets data-color-scheme="light" | "dark" on <html>, which is what dist/tokens.css switches on.
    withThemeByDataAttribute({
      themes: { Light: 'light', Dark: 'dark' },
      defaultTheme: 'Light',
      attributeName: 'data-color-scheme',
      parentSelector: 'html',
    }),
  ],
};
export default preview;
