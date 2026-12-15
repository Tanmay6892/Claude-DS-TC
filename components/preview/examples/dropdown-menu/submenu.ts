import { Component } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmDropdownMenuImports } from '@ds/helm/dropdown-menu';
import { HlmIcon } from '@ds/helm/icon';

// Each submenu is its own <ng-template>, opened by an item with [hlmDropdownMenuSubTrigger].
@Component({
  selector: 'dropdown-menu-submenu-example',
  imports: [HlmButtonImports, HlmDropdownMenuImports, HlmIcon],
  template: `
    <button hlmBtn iconOnly variant="ghost" aria-label="Ticket actions" [hlmDropdownMenuTrigger]="menu">
      <hlm-icon name="dots-three" />
    </button>

    <ng-template #menu>
      <hlm-dropdown-menu>
        <button hlmDropdownMenuItem aria-keyshortcuts="Meta+D">
          <hlm-icon name="copy" /> Duplicate <hlm-dropdown-menu-shortcut>⌘D</hlm-dropdown-menu-shortcut>
        </button>
        <button hlmDropdownMenuItem inset [hlmDropdownMenuSubTrigger]="moveTo">
          Move to <hlm-dropdown-menu-item-sub-indicator />
        </button>
        <button hlmDropdownMenuItem inset [hlmDropdownMenuSubTrigger]="assignTo">
          Assign to <hlm-dropdown-menu-item-sub-indicator />
        </button>
        <hlm-dropdown-menu-separator />
        <button hlmDropdownMenuItem variant="destructive"><hlm-icon name="trash" /> Delete ticket</button>
      </hlm-dropdown-menu>
    </ng-template>

    <ng-template #moveTo>
      <hlm-dropdown-menu-sub>
        <button hlmDropdownMenuItem>Billing queue</button>
        <button hlmDropdownMenuItem>Technical support</button>
        <button hlmDropdownMenuItem [hlmDropdownMenuSubTrigger]="escalations">
          Escalations <hlm-dropdown-menu-item-sub-indicator />
        </button>
        <button hlmDropdownMenuItem disabled>Archive (closed tickets only)</button>
      </hlm-dropdown-menu-sub>
    </ng-template>

    <ng-template #escalations>
      <hlm-dropdown-menu-sub>
        <button hlmDropdownMenuItem>Tier 2</button>
        <button hlmDropdownMenuItem>Tier 3</button>
      </hlm-dropdown-menu-sub>
    </ng-template>

    <ng-template #assignTo>
      <hlm-dropdown-menu-sub>
        <button hlmDropdownMenuItem>Me</button>
        <button hlmDropdownMenuItem>Asha Rao</button>
        <button hlmDropdownMenuItem>Marco Diaz</button>
      </hlm-dropdown-menu-sub>
    </ng-template>
  `,
})
export class DropdownMenuSubmenuExample {}
