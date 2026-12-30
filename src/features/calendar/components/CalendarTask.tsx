import type { Task } from "../../../types/task";

interface CalendarTaskProps {
    task: Task;
    onClick?: (task: Task) => void;
}

const priorityStyles = {
    low: "border-blue-200 bg-blue-50 text-blue-700",
    medium: "border-orange-200 bg-orange-50 text-orange-700",
    high: "border-red-200 bg-red-50 text-red-700",
};

const statusLabels = {
    todo: "To Do",
    "in-progress": "In Progress",
    review: "In Review",
    completed: "Completed",
};

function CalendarTask({ task, onClick }: CalendarTaskProps) {
    return (
        <button
            type="button"
            onClick={() => onClick?.(task)}
            className={`w-full rounded-lg border p-2 text-left transition hover:shadow-sm ${
                priorityStyles[task.priority]
            }`}
        >
            <p className="truncate text-xs font-semibold">{task.title}</p>

            <div className="mt-1 flex items-center justify-between gap-1">
                <span className="truncate text-[10px] opacity-80">
                    {task.assignee.name}
                </span>

                <span className="shrink-0 text-[10px] font-medium">
                    {statusLabels[task.status]}
                </span>
            </div>
        </button>
    );
}

export default CalendarTask;
