import {
    DndContext,
    DragOverlay,
    PointerSensor,
    KeyboardSensor,
    useSensor,
    useSensors,
    closestCorners,
} from "@dnd-kit/core";

import type { DragEndEvent } from "@dnd-kit/core";

import { sortableKeyboardCoordinates } from "@dnd-kit/sortable";

import { useState } from "react";

import type { Task, TaskStatus } from "../../../../types/task";
import { useTasksStore } from "../../../../store/tasks-store";

import KanbanColumn from "./KanbanColumn";
import KanbanTaskCard from "./KanbanTaskCard";

const columns: {
    status: TaskStatus;
    title: string;
}[] = [
    { status: "todo", title: "To Do" },
    { status: "in-progress", title: "In Progress" },
    { status: "review", title: "In Review" },
    { status: "completed", title: "Completed" },
];

function KanbanBoard() {
    const tasks = useTasksStore((state) => state.tasks);
    const updateTask = useTasksStore((state) => state.updateTask);

    const [activeTask, setActiveTask] = useState<Task | null>(null);

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 8,
            },
        }),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        }),
    );

    const handleDragStart = (event: { active: { id: string | number } }) => {
        const task = tasks.find((item) => item.id === event.active.id);

        setActiveTask(task ?? null);
    };

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;

        setActiveTask(null);

        if (!over) return;

        const activeId = String(active.id);
        const overId = String(over.id);

        const draggedTask = tasks.find((task) => task.id === activeId);

        if (!draggedTask) return;

        const targetColumn = columns.find((column) => column.status === overId);

        const targetTask = tasks.find((task) => task.id === overId);

        const newStatus = targetColumn?.status ?? targetTask?.status;

        if (!newStatus || draggedTask.status === newStatus) return;

        updateTask(activeId, {
            status: newStatus,
        });
    };

    const handleDragCancel = () => {
        setActiveTask(null);
    };

    return (
        <DndContext
            sensors={sensors}
            collisionDetection={closestCorners}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
            onDragCancel={handleDragCancel}
        >
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
                {columns.map((column) => (
                    <KanbanColumn
                        key={column.status}
                        status={column.status}
                        title={column.title}
                        tasks={tasks.filter(
                            (task) => task.status === column.status,
                        )}
                    />
                ))}
            </div>

            <DragOverlay>
                {activeTask ? <KanbanTaskCard task={activeTask} /> : null}
            </DragOverlay>
        </DndContext>
    );
}

export default KanbanBoard;
