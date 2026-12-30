import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { CalendarDays, GripVertical } from "lucide-react";

import type { Task } from "../../../../types/task";

interface KanbanTaskCardProps {
    task: Task;
}

function KanbanTaskCard({ task }: KanbanTaskCardProps) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({
        id: task.id,
    });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    };

    const priorityStyles = {
        low: "bg-blue-50 text-blue-700",
        medium: "bg-orange-50 text-orange-700",
        high: "bg-red-50 text-red-700",
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            {...attributes}
            className={`rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-shadow ${
                isDragging ? "z-50 opacity-50 shadow-lg" : "hover:shadow-md"
            }`}
        >
            <div className="mb-3 flex items-start justify-between gap-2">
                <h3 className="text-sm font-semibold text-slate-800">
                    {task.title}
                </h3>

                <button
                    type="button"
                    {...listeners}
                    className="shrink-0 cursor-grab rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 active:cursor-grabbing"
                    aria-label="Drag task"
                >
                    <GripVertical size={18} />
                </button>
            </div>

            <p className="mb-4 line-clamp-2 text-xs leading-5 text-slate-500">
                {task.description}
            </p>

            <div className="mb-4 flex items-center justify-between">
                <span
                    className={`rounded-md px-2 py-1 text-xs font-medium capitalize ${
                        priorityStyles[task.priority]
                    }`}
                >
                    {task.priority}
                </span>

                <div className="flex items-center gap-1 text-xs text-slate-500">
                    <CalendarDays size={14} />
                    <span>{task.dueDate}</span>
                </div>
            </div>

            <div className="flex items-center gap-2 border-t border-slate-100 pt-3">
                <div
                    className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold ${task.assignee.avatarColor}`}
                >
                    {task.assignee.initials}
                </div>

                <span className="text-xs font-medium text-slate-600">
                    {task.assignee.name}
                </span>
            </div>
        </div>
    );
}

export default KanbanTaskCard;
