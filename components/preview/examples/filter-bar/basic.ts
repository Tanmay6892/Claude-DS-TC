import { Component, computed, signal } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmDropdownMenuImports } from '@ds/helm/dropdown-menu';
import { HlmFilterBarImports } from '@ds/helm/filter-bar';
import { HlmIcon, phCaretDownBold } from '@ds/helm/icon';

const PEOPLE = [
  { name: 'Asha Rao', role: 'Admin' }, { name: 'Ravi Menon', role: 'Member' }, { name: 'Mei Tan', role: 'Viewer' },
  { name: 'Sara Lindqvist', role: 'Member' }, { name: 'Daniel Okafor', role: 'Manager' },
];
const ROLES = ['Admin', 'Manager', 'Member', 'Viewer'];

// Search, one filter (a Dropdown Menu of checkbox items) and a live result summary with Clear filters.
// Escape clears the search; "/" focuses it from anywhere on the page.
@Component({
  selector: 'filter-bar-basic-example',
  imports: [HlmFilterBarImports, HlmButtonImports, HlmDropdownMenuImports, HlmIcon],
  styles: `:host { display: grid; gap: var(--space-stack-md); width: 100%; } ul { margin: 0; padding-inline-start: var(--space-inset-lg); }`,
  template: `
    <hlm-filter-bar aria-label="Filter people">
      <hlm-filter-search label="Search people" placeholder="Search by name" [(query)]="query" />
      <button hlmBtn variant="secondary" size="sm" hlmFilterTrigger [count]="roles().size" [hlmDropdownMenuTrigger]="menu">
        Role <hlm-icon [icon]="caret" />
      </button>
      <ng-template #menu>
        <hlm-dropdown-menu>
          <hlm-dropdown-menu-group>
            <hlm-dropdown-menu-label inset>Role</hlm-dropdown-menu-label>
            @for (r of allRoles; track r) {
              <button hlmDropdownMenuCheckbox [checked]="roles().has(r)" (triggered)="toggle(r)"><hlm-dropdown-menu-checkbox-indicator /> {{ r }}</button>
            }
          </hlm-dropdown-menu-group>
        </hlm-dropdown-menu>
      </ng-template>
      <hlm-filter-bar-end>
        <span hlmFilterBarSummary>{{ rows().length }} of {{ people.length }} people</span>
        @if (query() || roles().size) { <button hlmBtn variant="ghost" size="sm" (click)="clear()">Clear filters</button> }
      </hlm-filter-bar-end>
    </hlm-filter-bar>
    <ul>@for (p of rows(); track p.name) { <li>{{ p.name }}, {{ p.role }}</li> } @empty { <li>No one matches.</li> }</ul>
  `,
})
export class FilterBarBasicExample {
  protected readonly caret = phCaretDownBold;
  protected readonly people = PEOPLE;
  protected readonly allRoles = ROLES;
  protected readonly query = signal('');
  protected readonly roles = signal(new Set<string>());
  protected readonly rows = computed(() => PEOPLE.filter((p) =>
    p.name.toLowerCase().includes(this.query().toLowerCase()) && (!this.roles().size || this.roles().has(p.role))));
  protected toggle(r: string) { this.roles.update((s) => { const n = new Set(s); n.has(r) ? n.delete(r) : n.add(r); return n; }); }
  protected clear() { this.query.set(''); this.roles.set(new Set()); }
}
