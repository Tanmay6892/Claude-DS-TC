import { Component } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmDropdownMenuImports } from '@ds/helm/dropdown-menu';
import { HlmIcon } from '@ds/helm/icon';

@Component({
  selector: 'dropdown-menu-basic-example',
  imports: [HlmButtonImports, HlmDropdownMenuImports, HlmIcon],
  template: `
    <button hlmBtn variant="secondary" [hlmDropdownMenuTrigger]="menu">
      My account <hlm-icon name="chevron-down" />
    </button>

    <ng-template #menu>
      <hlm-dropdown-menu>
        <hlm-dropdown-menu-group>
          <hlm-dropdown-menu-label>Signed in as Asha</hlm-dropdown-menu-label>
          <button hlmDropdownMenuItem aria-keyshortcuts="Shift+Meta+P">
            <hlm-icon name="user" /> Profile <hlm-dropdown-menu-shortcut>⇧⌘P</hlm-dropdown-menu-shortcut>
          </button>
          <button hlmDropdownMenuItem aria-keyshortcuts="Meta+,">
            <hlm-icon name="settings" /> Settings <hlm-dropdown-menu-shortcut>⌘,</hlm-dropdown-menu-shortcut>
          </button>
          <button hlmDropdownMenuItem disabled>
            <hlm-icon name="user" /> Billing (admins only)
          </button>
        </hlm-dropdown-menu-group>
        <hlm-dropdown-menu-separator />
        <button hlmDropdownMenuItem variant="destructive"><hlm-icon name="trash" /> Delete account</button>
        <button hlmDropdownMenuItem><hlm-icon name="log-out" /> Sign out</button>
      </hlm-dropdown-menu>
    </ng-template>
  `,
})
export class DropdownMenuBasicExample {}
