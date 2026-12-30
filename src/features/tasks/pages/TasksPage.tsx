import { useMemo, useState } from "react";
import {
    ListTodo,
    Search,
    SlidersHorizontal,
    Plus,
    Pencil,
    Trash2,
    LayoutGrid,
    List,
} from "lucide-react";

import { useTasksStore } from "../../../store/tasks-store";
import { useProjectsStore } from "../../../store/projects-store";
import { useTeamStore } from "../../../store/team-store";
import { useNotificationsStore } from "../../../store/notification-store";

import type { TaskStatus, TaskPriority, Task } from "../../../types/task";
import type { TaskFormValues } from "../schemas/task-schema";

import TaskForm from "../components/TaskForm";
import ProjectModal from "../../projects/components/ProjectModal";
import ConfirmationModal from "../../../components/common/ConfirmationModal";
import KanbanBoard from "../components/kanban/KanbanBoard";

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

function TasksPage() {
    const tasks = useTasksStore((state) => state.tasks);
    const addTask = useTasksStore((state) => state.addTask);
    const addNotification = useNotificationsStore(
        (state) => state.addNotification,
    );
    const updateTask = useTasksStore((state) => state.updateTask);
    const deleteTask = useTasksStore((state) => state.deleteTask);

    const [editingTask, setEditingTask] = useState<Task | null>(null);
    const [deletingTask, setDeletingTask] = useState<Task | null>(null);

    const projects = useProjectsStore((state) => state.projects);
    const assignees = useTeamStore((state) => state.members);

    const [searchQuery, setSearchQuery] = useState("");
    const [selectedStatus, setSelectedStatus] = useState<TaskStatus | "all">(
        "all",
    );
    const [selectedPriority, setSelectedPriority] = useState<
        TaskPriority | "all"
    >("all");
    const [selectedProject, setSelectedProject] = useState("all");

    const [viewMode, setViewMode] = useState<"list" | "kanban">("list");

    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    const filteredTasks = useMemo(() => {
        return tasks.filter((task) => {
            const search = searchQuery.trim().toLowerCase();

            const matchesSearch =
                task.title.toLowerCase().includes(search) ||
                task.description.toLowerCase().includes(search) ||
                task.assignee.name.toLowerCase().includes(search);

            const matchesStatus =
                selectedStatus === "all" || task.status === selectedStatus;

            const matchesPriority =
                selectedPriority === "all" ||
                task.priority === selectedPriority;

            const matchesProject =
                selectedProject === "all" || task.projectId === selectedProject;

            return (
                matchesSearch &&
                matchesStatus &&
                matchesPriority &&
                matchesProject
            );
        });
    }, [tasks, searchQuery, selectedStatus, selectedPriority, selectedProject]);

    const clearFilters = () => {
        setSearchQuery("");
        setSelectedStatus("all");
        setSelectedPriority("all");
        setSelectedProject("all");
    };

    const handleCreateTask = (values: TaskFormValues) => {
        const selectedAssignee = assignees.find(
            (assignee) => assignee.id === values.assigneeId,
        );

        if (!selectedAssignee) return;

        const newTask: Task = {
            id: crypto.randomUUID(),
            projectId: values.projectId,
            title: values.title.trim(),
            description: values.description.trim(),
            status: values.status,
            priority: values.priority,
            assignee: selectedAssignee,
            dueDate: values.dueDate,
        };

        addTask(newTask);

        addNotification({
            id: crypto.randomUUID(),
            title: "New Task Created",
            message: `A new task "${newTask.title}" has been created.`,
            type: "task",
            isRead: false,
            createdAt: new Date().toISOString(),
        });

        setIsCreateModalOpen(false);
    };

    const editingTaskValues = useMemo<TaskFormValues | undefined>(() => {
        if (!editingTask) return undefined;

        return {
            title: editingTask.title,
            description: editingTask.description,
            projectId: editingTask.projectId,
            assigneeId: editingTask.assignee.id,
            status: editingTask.status,
            priority: editingTask.priority,
            dueDate: editingTask.dueDate,
        };
    }, [editingTask]);

    const handleUpdateTask = (values: TaskFormValues) => {
        if (!editingTask) return;

        const selectedAssignee = assignees.find(
            (assignee) => assignee.id === values.assigneeId,
        );

        if (!selectedAssignee) return;

        const previousStatus = editingTask.status;
        const newStatus = values.status;

        const previousPriority = editingTask.priority;
        const newPriority = values.priority;

        const previousAssignee = editingTask.assignee;
        const newAssignee = selectedAssignee;

        updateTask(editingTask.id, {
            title: values.title.trim(),
            description: values.description.trim(),
            projectId: values.projectId,
            status: newStatus,
            priority: values.priority,
            assignee: newAssignee,
            dueDate: values.dueDate,
        });

        if (previousStatus !== newStatus) {
            addNotification({
                id: crypto.randomUUID(),
                title: "Task Status Updated",
                message: `The task "${editingTask.title}" status changed from ${previousStatus} to ${newStatus}.`,
                type: "task",
                isRead: false,
                createdAt: new Date().toISOString(),
            });
        }

        if (previousAssignee.id !== newAssignee.id) {
            addNotification({
                id: crypto.randomUUID(),
                title: "Task Reassigned",
                message: `The task "${editingTask.title}" has been reassigned from ${previousAssignee.name} to ${newAssignee.name}.`,
                type: "task",
                isRead: false,
                createdAt: new Date().toISOString(),
            });
        }

        if (previousPriority !== newPriority) {
            addNotification({
                id: crypto.randomUUID(),
                title: "Task Priority Updated",
                message: `The task "${editingTask.title}" priority changed from ${previousPriority} to ${newPriority}.`,
                type: "task",
                isRead: false,
                createdAt: new Date().toISOString(),
            });
        }

        setEditingTask(null);
    };

    const handleDeleteTask = () => {
        if (!deletingTask) return;

        const deletedTaskTitle = deletingTask.title;

        deleteTask(deletingTask.id);

        addNotification({
            id: crypto.randomUUID(),
            title: "Task Deleted",
            message: `The task "${deletedTaskTitle}" has been deleted.`,
            type: "task",
            isRead: false,
            createdAt: new Date().toISOString(),
        });

        setDeletingTask(null);
    };

    return (
        <div className="mx-auto max-w-[1600px] space-y-7">
            {/* Page Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <div className="flex items-center gap-2">
                        <ListTodo size={22} className="text-primary-600" />

                        <h2 className="text-2xl font-bold tracking-tight text-foreground">
                            Tasks
                        </h2>
                    </div>

                    <p className="mt-2 text-sm text-muted">
                        Manage, organize, and track all your workspace tasks.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => setIsCreateModalOpen(true)}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-700"
                >
                    <Plus size={18} />
                    Create Task
                </button>
            </div>

            {/* Filters */}
            <div className="rounded-2xl border border-border bg-white p-4">
                <div className="mb-4 flex items-center gap-2">
                    <SlidersHorizontal size={17} className="text-muted" />

                    <h3 className="text-sm font-bold text-foreground">
                        Filters
                    </h3>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                    {/* Search */}
                    <div className="relative">
                        <Search
                            size={17}
                            className="absolute top-1/2 left-3 -translate-y-1/2 text-slate-400"
                        />

                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(event) =>
                                setSearchQuery(event.target.value)
                            }
                            placeholder="Search tasks..."
                            className="w-full rounded-xl border border-border bg-white py-2.5 pr-3 pl-10 text-sm outline-none transition focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                        />
                    </div>

                    {/* Status Filter */}
                    <select
                        value={selectedStatus}
                        onChange={(event) =>
                            setSelectedStatus(
                                event.target.value as TaskStatus | "all",
                            )
                        }
                        className="rounded-xl border border-border bg-white px-3 py-2.5 text-sm outline-none focus:border-primary-500"
                    >
                        <option value="all">All Statuses</option>
                        <option value="todo">To Do</option>
                        <option value="in-progress">In Progress</option>
                        <option value="review">In Review</option>
                        <option value="completed">Completed</option>
                    </select>

                    {/* Priority Filter */}
                    <select
                        value={selectedPriority}
                        onChange={(event) =>
                            setSelectedPriority(
                                event.target.value as TaskPriority | "all",
                            )
                        }
                        className="rounded-xl border border-border bg-white px-3 py-2.5 text-sm outline-none focus:border-primary-500"
                    >
                        <option value="all">All Priorities</option>
                        <option value="high">High</option>
                        <option value="medium">Medium</option>
                        <option value="low">Low</option>
                    </select>

                    {/* Project Filter */}
                    <select
                        value={selectedProject}
                        onChange={(event) =>
                            setSelectedProject(event.target.value)
                        }
                        className="rounded-xl border border-border bg-white px-3 py-2.5 text-sm outline-none focus:border-primary-500"
                    >
                        <option value="all">All Projects</option>

                        {projects.map((project) => (
                            <option key={project.id} value={project.id}>
                                {project.name}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Results Header */}
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h3 className="text-base font-bold text-foreground">
                        All Tasks
                    </h3>

                    <p className="mt-1 text-sm text-muted">
                        Showing {filteredTasks.length} of {tasks.length} tasks
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                    {(searchQuery ||
                        selectedStatus !== "all" ||
                        selectedPriority !== "all" ||
                        selectedProject !== "all") && (
                        <button
                            type="button"
                            onClick={clearFilters}
                            className="text-sm font-semibold text-primary-600 hover:text-primary-700"
                        >
                            Clear filters
                        </button>
                    )}

                    <div className="flex items-center rounded-xl border border-border bg-white p-1">
                        <button
                            type="button"
                            onClick={() => setViewMode("list")}
                            className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition ${
                                viewMode === "list"
                                    ? "bg-primary-50 text-primary-700"
                                    : "text-muted hover:bg-slate-50"
                            }`}
                        >
                            <List size={16} />
                            List
                        </button>

                        <button
                            type="button"
                            onClick={() => setViewMode("kanban")}
                            className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition ${
                                viewMode === "kanban"
                                    ? "bg-primary-50 text-primary-700"
                                    : "text-muted hover:bg-slate-50"
                            }`}
                        >
                            <LayoutGrid size={16} />
                            Board
                        </button>
                    </div>
                </div>
            </div>

            {/* Tasks Content */}
            {viewMode === "kanban" ? (
                <KanbanBoard />
            ) : filteredTasks.length > 0 ? (
                <div className="overflow-hidden rounded-2xl border border-border bg-white">
                    <div className="divide-y divide-border">
                        {filteredTasks.map((task) => {
                            const status = statusConfig[task.status];

                            const project = projects.find(
                                (item) => item.id === task.projectId,
                            );

                            return (
                                <div
                                    key={task.id}
                                    className="flex flex-col gap-4 p-5 transition hover:bg-slate-50/70 sm:flex-row sm:items-center sm:justify-between"
                                >
                                    <div className="min-w-0">
                                        <h4 className="text-sm font-semibold text-foreground">
                                            {task.title}
                                        </h4>

                                        <p className="mt-1 text-xs leading-5 text-muted">
                                            {task.description}
                                        </p>

                                        <div className="mt-3 flex flex-wrap items-center gap-3">
                                            <span className="text-xs text-muted">
                                                {project?.name ??
                                                    "Unknown Project"}
                                            </span>

                                            <span className="flex items-center gap-2 text-xs text-muted">
                                                <span
                                                    className={`flex h-6 w-6 items-center justify-center rounded-full text-[9px] font-bold ${task.assignee.avatarColor}`}
                                                >
                                                    {task.assignee.initials}
                                                </span>

                                                {task.assignee.name}
                                            </span>

                                            <span
                                                className={`text-xs font-semibold capitalize ${priorityConfig[task.priority]}`}
                                            >
                                                {task.priority} Priority
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex shrink-0 items-center gap-3 sm:justify-end">
                                        <span
                                            className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${status.className}`}
                                        >
                                            {status.label}
                                        </span>

                                        <button
                                            type="button"
                                            onClick={() => setEditingTask(task)}
                                            className="rounded-lg p-2 text-slate-500 transition hover:bg-primary-50 hover:text-primary-600"
                                            aria-label={`Edit ${task.title}`}
                                            title="Edit Task"
                                        >
                                            <Pencil size={16} />
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                setDeletingTask(task)
                                            }
                                            className="rounded-lg p-2 text-slate-500 transition hover:bg-red-50 hover:text-red-600"
                                            aria-label={`Delete ${task.title}`}
                                            title="Delete Task"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            ) : (
                <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-white px-5 text-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-50 text-primary-600">
                        <ListTodo size={26} />
                    </div>

                    <h3 className="mt-4 text-lg font-bold text-foreground">
                        No tasks found
                    </h3>

                    <p className="mt-2 text-sm text-muted">
                        Try changing your search or filters.
                    </p>

                    <button
                        type="button"
                        onClick={clearFilters}
                        className="mt-5 rounded-lg bg-primary-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-primary-700"
                    >
                        Clear filters
                    </button>
                </div>
            )}

            {/* Create Task Modal */}
            <ProjectModal
                isOpen={isCreateModalOpen}
                title="Create New Task"
                onClose={() => setIsCreateModalOpen(false)}
            >
                <TaskForm
                    projects={projects}
                    assignees={assignees}
                    submitLabel="Create Task"
                    onSubmit={handleCreateTask}
                    onCancel={() => setIsCreateModalOpen(false)}
                />
            </ProjectModal>

            {/* Edit Task Modal */}
            <ProjectModal
                isOpen={Boolean(editingTask)}
                title="Edit Task"
                onClose={() => setEditingTask(null)}
            >
                <TaskForm
                    projects={projects}
                    assignees={assignees}
                    initialValues={editingTaskValues}
                    submitLabel="Save Changes"
                    onSubmit={handleUpdateTask}
                    onCancel={() => setEditingTask(null)}
                />
            </ProjectModal>

            {/* Delete Task Modal */}
            <ConfirmationModal
                isOpen={Boolean(deletingTask)}
                title="Delete Task"
                message={`Are you sure you want to delete "${deletingTask?.title}"? This action cannot be undone.`}
                confirmLabel="Delete Task"
                onConfirm={handleDeleteTask}
                onCancel={() => setDeletingTask(null)}
            />
        </div>
    );
}

export default TasksPage;
