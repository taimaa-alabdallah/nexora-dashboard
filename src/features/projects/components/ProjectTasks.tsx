import { CalendarDays, CheckCircle2, Circle, Clock3 } from "lucide-react";
import type { Task } from "../../../types/task";

interface ProjectTasksProps {
    tasks: Task[];
}

const statusConfig = {
    todo: {
        label: "To Do",
        className: "bg-slate-100 text-slate-600",
    },
    "in-progress": {
        label: "In Progress",
        className: "bg-blue-50 text-blue-700",
    },
    review: {
        label: "In Review",
        className: "bg-orange-50 text-orange-700",
    },
    completed: {
        label: "Completed",
        className: "bg-green-50 text-green-700",
    },
};

const priorityConfig = {
    low: "text-blue-600",
    medium: "text-orange-600",
    high: "text-red-600",
};

function ProjectTasks({ tasks }: ProjectTasksProps) {
    return (
        <div className="rounded-2xl border border-border bg-white p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h3 className="text-base font-bold text-foreground">
                        Project Tasks
                    </h3>

                    <p className="mt-1 text-sm text-muted">
                        Tasks associated with this project
                    </p>
                </div>

                <span className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-muted">
                    {tasks.length} Tasks
                </span>
            </div>

            {tasks.length > 0 ? (
                <div className="mt-5 divide-y divide-border">
                    {tasks.map((task) => {
                        const status = statusConfig[task.status];

                        return (
                            <div
                                key={task.id}
                                className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
                            >
                                <div className="flex min-w-0 items-start gap-3">
                                    <div className="mt-0.5 text-muted">
                                        {task.status === "completed" ? (
                                            <CheckCircle2
                                                size={19}
                                                className="text-success"
                                            />
                                        ) : (
                                            <Circle size={19} />
                                        )}
                                    </div>

                                    <div className="min-w-0">
                                        <p className="text-sm font-semibold text-foreground">
                                            {task.title}
                                        </p>

                                        <p className="mt-1 text-xs leading-5 text-muted">
                                            {task.description}
                                        </p>

                                        <div className="mt-3 flex flex-wrap items-center gap-3">
                                            <div className="flex items-center gap-2">
                                                <div
                                                    className={`flex h-6 w-6 items-center justify-center rounded-full text-[9px] font-bold ${task.assignee.avatarColor}`}
                                                >
                                                    {task.assignee.initials}
                                                </div>

                                                <span className="text-xs text-muted">
                                                    {task.assignee.name}
                                                </span>
                                            </div>

                                            <span
                                                className={`text-xs font-semibold capitalize ${priorityConfig[task.priority]}`}
                                            >
                                                {task.priority} Priority
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex shrink-0 items-center justify-between gap-3 sm:flex-col sm:items-end">
                                    <span
                                        className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold ${status.className}`}
                                    >
                                        {status.label}
                                    </span>

                                    <span className="flex items-center gap-1 text-xs text-muted">
                                        <CalendarDays size={13} />
                                        {task.dueDate}
                                    </span>
                                </div>
                            </div>
                        );
                    })}
                </div>
            ) : (
                <div className="py-12 text-center">
                    <Clock3 size={28} className="mx-auto text-slate-400" />

                    <p className="mt-3 text-sm font-semibold text-foreground">
                        No tasks yet
                    </p>

                    <p className="mt-1 text-xs text-muted">
                        Tasks assigned to this project will appear here.
                    </p>
                </div>
            )}
        </div>
    );
}

export default ProjectTasks;
