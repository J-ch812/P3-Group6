export const SLOT_FIRST_MINUTE = 8 * 60;
export const SLOT_LENGTH = 30;
export const SLOT_ROWS = 16;

export function toMinutes(time: string): number {
  const hhmm = time.length > 5 ? time.substring(11, 16) : time;
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

// Row (0-7) an activity belongs to. 09:00 -> row 0, 11:15 -> row 1, 14:15 -> row 3
export function rowIndexFor(startTime: string): number {
  const row = Math.floor((toMinutes(startTime) - SLOT_FIRST_MINUTE) / SLOT_LENGTH);
  return Math.min(Math.max(row, 0), SLOT_ROWS - 1);
}

export function mondayOf(date: string): string {
  const d = new Date(`${date.substring(0, 10)}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
  return d.toISOString().substring(0, 10);
}

export function dayIndexFor(activityDate: string, monday: string): number {
  const a = new Date(`${activityDate.substring(0, 10)}T00:00:00Z`).getTime();
  const m = new Date(`${monday.substring(0, 10)}T00:00:00Z`).getTime();
  return Math.round((a - m) / 86400000);
}
