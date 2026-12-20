import type { StorybookConfig } from '@storybook/angular';

// Storybook for the Angular components. Styles (tokens.css + every component CSS file) are listed in
// angular.json under projects.storybook, so editing a component's CSS hot-reloads here.
const config: StorybookConfig = {
  stories: ['../stories/**/*.mdx', '../stories/**/*.stories.ts'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y', '@storybook/addon-themes', 'storybook-addon-pseudo-states'],
  framework: { name: '@storybook/angular', options: {} },
  docs: { defaultName: 'Docs' },
  // Sidebar order (Storybook 11 reads story sorting from main.ts, not from preview parameters).
  storySorts: [
    {
      order: ['Introduction', 'Foundations', ['Color', 'Typography', 'Space and size', 'Shape and elevation', 'Motion and layers', 'Iconography'], 'Components', ['Layout', 'Actions', 'Forms', 'Feedback', 'Navigation', 'Data display']],
    },
  ],
  core: { disableTelemetry: true },
  // Logo and favicon, served from the site root. dist/tokens.css is served too, so the manager UI
  // (manager-head.html) can style the sidebar and toolbar with the same CSS variables as the components.
  staticDirs: ['./public', { from: '../../dist', to: '/ds-tokens' }],
};
export default config;
