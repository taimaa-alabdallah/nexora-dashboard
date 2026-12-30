import { useDroppable } from "@dnd-kit/core";
import {
    SortableContext,
    verticalListSortingStrategy,
} from "@dnd-kit/sortable";

import type { Task, TaskStatus } from "../../../../types/task";
import KanbanTaskCard from "./KanbanTaskCard";

interface KanbanColumnProps {
    status: TaskStatus;
    title: string;
    tasks: Task[];
}

const statusStyles: Record<TaskStatus, string> = {
    todo: "bg-slate-400",
    "in-progress": "bg-blue-500",
    review: "bg-orange-500",
    completed: "bg-green-500",
};

function KanbanColumn({ status, title, tasks }: KanbanColumnProps) {
    const { setNodeRef, isOver } = useDroppable({
        id: status,
    });

    return (
        <div className="flex flex-1 flex-col rounded-xl bg-slate-50 p-4">
            <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <span
                        className={`h-2.5 w-2.5 rounded-full ${statusStyles[status]}`}
                    />

                    <h3 className="text-sm font-semibold text-slate-800">
                        {title}
                    </h3>

                    <span className="rounded-full bg-white px-2 py-0.5 text-xs font-medium text-slate-500">
                        {tasks.length}
                    </span>
                </div>
            </div>

            <div
                ref={setNodeRef}
                className={`flex flex-1 flex-col gap-3 rounded-lg transition-colors ${
                    isOver ? "bg-purple-50" : ""
                }`}
            >
                <SortableContext
                    items={tasks.map((task) => task.id)}
                    strategy={verticalListSortingStrategy}
                >
                    {tasks.map((task) => (
                        <KanbanTaskCard key={task.id} task={task} />
                    ))}
                </SortableContext>

                {tasks.length === 0 && (
                    <div className="flex min-h-28 items-center justify-center rounded-lg border-2 border-dashed border-slate-200 text-xs text-slate-400">
                        Drop tasks here
                    </div>
                )}
            </div>
        </div>
    );
}

export default KanbanColumn;
