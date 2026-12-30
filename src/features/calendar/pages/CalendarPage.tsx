import { useState } from "react";
import { isSameMonth, isValid, parseISO } from "date-fns";

import { useTasksStore } from "../../../store/tasks-store";

import CalendarHeader from "../components/CalendarHeader";
import CalendarGrid from "../components/CalendarGrid";

import type { Task } from "../../../types/task";

function CalendarPage() {
    const tasks = useTasksStore((state) => state.tasks);

    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedTask, setSelectedTask] = useState<Task | null>(null);

    const handleTaskClick = (task: Task) => {
        setSelectedTask(task);
    };



    return (
        <div className="mx-auto max-w-[1600px] space-y-7">
            {/* Page Header */}
            <div>
                <h1 className="text-2xl font-bold tracking-tight text-foreground">
                    Calendar
                </h1>

                <p className="mt-2 text-sm text-muted">
                    View and manage your tasks by their due dates.
                </p>
            </div>

            {/* Calendar Header */}
            <CalendarHeader
                currentDate={currentDate}
                onDateChange={setCurrentDate}
            />

            {/* Calendar Grid */}
            <CalendarGrid
                currentDate={currentDate}
                tasks={tasks}
                onTaskClick={handleTaskClick}
            />

            {/* Selected Task Details */}
            {selectedTask && (
                <div className="rounded-2xl border border-border bg-white p-5">
                    <div className="flex items-start justify-between gap-4">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-wide text-primary-600">
                                Selected Task
                            </p>

                            <h3 className="mt-2 text-lg font-bold text-foreground">
                                {selectedTask.title}
                            </h3>
                        </div>

                        <button
                            type="button"
                            onClick={() => setSelectedTask(null)}
                            className="rounded-lg px-3 py-1.5 text-sm font-medium text-muted transition hover:bg-slate-100"
                        >
                            Close
                        </button>
                    </div>

                    <p className="mt-3 text-sm leading-6 text-muted">
                        {selectedTask.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-600">
                        <span>Assignee: {selectedTask.assignee.name}</span>

                        <span className="capitalize">
                            Priority: {selectedTask.priority}
                        </span>

                        <span>Due date: {selectedTask.dueDate}</span>

                        <span className="capitalize">
                            Status: {selectedTask.status.replace("-", " ")}
                        </span>
                    </div>
                </div>
            )}

            {/* Monthly Summary */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-border bg-white p-5">
                    <p className="text-sm text-muted">Total Tasks</p>

                    <p className="mt-2 text-2xl font-bold text-foreground">
                        {
                            tasks.filter((task) => {
                                const date = parseISO(task.dueDate);

                                return (
                                    isValid(date) &&
                                    isSameMonth(date, currentDate)
                                );
                            }).length
                        }
                    </p>
                </div>

                <div className="rounded-xl border border-border bg-white p-5">
                    <p className="text-sm text-muted">Completed Tasks</p>

                    <p className="mt-2 text-2xl font-bold text-green-600">
                        {
                            tasks.filter((task) => {
                                const date = parseISO(task.dueDate);

                                return (
                                    isValid(date) &&
                                    isSameMonth(date, currentDate) &&
                                    task.status === "completed"
                                );
                            }).length
                        }
                    </p>
                </div>

                <div className="rounded-xl border border-border bg-white p-5">
                    <p className="text-sm text-muted">Pending Tasks</p>

                    <p className="mt-2 text-2xl font-bold text-orange-600">
                        {
                            tasks.filter((task) => {
                                const date = parseISO(task.dueDate);

                                return (
                                    isValid(date) &&
                                    isSameMonth(date, currentDate) &&
                                    task.status !== "completed"
                                );
                            }).length
                        }
                    </p>
                </div>
            </div>
        </div>
    );
}

export default CalendarPage;
