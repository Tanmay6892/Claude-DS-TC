import { Component } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmDropdownMenuImports, type MenuAlign, type MenuSide } from '@ds/helm/dropdown-menu';

// side and align are preferences. If there's no room, the menu flips to the other side or alignment.
// Scroll so a trigger sits near the bottom of the window, then open it.
@Component({
  selector: 'dropdown-menu-placement-example',
  imports: [HlmButtonImports, HlmDropdownMenuImports],
  template: `
    @for (p of placements; track $index) {
      <button hlmBtn variant="secondary" size="sm" [side]="p.side" [align]="p.align" [hlmDropdownMenuTrigger]="menu">
        {{ p.side }} · {{ p.align }}
      </button>
    }
    <ng-template #menu>
      <hlm-dropdown-menu>
        <button hlmDropdownMenuItem>Rename</button>
        <button hlmDropdownMenuItem>Duplicate</button>
        <button hlmDropdownMenuItem>Share</button>
      </hlm-dropdown-menu>
    </ng-template>
  `,
})
export class DropdownMenuPlacementExample {
  protected readonly placements: { side: MenuSide; align: MenuAlign }[] = [
    { side: 'bottom', align: 'start' },
    { side: 'bottom', align: 'end' },
    { side: 'top', align: 'center' },
    { side: 'right', align: 'start' },
  ];
}
