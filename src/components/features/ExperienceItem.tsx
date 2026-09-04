import { memo, useMemo } from 'react';
import type { Experience } from '@/types';
import { MapPin, Calendar } from 'lucide-react';

interface ExperienceItemProps {
  data: Experience;
  index: number;
  isLast: boolean;
}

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

export const ExperienceItem = memo(
  ({ data, index, isLast }: ExperienceItemProps) => {
    // Memoize date calculations to prevent unnecessary recalculations
    const dateRange = useMemo(() => {
      const hasPresent = data.roles.some(
        (r) => !r.endDate || r.endDate.trim() === ''
      );

      const earliestStart = data.roles.reduce(
        (acc, r) => {
          const val = toComparable(r.startDate);
          if (val === null) return acc;
          return acc === null || val < acc.val
            ? { val, str: r.startDate }
            : acc;
        },
        null as { val: number; str: string } | null
      );

      const latestEnd = data.roles.reduce(
        (acc, r) => {
          if (!r.endDate || r.endDate.trim() === '') return acc;
          const val = toComparable(r.endDate);
          if (val === null) return acc;
          return acc === null || val > acc.val
            ? { val, str: r.endDate }
            : acc;
        },
        null as { val: number; str: string } | null
      );

      return {
        startLabel: earliestStart?.str ?? '',
        endLabel: hasPresent ? 'Present' : latestEnd?.str ?? '',
      };
    }, [data.roles]);

    return (
      <div
        className={`relative pl-8 sm:pl-10 ${isLast ? '' : 'pb-14'}`}
        style={{ animationDelay: `${index * 100}ms` }}
      >
        {/* Timeline Dot */}
        <span
          className="absolute -left-[5px] top-2 h-[9px] w-[9px] rounded-full bg-accent shadow-[0_0_12px_rgba(205,255,80,0.55)]"
          aria-hidden="true"
        />

        {/* Date Range */}
        <div className="flex items-center gap-2 font-mono text-xs text-zinc-500">
          <Calendar className="h-3 w-3" aria-hidden="true" />
          <time dateTime={`${dateRange.startLabel}-${dateRange.endLabel}`}>
            {dateRange.startLabel} — {dateRange.endLabel}
          </time>
        </div>

        {/* Company */}
        <h3 className="mt-3 text-2xl font-bold tracking-tight text-paper sm:text-3xl">
          {data.company}
        </h3>

        {/* Roles */}
        <div className="mt-4 space-y-4">
          {data.roles.map((role, rIdx) => (
            <div key={rIdx}>
              <h4 className="text-base font-medium text-accent">
                {role.role}
              </h4>
              <div className="mt-1 flex items-center gap-1.5 text-sm text-zinc-500">
                <MapPin className="h-3 w-3" aria-hidden="true" />
                <span>{role.location}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
);

ExperienceItem.displayName = 'ExperienceItem';
