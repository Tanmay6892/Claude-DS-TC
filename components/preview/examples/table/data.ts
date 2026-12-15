// Sample data shared by the table examples (not a component).
export interface Ticket { id: number; subject: string; requester: string; status: 'New' | 'Open' | 'Pending' | 'Solved'; priority: 'Low' | 'Normal' | 'High' | 'Urgent'; updated: Date; replies: number; }
const d = (s: string) => new Date(s);
export const TICKETS: Ticket[] = [
  { id: 4521, subject: 'Export button does nothing on Safari', requester: 'Asha Rao', status: 'Open', priority: 'High', updated: d('2026-12-15T09:12'), replies: 4 },
  { id: 4522, subject: 'Invoice shows the wrong GST number', requester: 'Vikram Shah', status: 'Pending', priority: 'Normal', updated: d('2026-12-15T08:40'), replies: 2 },
  { id: 4523, subject: 'Cannot reset password from mobile', requester: 'Mei Lin', status: 'New', priority: 'Urgent', updated: d('2026-12-15T08:05'), replies: 0 },
  { id: 4524, subject: 'Add a second admin to our account', requester: 'Jonas Weber', status: 'Solved', priority: 'Low', updated: d('2026-12-14T17:22'), replies: 6 },
  { id: 4525, subject: 'Webhook retries are not logged', requester: 'Priya Nair', status: 'Open', priority: 'Normal', updated: d('2026-12-14T15:10'), replies: 11 },
  { id: 4526, subject: 'Request for data processing agreement', requester: 'Carlos Ruiz', status: 'Pending', priority: 'Low', updated: d('2026-12-14T11:47'), replies: 1 },
  { id: 4527, subject: 'Chat widget overlaps the cookie banner', requester: 'Fatima Khan', status: 'Open', priority: 'High', updated: d('2026-12-13T19:30'), replies: 3 },
  { id: 4528, subject: 'SLA timer paused after reopening', requester: 'Tom Becker', status: 'New', priority: 'Normal', updated: d('2026-12-13T10:02'), replies: 0 },
];
export const STATUS_BADGE = { New: 'info', Open: 'danger', Pending: 'warning', Solved: 'success' } as const;
