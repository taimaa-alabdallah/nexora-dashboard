import {
    eachDayOfInterval,
    endOfMonth,
    endOfWeek,
    format,
    isSameDay,
    isSameMonth,
    isToday,
    startOfMonth,
    startOfWeek,
} from "date-fns";

import type { Task } from "../../../types/task";

import CalendarTask from "./CalendarTask";

interface CalendarGridProps {
    currentDate: Date;
    tasks: Task[];
    onTaskClick: (task: Task) => void;
}

const weekDays = [
    "Sun",
    "Mon",
    "Tue",
    "Wed",
    "Thu",
    "Fri",
    "Sat",
];

function CalendarGrid({
    currentDate,
    tasks,
    onTaskClick,
}: CalendarGridProps) {
    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(currentDate);

    const calendarStart = startOfWeek(monthStart, {
        weekStartsOn: 0,
    });

    const calendarEnd = endOfWeek(monthEnd, {
        weekStartsOn: 0,
    });

    const days = eachDayOfInterval({
        start: calendarStart,
        end: calendarEnd,
    });

    return (
        <div className="overflow-hidden rounded-2xl border border-border bg-white">
            {/* Week Days Header */}
            <div className="grid grid-cols-7 border-b border-border bg-slate-50">
                {weekDays.map((day) => (
                    <div
                        key={day}
                        className="px-1 py-3 text-center text-xs font-semibold text-muted sm:py-4 sm:text-sm"
                    >
                        {day}
                    </div>
                ))}
            </div>

            {/* Calendar Days */}
            <div className="grid grid-cols-7">
                {days.map((day) => {
                    const dayTasks = tasks.filter((task) => {
                        const dueDate = new Date(
                            `${task.dueDate}T00:00:00`
                        );

                        return isSameDay(dueDate, day);
                    });

                    const isCurrentMonth = isSameMonth(
                        day,
                        currentDate
                    );

                    const isCurrentDay = isToday(day);

                    return (
                        <div
                            key={format(day, "yyyy-MM-dd")}
                            className={`min-h-28 border-r border-b border-border p-1.5 transition sm:min-h-36 sm:p-2 ${
                                !isCurrentMonth
                                    ? "bg-slate-50/70"
                                    : "bg-white"
                            }`}
                        >
                            {/* Day Number */}
                            <div className="mb-2 flex items-center justify-between">
                                <span
                                    className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold ${
                                        isCurrentDay
                                            ? "bg-primary-600 text-white"
                                            : isCurrentMonth
                                            ? "text-slate-700"
                                            : "text-slate-300"
                                    }`}
                                >
                                    {format(day, "d")}
                                </span>

                                {dayTasks.length > 0 && (
                                    <span className="text-[10px] font-medium text-muted">
                                        {dayTasks.length}
                                    </span>
                                )}
                            </div>

                            {/* Tasks */}
                            <div className="space-y-1.5">
                                {dayTasks.slice(0, 3).map((task) => (
                                    <CalendarTask
                                        key={task.id}
                                        task={task}
                                        onClick={onTaskClick}
                                    />
                                ))}

                                {dayTasks.length > 3 && (
                                    <p className="px-1 text-[10px] font-medium text-muted">
                                        +{dayTasks.length - 3} more
                                    </p>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default CalendarGrid;