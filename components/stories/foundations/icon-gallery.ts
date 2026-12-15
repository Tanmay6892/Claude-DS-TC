// Searchable gallery of every curated Phosphor icon, with weight and size pickers. Reads
// src/helm/icon/catalog.generated.ts, so it updates when icon-set.json changes and `npm run build` runs.
import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { HlmIcon, ICON_WEIGHTS, type IconDef, type IconSize, type IconWeight } from '@ds/helm/icon';
import { ALL_ICONS, ICON_CATALOG, ICON_GROUPS, PHOSPHOR_VERSION } from '@ds/helm/icon/catalog.generated';

const BY_KEY = new Map<string, IconDef>(ALL_ICONS.map((i) => [`${i.name}:${i.weight}`, i]));
const SIZES: IconSize[] = ['xs', 'sm', 'md', 'lg', 'xl'];

@Component({
  selector: 'ds-icon-gallery',
  imports: [HlmIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    :host { display: block; width: 100%; color: var(--color-foreground-neutral-default); font: var(--text-body-md); }
    .bar { display: flex; flex-wrap: wrap; gap: var(--space-inline-md); align-items: end; margin-block-end: var(--space-stack-md); }
    label { display: grid; gap: var(--space-stack-xs); font: var(--text-label-sm); color: var(--color-foreground-neutral-default); }
    input, select { font: var(--text-body-md); color: var(--color-foreground-neutral-default); background: var(--color-background-surface-default); border: var(--border-width-sm) solid var(--color-border-neutral-emphasis); border-radius: var(--radius-md); height: var(--size-control-md); padding-inline: var(--space-inset-sm); }
    input { min-width: 260px; }
    :is(input, select, button):focus-visible { outline: var(--focus-ring-width) solid var(--focus-ring-color); outline-offset: var(--focus-ring-offset); }
    .count { color: var(--color-foreground-neutral-subtle); font: var(--text-body-sm); margin-block-end: var(--space-stack-sm); }
    h3 { font: var(--text-heading-sm); margin: var(--space-stack-lg) 0 var(--space-stack-sm); }
    ul { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: var(--space-inline-sm); }
    li { display: contents; }
    .tile { display: grid; justify-items: center; align-content: center; gap: var(--space-stack-sm); width: 100%; min-height: 88px; padding: var(--space-inset-md) var(--space-inset-sm); font: var(--text-caption-md); color: var(--color-foreground-neutral-default); background: var(--color-background-surface-default); border: var(--border-width-sm) solid var(--color-border-neutral-subtle); border-radius: var(--radius-md); cursor: pointer; }
    .tile:hover { background: var(--color-background-neutral-subtle); border-color: var(--color-border-neutral-default); }
    .tile[aria-pressed='true'] { border-color: var(--color-border-primary-emphasis); background: var(--color-background-primary-subtle); }
    .name { overflow-wrap: anywhere; text-align: center; }
    .detail { position: sticky; bottom: 0; margin-block-start: var(--space-stack-lg); display: flex; flex-wrap: wrap; gap: var(--space-inline-lg); align-items: center; padding: var(--space-inset-md); background: var(--color-background-surface-raised); border: var(--border-width-sm) solid var(--color-border-neutral-default); border-radius: var(--radius-md); }
    code { font: var(--text-code-sm); background: var(--color-background-neutral-subtle); padding: var(--space-inset-xs) var(--space-inset-sm); border-radius: var(--radius-sm); overflow-wrap: anywhere; }
    .empty { color: var(--color-foreground-neutral-subtle); padding: var(--space-inset-xl) 0; }
    button.copy { height: var(--size-control-sm); padding-inline: var(--space-inset-md); font: var(--text-label-sm); color: var(--color-foreground-primary-default); background: transparent; border: var(--border-width-sm) solid var(--color-border-primary-emphasis); border-radius: var(--radius-md); cursor: pointer; }
    .meta { color: var(--color-foreground-neutral-subtle); font: var(--text-caption-md); margin-block-start: var(--space-stack-lg); }
  `,
  template: `
    <div class="bar" role="search">
      <label>Search icons <input type="search" [value]="query()" (input)="query.set($any($event.target).value)" placeholder="Try &quot;arrow&quot;, &quot;user&quot; or &quot;delete&quot;" /></label>
      <label>Category
        <select (change)="group.set($any($event.target).value)">
          <option value="">All categories</option>
          @for (g of groups; track g) { <option [value]="g" [selected]="group() === g">{{ g }}</option> }
        </select>
      </label>
      <label>Weight
        <select (change)="weight.set($any($event.target).value)">
          @for (w of weights; track w) { <option [value]="w" [selected]="weight() === w">{{ w }}</option> }
        </select>
      </label>
      <label>Size
        <select (change)="size.set($any($event.target).value)">
          @for (s of sizes; track s) { <option [value]="s" [selected]="size() === s">{{ s }}</option> }
        </select>
      </label>
    </div>
    <p class="count" role="status">{{ shown().length }} of {{ total }} icons</p>
    @for (g of sections(); track g.group) {
      <h3>{{ g.group }}</h3>
      <ul>
        @for (i of g.items; track i.name) {
          <li>
            <button type="button" class="tile" [attr.aria-pressed]="selected() === i.name" [attr.aria-label]="i.name" (click)="selected.set(i.name)">
              <hlm-icon [size]="size()" [icon]="def(i.name)" />
              <span class="name" aria-hidden="true">{{ i.name }}</span>
            </button>
          </li>
        }
      </ul>
    } @empty {
      <p class="empty">No icons match “{{ query() }}”. Search by name or by a word like “delete”, “person” or “settings”.</p>
    }
    @if (selected(); as name) {
      <div class="detail">
        <hlm-icon size="xl" [icon]="def(name)" />
        <div>
          <strong>{{ name }}</strong> · {{ weight() }}<br />
          <code>{{ snippet() }}</code>
        </div>
        <button type="button" class="copy" (click)="copy()">{{ copied() ? 'Copied' : 'Copy import name' }}</button>
      </div>
    }
    <p class="meta">Phosphor Icons {{ version }} (MIT). Add more in <code>src/helm/icon/icon-set.json</code>, then run <code>npm run build</code>.</p>
  `,
})
export class IconGallery {
  protected readonly groups = ICON_GROUPS;
  protected readonly weights = ICON_WEIGHTS;
  protected readonly sizes = SIZES;
  protected readonly total = ICON_CATALOG.length;
  protected readonly version = PHOSPHOR_VERSION;
  readonly query = signal('');
  readonly group = signal('');
  readonly weight = signal<IconWeight>('regular');
  readonly size = signal<IconSize>('lg');
  readonly selected = signal<string | null>(null);
  readonly copied = signal(false);

  protected readonly shown = computed(() => {
    const q = this.query().trim().toLowerCase();
    const g = this.group();
    return ICON_CATALOG.filter((i) => (!g || i.group === g) && (!q || i.name.includes(q) || i.tags.some((t) => t.includes(q))));
  });
  protected readonly sections = computed(() => {
    const items = this.shown();
    return ICON_GROUPS.map((group) => ({ group, items: items.filter((i) => i.group === group) })).filter((s) => s.items.length);
  });
  protected readonly snippet = computed(() => {
    const n = this.selected();
    const w = this.weight();
    return n ? `<hlm-icon [icon]="${this.constName(n, w)}" />` : '';
  });
  protected def(name: string): IconDef { return BY_KEY.get(`${name}:${this.weight()}`)!; }
  private constName(name: string, w: IconWeight): string {
    const p = (s: string) => s.replace(/(^|-)([a-z0-9])/g, (_, __, c) => c.toUpperCase());
    return `ph${p(name)}${w === 'regular' ? '' : p(w)}`;
  }
  protected copy(): void {
    const s = this.selected();
    if (!s) return;
    const text = this.constName(s, this.weight());
    void navigator.clipboard?.writeText(text).catch(() => undefined);
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 1500);
  }
}
