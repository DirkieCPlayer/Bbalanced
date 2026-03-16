import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  isAvailableDay,
  getBookedSlots,
  getBlockedSlots,
  generateTimeSlots,
  OPENING_HOURS,
  MONTHS_NL,
  DAYS_NL_SHORT,
} from '../../lib/booking';

interface BookingCalendarProps {
  durationMinutes: number;
  onSelectSlot: (date: Date, slot: string, location: string) => void;
}

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number) {
  const day = new Date(year, month, 1).getDay();
  return (day + 6) % 7;
}

export default function BookingCalendar({ durationMinutes, onSelectSlot }: BookingCalendarProps) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [bookedSlots, setBookedSlots] = useState<string[]>([]);
  const [blockedSlots, setBlockedSlots] = useState<string[]>([]);
  const [availableSlots, setAvailableSlots] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  const loadSlots = useCallback(async (date: Date) => {
    setLoading(true);
    const dateStr = date.toISOString().split('T')[0];
    const [booked, blocked] = await Promise.all([
      getBookedSlots(dateStr),
      getBlockedSlots(dateStr),
    ]);
    setBookedSlots(booked);
    setBlockedSlots(blocked);

    const dayOfWeek = date.getDay();
    const hours = OPENING_HOURS[dayOfWeek];
    if (hours) {
      const all = generateTimeSlots(hours.open, hours.close, durationMinutes);
      const busy = new Set([...booked, ...blocked]);
      setAvailableSlots(all.filter((s) => !busy.has(s)));
    } else {
      setAvailableSlots([]);
    }
    setLoading(false);
  }, [durationMinutes]);

  useEffect(() => {
    if (selectedDate) {
      setSelectedSlot(null);
      loadSlots(selectedDate);
    }
  }, [selectedDate, loadSlots]);

  const handleDateClick = (date: Date) => {
    const d = new Date(date);
    d.setHours(0, 0, 0, 0);
    if (d < today || !isAvailableDay(d)) return;
    setSelectedDate(d);
  };

  const handleSlotClick = (slot: string) => {
    if (!selectedDate) return;
    setSelectedSlot(slot);
    const dayOfWeek = selectedDate.getDay();
    const location = OPENING_HOURS[dayOfWeek]?.location ?? 'Fazantenstraat 48, 9940 Evergem';
    onSelectSlot(selectedDate, slot, location);
  };

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear(y => y - 1);
    } else {
      setViewMonth(m => m - 1);
    }
  };

  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear(y => y + 1);
    } else {
      setViewMonth(m => m + 1);
    }
  };

  const daysInMonth = getDaysInMonth(viewYear, viewMonth);
  const firstDay = getFirstDayOfMonth(viewYear, viewMonth);
  const cells = Array.from({ length: firstDay + daysInMonth }, (_, i) =>
    i < firstDay ? null : new Date(viewYear, viewMonth, i - firstDay + 1)
  );
  while (cells.length % 7 !== 0) cells.push(null);

  const canGoPrev = viewYear > today.getFullYear() || viewMonth > today.getMonth();

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-2xl border border-stone-100 p-4 shadow-soft">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={prevMonth}
            disabled={!canGoPrev}
            className="p-2 rounded-lg hover:bg-stone-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft size={18} className="text-stone-600" />
          </button>
          <span className="text-sm font-semibold text-stone-800">
            {MONTHS_NL[viewMonth]} {viewYear}
          </span>
          <button
            onClick={nextMonth}
            className="p-2 rounded-lg hover:bg-stone-100 transition-colors"
          >
            <ChevronRight size={18} className="text-stone-600" />
          </button>
        </div>

        <div className="grid grid-cols-7 mb-2">
          {DAYS_NL_SHORT.map((d) => (
            <div key={d} className="text-center text-xs font-medium text-stone-400 py-1">
              {d}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {cells.map((date, i) => {
            if (!date) return <div key={`empty-${i}`} />;
            const d = new Date(date);
            d.setHours(0, 0, 0, 0);
            const isPast = d < today;
            const isAvail = isAvailableDay(d);
            const isSelected = selectedDate?.getTime() === d.getTime();
            const isToday = d.getTime() === today.getTime();

            return (
              <button
                key={date.toISOString()}
                onClick={() => handleDateClick(date)}
                disabled={isPast || !isAvail}
                className={`
                  relative aspect-square flex items-center justify-center rounded-xl text-sm font-medium transition-all duration-150
                  ${isPast || !isAvail
                    ? 'text-stone-300 cursor-not-allowed'
                    : 'cursor-pointer hover:bg-sage-50 text-stone-700'
                  }
                  ${isSelected ? 'bg-sage-600 text-white hover:bg-sage-600 shadow-soft' : ''}
                  ${isToday && !isSelected ? 'ring-2 ring-sage-400 ring-offset-1' : ''}
                `}
              >
                {date.getDate()}
                {isAvail && !isPast && (
                  <span className={`absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${isSelected ? 'bg-white/60' : 'bg-sage-400'}`} />
                )}
              </button>
            );
          })}
        </div>

        <div className="mt-3 flex items-center gap-4 text-xs text-stone-400 justify-center">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-sage-400 inline-block" />
            Beschikbaar
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full ring-2 ring-sage-400 inline-block" />
            Vandaag
          </span>
        </div>
      </div>

      {selectedDate && (
        <div className="bg-white rounded-2xl border border-stone-100 p-4 shadow-soft">
          <div className="text-xs font-semibold text-stone-500 uppercase tracking-wider mb-3">
            Beschikbare tijdslots
          </div>
          {loading ? (
            <div className="flex items-center justify-center py-6">
              <div className="w-5 h-5 border-2 border-sage-400 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : availableSlots.length === 0 ? (
            <p className="text-sm text-stone-400 text-center py-4">
              Geen beschikbare tijdslots op deze dag.
            </p>
          ) : (
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
              {availableSlots.map((slot) => (
                <button
                  key={slot}
                  onClick={() => handleSlotClick(slot)}
                  className={`py-2 text-sm font-medium rounded-xl border transition-all duration-150 ${
                    selectedSlot === slot
                      ? 'bg-sage-600 text-white border-sage-600 shadow-soft'
                      : 'border-stone-200 text-stone-700 hover:border-sage-400 hover:bg-sage-50'
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
