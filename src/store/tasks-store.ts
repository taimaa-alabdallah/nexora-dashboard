
import { create } from "zustand";
import { persist } from "zustand/middleware";

import { tasks as initialTasks } from "../data/tasks";
import { useProjectsStore } from "./projects-store";

import type { Task } from "../types/task";

interface TasksState {
    tasks: Task[];
    addTask: (task: Task) => void;
    updateTask: (id: string, updates: Partial<Omit<Task, "id">>) => void;
    deleteTask: (id: string) => void;
}

// Synchronize project progress with its tasks.
const syncProjectProgress = (projectId: string, tasks: Task[]) => {
    const projectTasks = tasks.filter((task) => task.projectId === projectId);

    const tasksCount = projectTasks.length;

    const completedTasks = projectTasks.filter(
        (task) => task.status === "completed",
    ).length;

    const progress =
        tasksCount > 0 ? Math.round((completedTasks / tasksCount) * 100) : 0;

    useProjectsStore.getState().updateProject(projectId, {
        tasksCount,
        completedTasks,
        progress,
    });
};

export const useTasksStore = create<TasksState>()(
    persist(
        (set, get) => ({
            tasks: initialTasks,

            addTask: (task) => {
                const newTask: Task = {
                    ...task,
                    completedAt:
                        task.status === "completed"
                            ? task.completedAt ?? new Date().toISOString()
                            : undefined,
                };

                set((state) => ({
                    tasks: [...state.tasks, newTask],
                }));

                syncProjectProgress(newTask.projectId, get().tasks);
            },

            updateTask: (id, updates) => {
                const existingTask = get().tasks.find((task) => task.id === id);

                if (!existingTask) return;

                const isNewlyCompleted =
                    updates.status === "completed" &&
                    existingTask.status !== "completed";

                const isLeavingCompleted =
                    updates.status !== undefined &&
                    updates.status !== "completed" &&
                    existingTask.status === "completed";

                const completionUpdates = isNewlyCompleted
                    ? { completedAt: new Date().toISOString() }
                    : isLeavingCompleted
                      ? { completedAt: undefined }
                      : {};

                set((state) => ({
                    tasks: state.tasks.map((task) =>
                        task.id === id
                            ? { ...task, ...updates, ...completionUpdates }
                            : task,
                    ),
                }));

                const updatedTask = get().tasks.find((task) => task.id === id);

                if (!updatedTask) return;

                syncProjectProgress(existingTask.projectId, get().tasks);

                if (existingTask.projectId !== updatedTask.projectId) {
                    syncProjectProgress(updatedTask.projectId, get().tasks);
                }
            },

            deleteTask: (id) => {
                const existingTask = get().tasks.find((task) => task.id === id);

                if (!existingTask) return;

                set((state) => ({
                    tasks: state.tasks.filter((task) => task.id !== id),
                }));

                syncProjectProgress(existingTask.projectId, get().tasks);
            },
        }),
        {
            name: "nexora-tasks",
        },
    ),
);
