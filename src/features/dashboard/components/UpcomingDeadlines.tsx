
import { CalendarDays } from "lucide-react";

import { useTasksStore } from "../../../store/tasks-store";
import { useProjectsStore } from "../../../store/projects-store";
import type { TaskPriority } from "../../../types/task";

const priorityStyles: Record<TaskPriority, string> = {
    high: "bg-red-50 text-red-600",
    medium: "bg-orange-50 text-orange-600",
    low: "bg-blue-50 text-blue-600",
};

const priorityLabels: Record<TaskPriority, string> = {
    high: "High",
    medium: "Medium",
    low: "Low",
};

function UpcomingDeadlines() {
    const tasks = useTasksStore((state) => state.tasks);
    const projects = useProjectsStore((state) => state.projects);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const upcomingTasks = tasks
        .filter((task) => {
            if (task.status === "completed" || !task.dueDate) {
                return false;
            }

            const dueDate = new Date(`${task.dueDate}T00:00:00`);

            return (
                !Number.isNaN(dueDate.getTime()) &&
                dueDate >= today
            );
        })
        .sort(
            (a, b) =>
                new Date(`${a.dueDate}T00:00:00`).getTime() -
                new Date(`${b.dueDate}T00:00:00`).getTime(),
        )
        .slice(0, 3);

    const formatDate = (dateString: string) => {
        return new Date(`${dateString}T00:00:00`).toLocaleDateString(
            "en-US",
            {
                month: "short",
                day: "numeric",
                year: "numeric",
            },
        );
    };

    return (
        <div className="rounded-2xl border border-border bg-white p-5 sm:p-6">
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h3 className="text-base font-bold text-foreground">
                        Upcoming Deadlines
                    </h3>

                    <p className="mt-1 text-sm text-muted">
                        Tasks that need your attention
                    </p>
                </div>

                <span className="text-sm font-semibold text-primary-600">
                    {upcomingTasks.length} upcoming
                </span>
            </div>

            {upcomingTasks.length > 0 ? (
                <div className="space-y-5">
                    {upcomingTasks.map((task) => {
                        const project = projects.find(
                            (item) => item.id === task.projectId,
                        );

                        const progress = project?.progress ?? 0;

                        return (
                            <div
                                key={task.id}
                                className="rounded-xl border border-border p-4"
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <div className="min-w-0">
                                        <h4 className="text-sm font-semibold text-foreground">
                                            {task.title}
                                        </h4>

                                        <p className="mt-1 text-xs text-muted">
                                            {project?.name ?? "Unknown project"}
                                        </p>
                                    </div>

                                    <span
                                        className={`shrink-0 rounded-md px-2 py-1 text-[11px] font-semibold ${priorityStyles[task.priority]}`}
                                    >
                                        {priorityLabels[task.priority]}
                                    </span>
                                </div>

                                <div className="mt-4">
                                    <div className="mb-2 flex items-center justify-between">
                                        <span className="text-xs text-muted">
                                            Project Progress
                                        </span>

                                        <span className="text-xs font-semibold text-foreground">
                                            {progress}%
                                        </span>
                                    </div>

                                    <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                                        <div
                                            className="h-full rounded-full bg-primary-600 transition-all"
                                            style={{
                                                width: `${progress}%`,
                                            }}
                                        />
                                    </div>
                                </div>

                                <div className="mt-4 flex items-center gap-2 text-xs text-muted">
                                    <CalendarDays size={14} />
                                    Due {formatDate(task.dueDate)}
                                </div>
                            </div>
                        );
                    })}
                </div>
            ) : (
                <div className="flex min-h-40 items-center justify-center text-center">
                    <p className="text-sm text-muted">
                        No upcoming deadlines.
                    </p>
                </div>
            )}

        </div>
    );
}

export default UpcomingDeadlines;
