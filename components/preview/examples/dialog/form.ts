import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmDialogImports } from '@ds/helm/dialog';
import { HlmFieldImports } from '@ds/helm/field';
import { HlmInputImports } from '@ds/helm/input';
import { HlmSelectImports } from '@ds/helm/select';
import { HlmToastService } from '@ds/helm/toast';

// A form in a dialog. Focus lands on the first field, Tab stays inside, Escape or the backdrop closes
// it and focus goes back to the trigger. The submit button is type="submit" inside the <form>, so
// Enter in a field submits; the dialog closes only when the form is valid.
@Component({
  selector: 'dialog-form-example',
  imports: [ReactiveFormsModule, HlmButtonImports, HlmDialogImports, HlmFieldImports, HlmInputImports, HlmSelectImports],
  styles: `form { display: contents; } .fields { display: grid; gap: var(--space-stack-md); }`,
  template: `
    <hlm-dialog #dlg="hlmDialog" (closed)="form.reset()">
      <button hlmBtn brnDialogTrigger>Edit profile</button>
      <hlm-dialog-content *brnDialogContent>
        <form [formGroup]="form" (ngSubmit)="save(dlg)" novalidate>
          <hlm-dialog-header>
            <h2 hlmDialogTitle>Edit profile</h2>
            <p hlmDialogDescription>This is how requesters see you on tickets and emails.</p>
          </hlm-dialog-header>
          <hlm-dialog-body>
            <div class="fields">
              <hlm-field>
                <label hlmLabel>Display name</label>
                <input hlmInput formControlName="name" autocomplete="name" />
                <hlm-error>Enter a display name.</hlm-error>
              </hlm-field>
              <hlm-field>
                <label hlmLabel>Role</label>
                <hlm-select formControlName="role">
                  <hlm-option value="agent">Agent</hlm-option>
                  <hlm-option value="lead">Team lead</hlm-option>
                  <hlm-option value="admin">Admin</hlm-option>
                </hlm-select>
                <hlm-hint>Admins can change billing and security settings.</hlm-hint>
              </hlm-field>
            </div>
          </hlm-dialog-body>
          <hlm-dialog-footer>
            <button hlmBtn variant="secondary" brnDialogClose>Cancel</button>
            <button hlmBtn type="submit">Save changes</button>
          </hlm-dialog-footer>
        </form>
      </hlm-dialog-content>
    </hlm-dialog>
  `,
})
export class DialogFormExample {
  private readonly toast = inject(HlmToastService);
  protected readonly form = inject(FormBuilder).nonNullable.group({ name: ['Asha Rao', Validators.required], role: ['agent'] });
  protected save(dlg: { close(r?: unknown): void }) {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const name = this.form.getRawValue().name;
    dlg.close(this.form.getRawValue());
    this.toast.success('Profile updated', { description: `Requesters now see ${name}.` });
  }
}
