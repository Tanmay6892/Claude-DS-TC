import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';

addons.setConfig({
  theme: create({ base: 'light', brandTitle: 'Claude Design System TC', brandUrl: 'https://github.com/Tanmay6892/Claude-DS-TC' }),
});
