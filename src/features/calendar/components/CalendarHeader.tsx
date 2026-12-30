import { ChevronLeft, ChevronRight, CalendarDays } from "lucide-react";

import { format, addMonths, subMonths, isSameMonth } from "date-fns";

interface CalendarHeaderProps {
    currentDate: Date;
    onDateChange: (date: Date) => void;
}

function CalendarHeader({ currentDate, onDateChange }: CalendarHeaderProps) {
    const today = new Date();

    const handlePreviousMonth = () => {
        onDateChange(subMonths(currentDate, 1));
    };

    const handleNextMonth = () => {
        onDateChange(addMonths(currentDate, 1));
    };

    const handleToday = () => {
        onDateChange(today);
    };

    return (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                    <CalendarDays size={22} />
                </div>

                <div>
                    <h2 className="text-xl font-bold text-foreground">
                        {format(currentDate, "MMMM yyyy")}
                    </h2>

                    <p className="mt-1 text-sm text-muted">
                        Manage your tasks and deadlines.
                    </p>
                </div>
            </div>

            <div className="flex items-center gap-2">
                <button
                    type="button"
                    onClick={handleToday}
                    disabled={isSameMonth(currentDate, today)}
                    className="rounded-lg border border-border px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                    Today
                </button>

                <button
                    type="button"
                    onClick={handlePreviousMonth}
                    className="rounded-lg border border-border p-2 text-slate-600 transition hover:bg-slate-50"
                    aria-label="Previous month"
                >
                    <ChevronLeft size={18} />
                </button>

                <button
                    type="button"
                    onClick={handleNextMonth}
                    className="rounded-lg border border-border p-2 text-slate-600 transition hover:bg-slate-50"
                    aria-label="Next month"
                >
                    <ChevronRight size={18} />
                </button>
            </div>
        </div>
    );
}

export default CalendarHeader;
