import { ChangeDetectionStrategy, Component, ElementRef, Injector, ViewEncapsulation, afterNextRender, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { DialogRef } from '@angular/cdk/dialog';
import { type AbstractControl, FormBuilder, ReactiveFormsModule, type ValidationErrors, Validators } from '@angular/forms';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmDialogImports } from '@ds/helm/dialog';
import { HlmFieldImports } from '@ds/helm/field';
import { HlmSelectImports } from '@ds/helm/select';
import { HlmTextareaImports } from '@ds/helm/textarea';
import { ASSIGNABLE_ROLES, type RoleId, TEAMS, WORKSPACE } from '../data/model';
import { UsersStore } from '../data/users.store';

export interface InviteResult { emails: string[]; role: RoleId; team: string }

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX = 20;
export const splitEmails = (v: string) => [...new Set(v.split(/[\s,;]+/).map((e) => e.trim().toLowerCase()).filter(Boolean))];

@Component({
  selector: 'um-invite-dialog',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, HlmButtonImports, HlmDialogImports, HlmFieldImports, HlmSelectImports, HlmTextareaImports],
  template: `
    <hlm-dialog-content size="md">
      <form class="um-form" [formGroup]="form" (ngSubmit)="submit()" novalidate>
        <hlm-dialog-header>
          <h2 hlmDialogTitle>Invite people to {{ workspace }}</h2>
          <p hlmDialogDescription>They'll get an email with a link to join. Invitations expire after 7 days.</p>
        </hlm-dialog-header>
        <hlm-dialog-body>
          <div class="um-form__fields">
            <hlm-field>
              <label hlmLabel>Email addresses</label>
              <textarea hlmTextarea formControlName="emails" rows="3" placeholder="name@lumenlabs.io, another@lumenlabs.io"></textarea>
              <hlm-hint>{{ hint() }}</hlm-hint>
              <hlm-error>
                @if (form.controls.emails.hasError('required')) { Enter at least one email address. }
                @else if (form.controls.emails.hasError('invalid')) { Check {{ form.controls.emails.getError('invalid').join(', ') }}. Use the format name@company.com. }
                @else if (form.controls.emails.hasError('taken')) { {{ form.controls.emails.getError('taken').join(', ') }} {{ form.controls.emails.getError('taken').length > 1 ? 'are' : 'is' }} already in the workspace. }
                @else if (form.controls.emails.hasError('tooMany')) { Invite up to {{ max }} people at a time. }
              </hlm-error>
            </hlm-field>
            <div class="um-form__row">
              <hlm-field>
                <label hlmLabel>Role</label>
                <hlm-select formControlName="role">
                  @for (r of roles; track r.id) { <hlm-option [value]="r.id">{{ r.name }}</hlm-option> }
                </hlm-select>
                <hlm-hint>{{ roleHint() }}</hlm-hint>
              </hlm-field>
              <hlm-field>
                <label hlmLabel>Team</label>
                <hlm-select formControlName="team" placeholder="Choose a team">
                  @for (t of teams; track t) { <hlm-option [value]="t">{{ t }}</hlm-option> }
                </hlm-select>
                <hlm-error>Choose a team.</hlm-error>
              </hlm-field>
            </div>
            <hlm-field>
              <label hlmLabel>Personal message (optional)</label>
              <textarea hlmTextarea formControlName="message" rows="2" maxlength="280"></textarea>
              <hlm-hint>{{ form.controls.message.value.length }} of 280 characters</hlm-hint>
            </hlm-field>
          </div>
        </hlm-dialog-body>
        <hlm-dialog-footer>
          <button hlmBtn variant="secondary" brnDialogClose>Cancel</button>
          <button hlmBtn type="submit" [loading]="sending()" loadingLabel="Sending invitations">{{ submitLabel() }}</button>
        </hlm-dialog-footer>
      </form>
    </hlm-dialog-content>
  `,
})
export class InviteDialog {
  private readonly store = inject(UsersStore);
  private readonly ref = inject<DialogRef<InviteResult>>(DialogRef);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly injector = inject(Injector);
  protected readonly workspace = WORKSPACE;
  protected readonly roles = ASSIGNABLE_ROLES;
  protected readonly teams = TEAMS;
  protected readonly max = MAX;
  protected readonly sending = signal(false);

  private readonly validateEmails = (c: AbstractControl<string>): ValidationErrors | null => {
    const list = splitEmails(c.value ?? '');
    if (!list.length) return null;
    const invalid = list.filter((e) => !EMAIL.test(e));
    if (invalid.length) return { invalid };
    const taken = list.filter((e) => this.store.emailTaken(e));
    if (taken.length) return { taken };
    return list.length > MAX ? { tooMany: true } : null;
  };

  protected readonly form = inject(FormBuilder).nonNullable.group({
    emails: ['', [Validators.required, this.validateEmails]],
    role: ['member' as RoleId],
    team: ['', Validators.required],
    message: [''],
  });

  private readonly value = toSignal(this.form.valueChanges, { initialValue: this.form.getRawValue() });
  private readonly count = computed(() => splitEmails(this.value().emails ?? '').length);
  protected readonly hint = computed(() => {
    const n = this.count();
    return n ? `${n} ${n === 1 ? 'person' : 'people'} will be invited.` : 'Separate addresses with commas or new lines.';
  });
  protected readonly roleHint = computed(() => ASSIGNABLE_ROLES.find((r) => r.id === this.value().role)?.description ?? '');
  protected readonly submitLabel = computed(() => (this.count() > 1 ? `Send ${this.count()} invitations` : 'Send invitation'));

  protected submit() {
    if (this.sending()) return;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      afterNextRender(() => this.host.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(), { injector: this.injector });
      return;
    }
    this.sending.set(true);
    const v = this.form.getRawValue();
    setTimeout(() => this.ref.close({ emails: splitEmails(v.emails), role: v.role, team: v.team }), 600);
  }
}
