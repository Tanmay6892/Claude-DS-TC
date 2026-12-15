import { ChangeDetectionStrategy, Component, ElementRef, Injector, ViewEncapsulation, afterNextRender, inject } from '@angular/core';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmDialogImports } from '@ds/helm/dialog';
import { HlmFieldImports } from '@ds/helm/field';
import { HlmInputImports } from '@ds/helm/input';
import { HlmSelectImports } from '@ds/helm/select';
import { TEAMS, type User } from '../data/model';

export type DetailsPatch = Pick<User, 'name' | 'title' | 'team' | 'phone' | 'location'>;

@Component({
  selector: 'um-edit-details-dialog',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, HlmButtonImports, HlmDialogImports, HlmFieldImports, HlmInputImports, HlmSelectImports],
  template: `
    <hlm-dialog-content size="md">
      <form class="um-form" [formGroup]="form" (ngSubmit)="submit()" novalidate>
        <hlm-dialog-header>
          <h2 hlmDialogTitle>Edit details</h2>
          <p hlmDialogDescription>Shown on {{ data.name.split(' ')[0] }}'s profile and wherever they're mentioned.</p>
        </hlm-dialog-header>
        <hlm-dialog-body>
          <div class="um-form__fields">
            <hlm-field>
              <label hlmLabel>Full name</label>
              <input hlmInput formControlName="name" autocomplete="off" />
              <hlm-error>Enter a name.</hlm-error>
            </hlm-field>
            <div class="um-form__row">
              <hlm-field>
                <label hlmLabel>Job title</label>
                <input hlmInput formControlName="title" />
              </hlm-field>
              <hlm-field>
                <label hlmLabel>Team</label>
                <hlm-select formControlName="team">
                  @for (t of teams; track t) { <hlm-option [value]="t">{{ t }}</hlm-option> }
                </hlm-select>
              </hlm-field>
            </div>
            <div class="um-form__row">
              <hlm-field>
                <label hlmLabel>Phone (optional)</label>
                <input hlmInput type="tel" inputmode="tel" formControlName="phone" placeholder="+91 98765 43210" />
                <hlm-error>Enter a phone number with country code, like +91 98765 43210.</hlm-error>
              </hlm-field>
              <hlm-field>
                <label hlmLabel>Location (optional)</label>
                <input hlmInput formControlName="location" placeholder="City, country" />
              </hlm-field>
            </div>
          </div>
        </hlm-dialog-body>
        <hlm-dialog-footer>
          <button hlmBtn variant="secondary" brnDialogClose>Cancel</button>
          <button hlmBtn type="submit">Save changes</button>
        </hlm-dialog-footer>
      </form>
    </hlm-dialog-content>
  `,
})
export class EditDetailsDialog {
  protected readonly data = inject<User>(DIALOG_DATA);
  private readonly ref = inject<DialogRef<DetailsPatch>>(DialogRef);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly injector = inject(Injector);
  protected readonly teams = TEAMS;
  protected readonly form = inject(FormBuilder).nonNullable.group({
    name: [this.data.name, [Validators.required, Validators.pattern(/\S/)]],
    title: [this.data.title],
    team: [this.data.team],
    phone: [this.data.phone, Validators.pattern(/^\+\d[\d\s-]{6,}$/)],
    location: [this.data.location],
  });
  protected submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      afterNextRender(() => this.host.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(), { injector: this.injector });
      return;
    }
    const v = this.form.getRawValue();
    this.ref.close({ ...v, name: v.name.trim() });
  }
}
