import { useEffect, useMemo, useRef, useState } from 'react';
import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react';

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'] as const;
const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

function toISODate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function parseISODate(value: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  const date = new Date(year, month, day);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month ||
    date.getDate() !== day
  ) {
    return null;
  }
  return date;
}

interface DatePickerFieldProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  hasError?: boolean;
  inputClassName: string;
  onOpenChange?: (open: boolean) => void;
}

export function DatePickerField({
  id,
  value,
  onChange,
  hasError = false,
  inputClassName,
  onOpenChange,
}: DatePickerFieldProps) {
  const [open, setOpen] = useState(false);
  const todayISO = useMemo(() => toISODate(new Date()), []);
  const selectedDate = useMemo(() => parseISODate(value), [value]);

  const [viewDate, setViewDate] = useState(() => {
    const base = selectedDate ?? new Date();
    return new Date(base.getFullYear(), base.getMonth(), 1);
  });

  const containerRef = useRef<HTMLDivElement>(null);

  const setCalendarOpen = (next: boolean) => {
    setOpen(next);
    onOpenChange?.(next);
  };

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
        onOpenChange?.(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setOpen(false);
        onOpenChange?.(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown, true);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown, true);
    };
  }, [open, onOpenChange]);

  const handleToggle = () => {
    if (!open) {
      const base = parseISODate(value) ?? new Date();
      setViewDate(new Date(base.getFullYear(), base.getMonth(), 1));
    }
    setCalendarOpen(!open);
  };

  const handleSelectDay = (date: Date) => {
    onChange(toISODate(date));
    setCalendarOpen(false);
  };

  const shiftMonth = (delta: number) => {
    setViewDate((prev) => new Date(prev.getFullYear(), prev.getMonth() + delta, 1));
  };

  const days = useMemo(() => {
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    const firstWeekday = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells: Array<Date | null> = [];
    for (let i = 0; i < firstWeekday; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d));
    return cells;
  }, [viewDate]);

  return (
    <div ref={containerRef} className="relative">
      <div className="relative flex items-center">
        <input
          id={id}
          type="date"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`${inputClassName} enquiry-date-input pr-12 ${
            hasError ? 'border-red-400' : 'border-[var(--border-subtle)]'
          }`}
        />
        <button
          type="button"
          onClick={handleToggle}
          aria-label="Open calendar"
          aria-expanded={open}
          aria-controls={`${id}-calendar`}
          className="absolute right-0 inset-y-0 px-3.5 flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors cursor-pointer"
        >
          <Calendar className="w-4 h-4" />
        </button>
      </div>

      {open && (
        <div
          id={`${id}-calendar`}
          role="dialog"
          aria-label="Choose event date"
          className="absolute left-0 sm:left-auto sm:right-0 top-full mt-2 z-50 w-72 border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-4 shadow-2xl"
        >
          <div className="flex items-center justify-between mb-3">
            <button
              type="button"
              onClick={() => shiftMonth(-1)}
              aria-label="Previous month"
              className="w-8 h-8 flex items-center justify-center border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-lemon text-[10px] uppercase tracking-[0.16em] font-medium text-heading-premium">
              {MONTHS[viewDate.getMonth()]} {viewDate.getFullYear()}
            </span>
            <button
              type="button"
              onClick={() => shiftMonth(1)}
              aria-label="Next month"
              className="w-8 h-8 flex items-center justify-center border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 mb-1">
            {WEEKDAYS.map((day) => (
              <div
                key={day}
                className="text-center font-lemon text-[8.5px] uppercase tracking-[0.12em] text-[var(--text-muted)] py-1"
              >
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {days.map((date, idx) => {
              if (!date) return <div key={`empty-${idx}`} />;
              const iso = toISODate(date);
              const isSelected = iso === value;
              const isToday = iso === todayISO;
              return (
                <button
                  key={iso}
                  type="button"
                  onClick={() => handleSelectDay(date)}
                  aria-label={date.toDateString()}
                  aria-pressed={isSelected}
                  className={`h-8 text-xs transition-colors cursor-pointer border ${
                    isSelected
                      ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)] font-medium'
                      : isToday
                        ? 'border-[var(--accent)] text-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)]'
                        : 'border-transparent text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:text-[var(--accent)]'
                  }`}
                >
                  {date.getDate()}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between mt-3 pt-3 border-t border-[var(--border-subtle)]">
            <button
              type="button"
              onClick={() => handleSelectDay(new Date())}
              className="font-lemon text-[9.5px] uppercase tracking-[0.14em] text-[var(--accent-text)] hover:text-[var(--accent-hover)] transition-colors cursor-pointer"
            >
              Today
            </button>
            <button
              type="button"
              onClick={() => {
                onChange('');
                setCalendarOpen(false);
              }}
              className="font-lemon text-[9.5px] uppercase tracking-[0.14em] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              Clear
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
