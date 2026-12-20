import { addons } from 'storybook/manager-api';
import { dsTheme } from './theme';

// Sidebar, toolbar and addon panel use the design system's light theme, built from the tokens.
// Finer styling (sidebar items, search, tabs) is in manager-head.html, on the token CSS variables.
addons.setConfig({ theme: dsTheme('light') });
