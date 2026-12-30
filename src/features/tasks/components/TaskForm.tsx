import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import type { Project } from "../../../types/project";
import type { TaskAssignee } from "../../../data/assignees";

import { taskSchema, type TaskFormValues } from "../schemas/task-schema";

interface TaskFormProps {
    projects: Project[];
    assignees: TaskAssignee[];
    initialValues?: TaskFormValues;
    submitLabel?: string;
    onSubmit: (values: TaskFormValues) => void;
    onCancel: () => void;
}

const defaultValues: TaskFormValues = {
    title: "",
    description: "",
    projectId: "",
    assigneeId: "",
    status: "todo",
    priority: "medium",
    dueDate: "",
};

const inputClassName =
    "w-full rounded-lg border border-border bg-white px-3 py-2.5 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10";

const labelClassName = "mb-1.5 block text-sm font-medium text-foreground";

function TaskForm({
    projects,
    assignees,
    initialValues,
    submitLabel = "Create Task",
    onSubmit,
    onCancel,
}: TaskFormProps) {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<TaskFormValues>({
        resolver: zodResolver(taskSchema),
        defaultValues: initialValues ?? defaultValues,
    });

    useEffect(() => {
        reset(initialValues ?? defaultValues);
    }, [initialValues, reset]);

    const renderError = (message?: string) => {
        if (!message) return null;

        return <p className="mt-1 text-xs text-red-600">{message}</p>;
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Task Title */}
            <div>
                <label htmlFor="title" className={labelClassName}>
                    Task Title
                </label>

                <input
                    id="title"
                    type="text"
                    placeholder="Enter task title"
                    {...register("title")}
                    className={inputClassName}
                />

                {renderError(errors.title?.message)}
            </div>

            {/* Description */}
            <div>
                <label htmlFor="description" className={labelClassName}>
                    Description
                </label>

                <textarea
                    id="description"
                    rows={3}
                    placeholder="Describe the task..."
                    {...register("description")}
                    className={`${inputClassName} resize-none`}
                />

                {renderError(errors.description?.message)}
            </div>

            {/* Project and Assignee */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                    <label htmlFor="projectId" className={labelClassName}>
                        Project
                    </label>

                    <select
                        id="projectId"
                        {...register("projectId")}
                        className={inputClassName}
                    >
                        <option value="">Select a project</option>

                        {projects.map((project) => (
                            <option key={project.id} value={project.id}>
                                {project.name}
                            </option>
                        ))}
                    </select>

                    {renderError(errors.projectId?.message)}
                </div>

                <div>
                    <label htmlFor="assigneeId" className={labelClassName}>
                        Assignee
                    </label>

                    <select
                        id="assigneeId"
                        {...register("assigneeId")}
                        className={inputClassName}
                    >
                        <option value="">Select an assignee</option>

                        {assignees.map((assignee) => (
                            <option key={assignee.id} value={assignee.id}>
                                {assignee.name}
                            </option>
                        ))}
                    </select>

                    {renderError(errors.assigneeId?.message)}
                </div>
            </div>

            {/* Status and Priority */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                    <label htmlFor="status" className={labelClassName}>
                        Status
                    </label>

                    <select
                        id="status"
                        {...register("status")}
                        className={inputClassName}
                    >
                        <option value="todo">To Do</option>
                        <option value="in-progress">In Progress</option>
                        <option value="review">In Review</option>
                        <option value="completed">Completed</option>
                    </select>

                    {renderError(errors.status?.message)}
                </div>

                <div>
                    <label htmlFor="priority" className={labelClassName}>
                        Priority
                    </label>

                    <select
                        id="priority"
                        {...register("priority")}
                        className={inputClassName}
                    >
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                    </select>

                    {renderError(errors.priority?.message)}
                </div>
            </div>

            {/* Due Date */}
            <div>
                <label htmlFor="dueDate" className={labelClassName}>
                    Due Date
                </label>

                <input
                    id="dueDate"
                    type="date"
                    {...register("dueDate")}
                    className={inputClassName}
                />

                {renderError(errors.dueDate?.message)}
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-3 border-t border-border pt-5">
                <button
                    type="button"
                    onClick={onCancel}
                    className="rounded-lg border border-border px-4 py-2.5 text-sm font-medium text-foreground transition hover:bg-slate-50"
                >
                    Cancel
                </button>

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="rounded-lg bg-primary-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {isSubmitting ? "Saving..." : submitLabel}
                </button>
            </div>
        </form>
    );
}

export default TaskForm;
