'use client';

import { useState, useRef, useEffect, useId } from 'react';
import { cn } from '@/utils/cn';

const MONTHS = [
  'Januar', 'Februar', 'Mart', 'April', 'Maj', 'Jun',
  'Jul', 'Avgust', 'Septembar', 'Oktobar', 'Novembar', 'Decembar',
];
const MONTHS_SHORT = [
  'Jan', 'Feb', 'Mar', 'Apr', 'Maj', 'Jun',
  'Jul', 'Avg', 'Sep', 'Okt', 'Nov', 'Dec',
];
const WEEKDAYS = ['Po', 'Ut', 'Sr', 'Če', 'Pe', 'Su', 'Ne'];

type View = 'days' | 'months' | 'years';

const YEAR_RANGE = 12; // years shown per page

function toDisplay(iso: string): string {
  if (!iso) return '';
  const [y, m, d] = iso.split('-');
  return `${d}.${m}.${y}`;
}

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function firstWeekday(year: number, month: number) {
  return (new Date(year, month, 1).getDay() + 6) % 7;
}

interface DatePickerProps {
  label?: string;
  error?: string;
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}

export function DatePicker({
  label,
  error,
  value,
  onChange,
  onBlur,
  placeholder = 'Izaberite datum',
  disabled,
  className,
}: DatePickerProps) {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<View>('days');
  const containerRef = useRef<HTMLDivElement>(null);
  const uid = useId();

  const today = new Date();

  function parseDate(v?: string) {
    if (!v) return null;
    const d = new Date(v + 'T00:00:00');
    return isNaN(d.getTime()) ? null : d;
  }

  const parsed = parseDate(value);

  const [viewYear, setViewYear] = useState(parsed?.getFullYear() ?? today.getFullYear());
  const [viewMonth, setViewMonth] = useState(parsed?.getMonth() ?? today.getMonth());
  // For year grid paging: start of currently visible year block
  const [yearPageStart, setYearPageStart] = useState(
    Math.floor((parsed?.getFullYear() ?? today.getFullYear()) / YEAR_RANGE) * YEAR_RANGE
  );

  useEffect(() => {
    const p = parseDate(value);
    if (p) {
      setViewYear(p.getFullYear());
      setViewMonth(p.getMonth());
      setYearPageStart(Math.floor(p.getFullYear() / YEAR_RANGE) * YEAR_RANGE);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  // Reset to day view when closing
  useEffect(() => {
    if (!open) setView('days');
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function h(e: MouseEvent) {
      if (!containerRef.current?.contains(e.target as Node)) {
        setOpen(false);
        onBlur?.();
      }
    }
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, [open, onBlur]);

  useEffect(() => {
    if (!open) return;
    function h(e: KeyboardEvent) {
      if (e.key === 'Escape') { setOpen(false); onBlur?.(); }
    }
    document.addEventListener('keydown', h);
    return () => document.removeEventListener('keydown', h);
  }, [open, onBlur]);

  // ── Day view ──────────────────────────────────────────────
  function prevMonth() {
    if (viewMonth === 0) { setViewMonth(11); setViewYear((y) => y - 1); }
    else setViewMonth((m) => m - 1);
  }
  function nextMonth() {
    if (viewMonth === 11) { setViewMonth(0); setViewYear((y) => y + 1); }
    else setViewMonth((m) => m + 1);
  }
  function selectDay(day: number) {
    const iso = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    onChange?.(iso);
    setOpen(false);
    onBlur?.();
  }

  // ── Month view ────────────────────────────────────────────
  function selectMonth(m: number) {
    setViewMonth(m);
    setView('days');
  }

  // ── Year view ─────────────────────────────────────────────
  function selectYear(y: number) {
    setViewYear(y);
    setYearPageStart(Math.floor(y / YEAR_RANGE) * YEAR_RANGE);
    setView('months');
  }

  // ── Clear ─────────────────────────────────────────────────
  function clear(e: React.MouseEvent) {
    e.stopPropagation();
    onChange?.('');
    onBlur?.();
  }

  // ── Day grid data ─────────────────────────────────────────
  const daysInMonth = getDaysInMonth(viewYear, viewMonth);
  const offset = firstWeekday(viewYear, viewMonth);
  const cells: (number | null)[] = [
    ...Array<null>(offset).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  while (cells.length % 7 !== 0) cells.push(null);

  const selDay = parsed?.getDate();
  const isSelMonth = !!parsed && parsed.getFullYear() === viewYear && parsed.getMonth() === viewMonth;
  const isTodayMonth = today.getFullYear() === viewYear && today.getMonth() === viewMonth;

  // ── Year grid data ────────────────────────────────────────
  const years = Array.from({ length: YEAR_RANGE }, (_, i) => yearPageStart + i);

  return (
    <div className={cn('flex flex-col gap-1.5', className)} ref={containerRef}>
      {label && (
        <label htmlFor={uid} className="text-sm font-medium text-foreground">
          {label}
        </label>
      )}
      <div className="relative">
        {/* Trigger */}
        <button
          id={uid}
          type="button"
          disabled={disabled}
          onClick={() => !disabled && setOpen((p) => !p)}
          className={cn(
            'w-full flex items-center justify-between px-4 py-2.5 text-sm bg-card border rounded-xl outline-none transition-all duration-150 text-left',
            open
              ? 'border-primary ring-2 ring-primary/20'
              : error
              ? 'border-rose/60'
              : 'border-border hover:border-primary/50',
            disabled && 'opacity-50 cursor-not-allowed',
            !value && 'text-muted'
          )}
        >
          <span className="flex items-center gap-2">
            <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-muted shrink-0" aria-hidden="true">
              <path fillRule="evenodd" d="M5.75 2a.75.75 0 01.75.75V4h7V2.75a.75.75 0 011.5 0V4h.25A2.75 2.75 0 0118 6.75v8.5A2.75 2.75 0 0115.25 18H4.75A2.75 2.75 0 012 15.25v-8.5A2.75 2.75 0 014.75 4H5V2.75A.75.75 0 015.75 2zm-1 5.5c-.69 0-1.25.56-1.25 1.25v6.5c0 .69.56 1.25 1.25 1.25h10.5c.69 0 1.25-.56 1.25-1.25v-6.5c0-.69-.56-1.25-1.25-1.25H4.75z" clipRule="evenodd" />
            </svg>
            {value ? toDisplay(value) : placeholder}
          </span>
          <div className="flex items-center gap-1 shrink-0 ml-2">
            {value && (
              <span
                onClick={clear}
                role="button"
                tabIndex={0}
                className="p-0.5 rounded text-muted hover:text-rose transition-colors"
              >
                <svg viewBox="0 0 16 16" fill="currentColor" className="w-3.5 h-3.5" aria-hidden="true">
                  <path d="M5.28 4.22a.75.75 0 00-1.06 1.06L6.94 8l-2.72 2.72a.75.75 0 101.06 1.06L8 9.06l2.72 2.72a.75.75 0 101.06-1.06L9.06 8l2.72-2.72a.75.75 0 00-1.06-1.06L8 6.94 5.28 4.22z" />
                </svg>
              </span>
            )}
            <svg
              viewBox="0 0 20 20"
              fill="currentColor"
              className={cn('w-4 h-4 text-muted transition-transform duration-200', open && 'rotate-180')}
              aria-hidden="true"
            >
              <path fillRule="evenodd" d="M5.22 8.22a.75.75 0 011.06 0L10 11.94l3.72-3.72a.75.75 0 111.06 1.06l-4.25 4.25a.75.75 0 01-1.06 0L5.22 9.28a.75.75 0 010-1.06z" clipRule="evenodd" />
            </svg>
          </div>
        </button>

        {open && (
          <div className="absolute z-50 mt-1.5 bg-card border border-border rounded-2xl shadow-xl overflow-hidden" style={{ width: '17rem' }}>

            {/* ── DAY VIEW ───────────────────────────────────── */}
            {view === 'days' && (
              <>
                <div className="flex items-center justify-between px-3 py-2.5 border-b border-border">
                  <button
                    type="button"
                    onClick={prevMonth}
                    className="p-1.5 rounded-lg text-muted hover:text-foreground hover:bg-background transition-colors"
                    aria-label="Prethodni mesec"
                  >
                    <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                      <path fillRule="evenodd" d="M11.78 5.22a.75.75 0 010 1.06L8.06 10l3.72 3.72a.75.75 0 11-1.06 1.06l-4.25-4.25a.75.75 0 010-1.06l4.25-4.25a.75.75 0 011.06 0z" clipRule="evenodd" />
                    </svg>
                  </button>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setView('months')}
                      className="px-2 py-1 rounded-lg text-sm font-semibold text-foreground hover:bg-background transition-colors"
                    >
                      {MONTHS[viewMonth]}
                    </button>
                    <button
                      type="button"
                      onClick={() => setView('years')}
                      className="px-2 py-1 rounded-lg text-sm font-semibold text-primary hover:bg-primary/10 transition-colors"
                    >
                      {viewYear}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={nextMonth}
                    className="p-1.5 rounded-lg text-muted hover:text-foreground hover:bg-background transition-colors"
                    aria-label="Sledeći mesec"
                  >
                    <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                      <path fillRule="evenodd" d="M8.22 5.22a.75.75 0 011.06 0l4.25 4.25a.75.75 0 010 1.06l-4.25 4.25a.75.75 0 01-1.06-1.06L11.94 10 8.22 6.28a.75.75 0 010-1.06z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>

                <div className="grid grid-cols-7 px-3 pt-2">
                  {WEEKDAYS.map((d) => (
                    <div key={d} className="text-center text-xs font-semibold text-muted py-1">
                      {d}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-7 px-3 pb-3 gap-y-1">
                  {cells.map((day, idx) => {
                    if (day === null) return <div key={idx} />;
                    const isToday = isTodayMonth && day === today.getDate();
                    const isSelected = isSelMonth && day === selDay;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => selectDay(day)}
                        className={cn(
                          'aspect-square w-full rounded-lg text-xs font-medium transition-colors leading-none flex items-center justify-center',
                          isSelected
                            ? 'bg-primary text-white shadow-sm'
                            : isToday
                            ? 'border-2 border-primary text-primary'
                            : 'text-foreground hover:bg-background'
                        )}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>
              </>
            )}

            {/* ── MONTH VIEW ─────────────────────────────────── */}
            {view === 'months' && (
              <>
                <div className="flex items-center justify-between px-3 py-2.5 border-b border-border">
                  <button
                    type="button"
                    onClick={() => setViewYear((y) => y - 1)}
                    className="p-1.5 rounded-lg text-muted hover:text-foreground hover:bg-background transition-colors"
                    aria-label="Prethodna godina"
                  >
                    <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                      <path fillRule="evenodd" d="M11.78 5.22a.75.75 0 010 1.06L8.06 10l3.72 3.72a.75.75 0 11-1.06 1.06l-4.25-4.25a.75.75 0 010-1.06l4.25-4.25a.75.75 0 011.06 0z" clipRule="evenodd" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={() => setView('years')}
                    className="px-2 py-1 rounded-lg text-sm font-semibold text-primary hover:bg-primary/10 transition-colors"
                  >
                    {viewYear}
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewYear((y) => y + 1)}
                    className="p-1.5 rounded-lg text-muted hover:text-foreground hover:bg-background transition-colors"
                    aria-label="Sledeća godina"
                  >
                    <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                      <path fillRule="evenodd" d="M8.22 5.22a.75.75 0 011.06 0l4.25 4.25a.75.75 0 010 1.06l-4.25 4.25a.75.75 0 01-1.06-1.06L11.94 10 8.22 6.28a.75.75 0 010-1.06z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-1.5 p-3">
                  {MONTHS_SHORT.map((name, idx) => {
                    const isSelected = parsed?.getFullYear() === viewYear && parsed?.getMonth() === idx;
                    const isCurrent = today.getFullYear() === viewYear && today.getMonth() === idx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => selectMonth(idx)}
                        className={cn(
                          'py-2 rounded-lg text-sm font-medium transition-colors',
                          isSelected
                            ? 'bg-primary text-white shadow-sm'
                            : isCurrent
                            ? 'border-2 border-primary text-primary'
                            : 'text-foreground hover:bg-background'
                        )}
                      >
                        {name}
                      </button>
                    );
                  })}
                </div>
              </>
            )}

            {/* ── YEAR VIEW ──────────────────────────────────── */}
            {view === 'years' && (
              <>
                <div className="flex items-center justify-between px-3 py-2.5 border-b border-border">
                  <button
                    type="button"
                    onClick={() => setYearPageStart((s) => s - YEAR_RANGE)}
                    className="p-1.5 rounded-lg text-muted hover:text-foreground hover:bg-background transition-colors"
                    aria-label="Prethodne godine"
                  >
                    <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                      <path fillRule="evenodd" d="M11.78 5.22a.75.75 0 010 1.06L8.06 10l3.72 3.72a.75.75 0 11-1.06 1.06l-4.25-4.25a.75.75 0 010-1.06l4.25-4.25a.75.75 0 011.06 0z" clipRule="evenodd" />
                    </svg>
                  </button>
                  <span className="text-sm font-semibold text-foreground">
                    {yearPageStart} – {yearPageStart + YEAR_RANGE - 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => setYearPageStart((s) => s + YEAR_RANGE)}
                    className="p-1.5 rounded-lg text-muted hover:text-foreground hover:bg-background transition-colors"
                    aria-label="Sledeće godine"
                  >
                    <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                      <path fillRule="evenodd" d="M8.22 5.22a.75.75 0 011.06 0l4.25 4.25a.75.75 0 010 1.06l-4.25 4.25a.75.75 0 01-1.06-1.06L11.94 10 8.22 6.28a.75.75 0 010-1.06z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-1.5 p-3">
                  {years.map((y) => {
                    const isSelected = parsed?.getFullYear() === y;
                    const isCurrent = today.getFullYear() === y;
                    return (
                      <button
                        key={y}
                        type="button"
                        onClick={() => selectYear(y)}
                        className={cn(
                          'py-2 rounded-lg text-sm font-medium transition-colors',
                          isSelected
                            ? 'bg-primary text-white shadow-sm'
                            : isCurrent
                            ? 'border-2 border-primary text-primary'
                            : 'text-foreground hover:bg-background'
                        )}
                      >
                        {y}
                      </button>
                    );
                  })}
                </div>
              </>
            )}

          </div>
        )}
      </div>
      {error && <p className="text-xs text-rose">{error}</p>}
    </div>
  );
}
