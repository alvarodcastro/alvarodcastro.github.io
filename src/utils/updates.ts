import type { AcademicUpdate } from '@/data/updates';

const EXACT_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const DATE_PATTERN = /^\d{4}(-\d{2}(-\d{2})?)?$/;

/** Multi-day updates sort by their start `date`; ties are broken by title. */
export function sortUpdates(updates: AcademicUpdate[]): AcademicUpdate[] {
  return [...updates].sort(
    (a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title)
  );
}

export function hasExactUpdateDate(date: string): boolean {
  return EXACT_DATE_PATTERN.test(date);
}

function isRealDate(value: string): boolean {
  if (!EXACT_DATE_PATTERN.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day
  );
}

/**
 * Build-time check for the update list. Throws a descriptive error when a `date` is malformed,
 * or when an `endDate` is malformed, set without a full start `date`, or not after `date`.
 */
export function validateUpdates<T extends AcademicUpdate[]>(updates: T): T {
  for (const update of updates) {
    const where = `Update "${update.slug}"`;

    if (!DATE_PATTERN.test(update.date)) {
      throw new Error(`${where}: date "${update.date}" must be YYYY, YYYY-MM or YYYY-MM-DD.`);
    }

    if (update.endDate === undefined) continue;

    if (!isRealDate(update.endDate)) {
      throw new Error(
        `${where}: endDate "${update.endDate}" must be a valid ISO date in the form YYYY-MM-DD.`
      );
    }
    if (!isRealDate(update.date)) {
      throw new Error(
        `${where}: endDate is only allowed when date is a full YYYY-MM-DD date (got "${update.date}").`
      );
    }
    if (update.endDate <= update.date) {
      throw new Error(
        `${where}: endDate "${update.endDate}" must be later than date "${update.date}".`
      );
    }
  }

  return updates;
}

function toUtcDate(value: string): Date {
  const [year, month, day] = value.split('-').map(Number);
  return new Date(Date.UTC(year, (month ?? 1) - 1, day ?? 1));
}

export function formatUpdateDate(value: string): string {
  const [, month, day] = value.split('-').map(Number);
  const options: Intl.DateTimeFormatOptions = day
    ? { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }
    : month
      ? { month: 'short', year: 'numeric', timeZone: 'UTC' }
      : { year: 'numeric', timeZone: 'UTC' };

  return new Intl.DateTimeFormat('en-GB', options).format(toUtcDate(value));
}

export type MonthStyle = 'short' | 'long';

/**
 * Splits a date range into a start part, a separator and an end part, so markup can wrap each
 * side in its own <time>. Ranges are compact en-GB with an en dash:
 * "9–13 Jun 2025", "29 Nov – 2 Dec 2025", "30 Dec 2025 – 2 Jan 2026".
 */
export function getUpdateDateRangeParts(
  start: string,
  end: string,
  monthStyle: MonthStyle = 'short'
): [string, string, string] {
  const startDate = toUtcDate(start);
  const endDate = toUtcDate(end);
  const part = (date: Date, options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat('en-GB', { ...options, timeZone: 'UTC' }).format(date);
  const full = (date: Date) => part(date, { day: 'numeric', month: monthStyle, year: 'numeric' });

  if (startDate.getUTCFullYear() !== endDate.getUTCFullYear()) {
    return [full(startDate), ' – ', full(endDate)];
  }
  if (startDate.getUTCMonth() !== endDate.getUTCMonth()) {
    return [part(startDate, { day: 'numeric', month: monthStyle }), ' – ', full(endDate)];
  }
  return [part(startDate, { day: 'numeric' }), '–', full(endDate)];
}

export function formatUpdateDateRange(
  start: string,
  end: string,
  monthStyle: MonthStyle = 'short'
): string {
  return getUpdateDateRangeParts(start, end, monthStyle).join('');
}

/**
 * Short date or range without the year, for lists that already show the month and year:
 * "25 Nov", "9–13 Jun", "28 Jun – 3 Jul". Ranges across years keep their years.
 * A month-only date gives the month ("Jun").
 */
export function formatUpdateDateShort(start: string, end?: string): string {
  const format = (value: string, options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat('en-GB', { ...options, timeZone: 'UTC' }).format(toUtcDate(value));

  if (!hasExactUpdateDate(start)) return format(start, { month: 'short' });
  if (!end) return format(start, { day: 'numeric', month: 'short' });
  if (start.slice(0, 4) !== end.slice(0, 4)) return formatUpdateDateRange(start, end);
  if (start.slice(0, 7) !== end.slice(0, 7)) {
    return `${format(start, { day: 'numeric', month: 'short' })} – ${format(end, {
      day: 'numeric',
      month: 'short',
    })}`;
  }
  return `${format(start, { day: 'numeric' })}–${format(end, { day: 'numeric', month: 'short' })}`;
}

export interface MonthlyUpdateCounts {
  /** All updates whose start date falls in the year, including year-only dates. */
  total: number;
  /** Updates starting in each month, January first. Year-only updates count in no month. */
  months: number[];
}

/**
 * Counts updates for one year by start month. A multi-day update counts once, in the month of
 * its start `date`. Shared by the /updates/ page and the calendar.
 */
export function getMonthlyUpdateCounts(
  updates: Pick<AcademicUpdate, 'date'>[],
  year: string | number
): MonthlyUpdateCounts {
  const prefix = String(year);
  const months = Array.from({ length: 12 }, () => 0);
  let total = 0;

  for (const { date } of updates) {
    if (date.slice(0, 4) !== prefix) continue;
    total += 1;
    const month = Number(date.slice(5, 7));
    if (month >= 1 && month <= 12) months[month - 1] += 1;
  }

  return { total, months };
}

/** Intensity level (0–4) of a month chip: 0 is no updates, 4 is four or more. */
export function getUpdateActivityLevel(count: number): 0 | 1 | 2 | 3 | 4 {
  return Math.max(0, Math.min(4, Math.floor(count))) as 0 | 1 | 2 | 3 | 4;
}

/** Calendar opens on the month of the latest update's start date. */
export function getInitialCalendarMonth(updates: AcademicUpdate[]): string {
  const latestWithMonth = sortUpdates(updates).find((update) => /^\d{4}-\d{2}/.test(update.date));
  return latestWithMonth?.date.slice(0, 7) ?? new Date().toISOString().slice(0, 7);
}
