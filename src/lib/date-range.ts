import type { Role } from '@/types';

/**
 * Converts date string (MM/YYYY) to comparable number
 * Validates date format before conversion
 */
const toComparable = (date: string): number | null => {
  // Validate date format (MM/YYYY)
  const dateRegex = /^(0[1-9]|1[0-2])\/\d{4}$/;
  if (!dateRegex.test(date.trim())) {
    return null;
  }

  const [mm, yyyy] = date.split('/');
  const month = Number(mm);
  const year = Number(yyyy);

  // Additional validation for month range
  if (month < 1 || month > 12) {
    return null;
  }

  // Validate year is reasonable (1900-2100)
  if (year < 1900 || year > 2100) {
    return null;
  }

  return year * 100 + month;
};

export interface DateRange {
  startLabel: string;
  endLabel: string;
}

/**
 * Computes the overall date range for a company from its roles:
 * earliest start date and latest end date ("Present" if any role is current)
 */
export const computeDateRange = (roles: Role[]): DateRange => {
  const hasPresent = roles.some((r) => !r.endDate || r.endDate.trim() === '');

  const earliestStart = roles.reduce(
    (acc, r) => {
      const val = toComparable(r.startDate);
      if (val === null) return acc;
      return acc === null || val < acc.val ? { val, str: r.startDate } : acc;
    },
    null as { val: number; str: string } | null
  );

  const latestEnd = roles.reduce(
    (acc, r) => {
      if (!r.endDate || r.endDate.trim() === '') return acc;
      const val = toComparable(r.endDate);
      if (val === null) return acc;
      return acc === null || val > acc.val ? { val, str: r.endDate } : acc;
    },
    null as { val: number; str: string } | null
  );

  return {
    startLabel: earliestStart?.str ?? '',
    endLabel: hasPresent ? 'Present' : latestEnd?.str ?? '',
  };
};
