import { create, type ThemeVars } from 'storybook/theming';
import flat from '../../dist/tokens.flat.json';

// Storybook's own chrome (sidebar, toolbar, addon panel, docs blocks) themed from the design system tokens.
// Storybook runs these values through colour functions, so it needs resolved values, not var(--x):
// they are read from dist/tokens.flat.json (generated from tokens.json), never typed in here.
type Mode = 'light' | 'dark';
type Flat = { tokens: { name: string; light: unknown; dark: unknown }[] };
const BY_NAME = new Map((flat as unknown as Flat).tokens.map((t) => [t.name, t]));

/** A token's resolved value for one mode, as a CSS string. Throws on unknown names so typos fail the build. */
export function token(name: string, mode: Mode = 'light'): string {
  const t = BY_NAME.get(name);
  if (!t) throw new Error(`Storybook theme: unknown token ${name}`);
  const v = t[mode];
  if (Array.isArray(v)) return v.map((f) => (/\s/.test(String(f)) ? `"${f}"` : String(f))).join(', ');
  return String(v);
}

export function dsTheme(mode: Mode = 'light'): ThemeVars {
  const c = (name: string) => token(`color.${name}`, mode);
  return create({
    base: mode,
    brandTitle: 'Claude Design System TC',
    // Relative paths so the logo works locally and under the GitHub Pages path /Claude-DS-TC/.
    brandImage: './logo.svg',
    brandUrl: 'https://github.com/Tanmay6892/Claude-DS-TC',
    brandTarget: '_blank',

    colorPrimary: c('foreground.primary.default'),
    colorSecondary: c('background.primary.emphasis'),

    // Neutral, near-white surfaces with hairline borders instead of Storybook's blue-grey.
    appBg: c('background.surface.subtle'),
    appContentBg: c('background.surface.default'),
    appPreviewBg: c('background.surface.default'),
    appHoverBg: c('background.neutral.ghost-hover'),
    appBorderColor: c('border.neutral.subtle'),
    appBorderRadius: parseInt(token('radius.lg', mode), 10),

    fontBase: token('font.family.sans', mode),
    fontCode: token('font.family.mono', mode),

    textColor: c('foreground.neutral.default'),
    textInverseColor: c('foreground.neutral.on-emphasis'),
    textMutedColor: c('foreground.neutral.subtle'),

    barTextColor: c('foreground.neutral.subtle'),
    barHoverColor: c('foreground.primary.default'),
    barSelectedColor: c('foreground.primary.default'),
    barBg: c('background.surface.default'),

    buttonBg: c('background.surface.default'),
    buttonBorder: c('border.neutral.default'),
    booleanBg: c('background.neutral.muted'),
    booleanSelectedBg: c('background.surface.default'),

    inputBg: c('background.surface.default'),
    inputBorder: c('border.neutral.default'),
    inputTextColor: c('foreground.neutral.default'),
    inputBorderRadius: parseInt(token('radius.md', mode), 10),
  });
}
