import type { StorybookConfig } from '@storybook/angular';

// Storybook for the Angular components. Styles (tokens.css + every component CSS file) are listed in
// angular.json under projects.storybook, so editing a component's CSS hot-reloads here.
const config: StorybookConfig = {
  stories: ['../stories/**/*.mdx', '../stories/**/*.stories.ts'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y', '@storybook/addon-themes', 'storybook-addon-pseudo-states'],
  framework: { name: '@storybook/angular', options: {} },
  docs: { defaultName: 'Docs' },
  core: { disableTelemetry: true },
};
export default config;
