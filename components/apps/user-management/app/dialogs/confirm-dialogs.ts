import { ChangeDetectionStrategy, Component, ElementRef, Injector, ViewEncapsulation, afterNextRender, inject } from '@angular/core';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { FormBuilder, ReactiveFormsModule, Validators, type AbstractControl } from '@angular/forms';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmDialogImports } from '@ds/helm/dialog';
import { HlmFieldImports } from '@ds/helm/field';
import { HlmInputImports } from '@ds/helm/input';
import { WORKSPACE } from '../data/model';

export interface ConfirmData { names: string[] }
const subject = (names: string[]) => (names.length === 1 ? names[0] : `${names.length} people`);

@Component({
  selector: 'um-deactivate-dialog',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [HlmButtonImports, HlmDialogImports],
  template: `
    <hlm-dialog-content size="sm">
      <hlm-dialog-header>
        <h2 hlmDialogTitle>Deactivate {{ who }}?</h2>
        <p hlmDialogDescription>
          {{ data.names.length === 1 ? 'They' : 'Each of them' }} will lose access to {{ workspace }} right away and be signed out of every device.
          Their projects and files stay. You can reactivate {{ data.names.length === 1 ? 'them' : 'any of them' }} at any time.
        </p>
      </hlm-dialog-header>
      <hlm-dialog-footer>
        <button hlmBtn variant="secondary" brnDialogClose>Cancel</button>
        <button hlmBtn variant="danger" (click)="ref.close(true)">Deactivate</button>
      </hlm-dialog-footer>
    </hlm-dialog-content>
  `,
})
export class DeactivateDialog {
  protected readonly data = inject<ConfirmData>(DIALOG_DATA);
  protected readonly ref = inject<DialogRef<boolean>>(DialogRef);
  protected readonly who = subject(this.data.names);
  protected readonly workspace = WORKSPACE;
}

const WORD = 'DELETE';

@Component({
  selector: 'um-delete-dialog',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, HlmButtonImports, HlmDialogImports, HlmFieldImports, HlmInputImports],
  template: `
    <hlm-dialog-content size="sm">
      <form class="um-form" [formGroup]="form" (ngSubmit)="submit()" novalidate>
        <hlm-dialog-header>
          <h2 hlmDialogTitle>Delete {{ who }}?</h2>
          <p hlmDialogDescription>
            This permanently removes {{ data.names.length === 1 ? 'their account' : 'these accounts' }} and can't be undone.
            Projects they own move to you.
          </p>
        </hlm-dialog-header>
        <hlm-dialog-body>
          <hlm-field>
            <label hlmLabel>Type {{ word }} to confirm</label>
            <input hlmInput formControlName="confirm" autocomplete="off" spellcheck="false" />
            <hlm-error>
              @if (form.controls.confirm.hasError('required')) { Type {{ word }} to confirm. }
              @else { That doesn't match. Type {{ word }} in capital letters. }
            </hlm-error>
          </hlm-field>
        </hlm-dialog-body>
        <hlm-dialog-footer>
          <button hlmBtn variant="secondary" brnDialogClose>Cancel</button>
          <button hlmBtn variant="danger" type="submit">Delete {{ data.names.length === 1 ? 'user' : data.names.length + ' users' }}</button>
        </hlm-dialog-footer>
      </form>
    </hlm-dialog-content>
  `,
})
export class DeleteDialog {
  protected readonly data = inject<ConfirmData>(DIALOG_DATA);
  private readonly ref = inject<DialogRef<boolean>>(DialogRef);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly injector = inject(Injector);
  protected readonly who = subject(this.data.names);
  protected readonly word = WORD;
  protected readonly form = inject(FormBuilder).nonNullable.group({
    confirm: ['', [Validators.required, (c: AbstractControl<string>) => (!c.value || c.value.trim() === WORD ? null : { mismatch: true })]],
  });
  protected submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      afterNextRender(() => this.host.querySelector<HTMLElement>('input')?.focus(), { injector: this.injector });
      return;
    }
    this.ref.close(true);
  }
}

@Component({
  selector: 'um-discard-dialog',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [HlmButtonImports, HlmDialogImports],
  template: `
    <hlm-dialog-content size="sm">
      <hlm-dialog-header>
        <h2 hlmDialogTitle>Discard unsaved changes?</h2>
        <p hlmDialogDescription>The role and permission changes you made to {{ data.names[0] }} haven't been saved.</p>
      </hlm-dialog-header>
      <hlm-dialog-footer>
        <button hlmBtn variant="secondary" brnDialogClose>Keep editing</button>
        <button hlmBtn variant="danger" (click)="ref.close(true)">Discard changes</button>
      </hlm-dialog-footer>
    </hlm-dialog-content>
  `,
})
export class DiscardDialog {
  protected readonly data = inject<ConfirmData>(DIALOG_DATA);
  protected readonly ref = inject<DialogRef<boolean>>(DialogRef);
}
