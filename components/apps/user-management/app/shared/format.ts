// Small formatting helpers shared by the pages.
import { Pipe, type PipeTransform } from '@angular/core';
import { phArrowClockwise, phCheckCircle, phClockCounterClockwise, phEnvelopeSimple, phKey, phPencilSimple, phProhibit, phShieldCheck, phSignIn, phUserCheck, phUserGear, phUserPlus, type IconDef } from '@ds/helm/icon';
import type { ActivityKind } from '../data/model';
import type { TimelineVariant } from '@ds/helm/timeline';

const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
const abs = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
const absTime = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' });

export function relativeTime(at: number | null, now = Date.now()): string {
  if (at === null) return 'Never';
  const s = Math.round((at - now) / 1000);
  const a = Math.abs(s);
  if (a < 60) return 'Just now';
  if (a < 3600) return rtf.format(Math.round(s / 60), 'minute');
  if (a < 86400) return rtf.format(Math.round(s / 3600), 'hour');
  if (a < 86400 * 30) return rtf.format(Math.round(s / 86400), 'day');
  return abs.format(at);
}

@Pipe({ name: 'ago' })
export class AgoPipe implements PipeTransform { transform(at: number | null) { return relativeTime(at); } }

@Pipe({ name: 'day' })
export class DayPipe implements PipeTransform { transform(at: number | null) { return at === null ? 'Not yet' : abs.format(at); } }

@Pipe({ name: 'stamp' })
export class StampPipe implements PipeTransform { transform(at: number) { return absTime.format(at); } }

@Pipe({ name: 'iso' })
export class IsoPipe implements PipeTransform { transform(at: number | null) { return at === null ? '' : new Date(at).toISOString(); } }

export const ACTIVITY_ICON: Record<ActivityKind, IconDef> = {
  'sign-in': phSignIn, invited: phEnvelopeSimple, joined: phUserPlus, role: phUserGear, permissions: phShieldCheck,
  profile: phPencilSimple, deactivated: phProhibit, reactivated: phUserCheck, mfa: phKey, password: phArrowClockwise,
  'invite-resent': phClockCounterClockwise,
};
export const ACTIVITY_VARIANT: Partial<Record<ActivityKind, TimelineVariant>> = {
  joined: 'success', reactivated: 'success', deactivated: 'danger', role: 'info', permissions: 'info', mfa: 'success', invited: 'info',
};
export const okIcon = phCheckCircle;
