import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';

// Sidebar header: the design system's logo (.storybook/public/logo.svg) instead of plain text.
// Paths are relative so they work both locally and under the GitHub Pages path /Claude-DS-TC/.
addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'Claude Design System TC',
    brandImage: './logo.svg',
    brandUrl: 'https://github.com/Tanmay6892/Claude-DS-TC',
    brandTarget: '_blank',
  }),
});
