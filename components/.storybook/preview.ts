import type { Preview } from '@storybook/angular';
import { withThemeByDataAttribute } from '@storybook/addon-themes';
import { registerIcons } from '@ds/helm/icon';
import { ALL_ICONS } from '@ds/helm/icon/catalog.generated';
import { dsTheme } from './theme';

// Stories and docs examples refer to icons by name (<hlm-icon name="trash" />), which needs them registered.
// The gallery shows every curated icon, so register them all here. Apps register only what they use.
registerIcons(...ALL_ICONS);

/**
 * Turns a story template into copy-pasteable markup for the "Show code" blocks and the Code panel:
 * bindings to args, such as [variant]="variant" or {{ label }}, are replaced by the current values.
 */
function withArgValues(code: string, args: Record<string, unknown> = {}): string {
  let out = code;
  for (const [key, value] of Object.entries(args)) {
    if (typeof value === 'function') {
      // Story-only action handlers such as (click)="onClick($event)" are not part of the snippet.
      out = out.replace(new RegExp(`\\s\\([\\w.]+\\)="${key}\\([^"]*\\)"`, 'g'), '');
      continue;
    }
    if (value === undefined) continue;
    const binding = new RegExp(`\\s\\[((?:attr\\.)?[\\w-]+)\\]="${key}"`, 'g');
    out = out.replace(binding, (_m, name: string) => {
      const attr = name.replace(/^attr\./, '');
      if (value === false) return '';
      if (value === true) return ` ${attr}`;
      if (typeof value === 'string') return ` ${attr}="${value.replace(/"/g, '&quot;')}"`;
      return ` [${name}]='${JSON.stringify(value)}'`;
    });
    if (typeof value === 'string' || typeof value === 'number') out = out.split(`{{ ${key} }}`).join(String(value));
  }
  return out.replace(/^\n+|\s+$/g, '');
}

const preview: Preview = {
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    controls: { expanded: true, sort: 'requiredFirst' },
    // The canvas background comes from the surface token (see preview-head.html), so the
    // backgrounds addon is off: switch light/dark with the theme toolbar instead.
    backgrounds: { disable: true },
    a11y: { test: 'todo' },
    // Docs blocks start from the token theme; preview-head.html then binds colours to the CSS variables so
    // docs pages follow the Light/Dark toolbar switch.
    docs: { theme: dsTheme('light'), source: { transform: (code: string, ctx: { args?: Record<string, unknown> }) => withArgValues(code, ctx.args) } },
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
