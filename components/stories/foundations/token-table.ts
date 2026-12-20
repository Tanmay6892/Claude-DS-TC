// Renders tokens from dist/tokens.flat.json (generated from tokens.json by scripts/build.mjs).
// Previews use the live CSS variables, so they follow the theme toolbar.
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import flat from '../../../dist/tokens.flat.json';

export interface FlatToken {
  name: string; cssVar: string; type: string; tier: 'primitive' | 'semantic'; description: string | null;
  use: string | null; avoid: string | null; aliasLight: string | null; aliasDark: string | null; light: unknown; dark: unknown;
}
export const TOKENS = (flat as unknown as { tokens: FlatToken[] }).tokens;
export const tokensWithPrefix = (...prefixes: string[]) => TOKENS.filter((t) => prefixes.some((p) => t.name.startsWith(p)));

function show(v: unknown): string {
  if (v == null) return '';
  if (Array.isArray(v)) return v.every((x) => typeof x === 'number') ? `cubic-bezier(${v.join(', ')})` : v.join(', ');
  if (typeof v === 'object') {
    const o = v as Record<string, unknown>;
    if ('fontSize' in o) return `${o['fontWeight']} ${o['fontSize']}/${o['lineHeight']}`;
    if ('offsetY' in o) return `${o['offsetX']} ${o['offsetY']} ${o['blur']} ${o['spread']}`;
    return JSON.stringify(v);
  }
  return String(v);
}

export type Preview = 'color' | 'text' | 'font-size' | 'space' | 'size' | 'radius' | 'border' | 'shadow' | 'opacity' | 'motion' | 'none';

@Component({
  selector: 'ds-token-table',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    :host { display: block; color: var(--color-foreground-neutral-default); font: var(--text-body-md); }
    :host + :host h3 { margin-top: var(--space-stack-2xl); }
    h3 { font: var(--text-heading-lg); margin: 0 0 var(--space-stack-md); }
    h3 code { font: var(--text-code-md); color: var(--color-foreground-neutral-subtle); }
    table { width: 100%; border-collapse: separate; border-spacing: 0; border: var(--border-width-sm) solid var(--color-border-neutral-subtle); border-radius: var(--radius-lg); overflow: hidden; }
    th { text-align: start; font: var(--text-label-sm); color: var(--color-foreground-neutral-subtle); background: var(--color-background-surface-subtle); padding: var(--space-stack-sm) var(--space-inline-lg); border-bottom: var(--border-width-sm) solid var(--color-border-neutral-subtle); }
    td { vertical-align: top; padding: var(--space-stack-md) var(--space-inline-lg); border-bottom: var(--border-width-sm) solid var(--color-border-neutral-subtle); }
    tr:last-child td { border-bottom: 0; }
    tbody tr:hover td { background: var(--color-background-neutral-ghost-hover); }
    code { font: var(--text-code-sm); color: var(--color-foreground-neutral-subtle); }
    .name { font: var(--text-label-md); margin-bottom: var(--space-stack-xs); }
    .muted { color: var(--color-foreground-neutral-subtle); font: var(--text-body-sm); margin-top: var(--space-stack-xs); }
    .prev { width: 120px; }
    .swatch { width: 64px; height: 40px; border-radius: var(--radius-lg); box-shadow: inset 0 0 0 var(--border-width-sm) var(--color-border-neutral-subtle); }
    .bar { height: 8px; background: var(--color-background-primary-emphasis); border-radius: var(--radius-full); }
    .box { width: 48px; height: 48px; background: var(--color-background-surface-subtle); border: var(--border-width-sm) solid var(--color-border-neutral-default); }
    .shadow { width: 64px; height: 40px; background: var(--color-background-surface-raised); border-radius: var(--radius-lg); }
    .motion { width: 16px; height: 16px; border-radius: var(--radius-full); background: var(--color-background-primary-emphasis); }
  `,
  template: `
    @if (heading()) { <h3>{{ heading() }}</h3> }
    <table>
      <thead><tr>@if (preview() !== 'none') { <th class="prev">Preview</th> }<th>Token</th><th>Light</th><th>Dark</th><th>Use</th></tr></thead>
      <tbody>
        @for (t of rows(); track t.name) {
          <tr>
            @if (preview() !== 'none') {
              <td class="prev">
                @switch (preview()) {
                  @case ('color') { <div class="swatch" [style.background]="'var(' + t.cssVar + ')'"></div> }
                  @case ('text') { <span [style.font]="'var(' + t.cssVar + ')'">Ag Aa</span> }
                  @case ('font-size') { <span [style.font-size]="'var(' + t.cssVar + ')'">Ag</span> }
                  @case ('space') { <div class="bar" [style.width]="'var(' + t.cssVar + ')'"></div> }
                  @case ('size') { <div class="bar" [style.width]="'min(100px, var(' + t.cssVar + '))'"></div> }
                  @case ('radius') { <div class="box" [style.border-radius]="'var(' + t.cssVar + ')'"></div> }
                  @case ('border') { <div class="box" [style.border-width]="'var(' + t.cssVar + ')'"></div> }
                  @case ('shadow') { <div class="shadow" [style.box-shadow]="'var(' + t.cssVar + ')'"></div> }
                  @case ('opacity') { <div class="swatch" style="background: var(--color-background-primary-emphasis)" [style.opacity]="'var(' + t.cssVar + ')'"></div> }
                  @case ('motion') { <div class="motion"></div> }
                }
              </td>
            }
            <td><div class="name">{{ t.name }}</div><code>{{ t.cssVar }}</code></td>
            <td><code>{{ value(t.light) }}</code>@if (t.aliasLight) { <div class="muted">{{ t.aliasLight }}</div> }</td>
            <td><code>{{ value(t.dark) }}</code>@if (t.aliasDark) { <div class="muted">{{ t.aliasDark }}</div> }</td>
            <td>{{ t.use || t.description }}@if (t.avoid) { <div class="muted">{{ t.avoid }}</div> }</td>
          </tr>
        }
      </tbody>
    </table>
  `,
})
export class TokenTable {
  readonly prefix = input.required<string>();
  readonly heading = input('');
  readonly preview = input<Preview>('none');
  protected readonly rows = computed(() => tokensWithPrefix(this.prefix()));
  protected value = show;
}

@Component({
  selector: 'ds-palette',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    :host { display: grid; gap: var(--space-stack-sm); color: var(--color-foreground-neutral-default); font: var(--text-body-sm); }
    .row { display: grid; grid-template-columns: 80px repeat(12, 1fr); gap: var(--space-inline-xs); align-items: center; }
    .chip { height: 40px; border-radius: var(--radius-lg); box-shadow: inset 0 0 0 var(--border-width-sm) var(--color-border-neutral-subtle); }
    .hue { font: var(--text-label-sm); }
    .step { font: var(--text-caption-md); color: var(--color-foreground-neutral-subtle); text-align: center; }
  `,
  template: `
    <div class="row"><span></span>@for (s of steps; track s) { <span class="step">{{ s }}</span> }</div>
    @for (h of hues; track h) {
      <div class="row">
        <span class="hue">{{ h }}</span>
        @for (s of steps; track s) { <div class="chip" [style.background]="'var(--color-' + h + '-' + s + ')'" [title]="'color.' + h + '.' + s"></div> }
      </div>
    }
  `,
})
export class Palette {
  protected readonly steps = [100, 200, 300, 400, 500, 600, 700, 800, 900, 1000, 1100, 1200];
  protected readonly hues = [...new Set(TOKENS.filter((t) => t.tier === 'primitive' && /^color\.[a-z]+\.\d+$/.test(t.name)).map((t) => t.name.split('.')[1]))];
}
