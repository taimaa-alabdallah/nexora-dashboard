import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
    projectSchema,
    type ProjectFormValues,
} from "../schemas/project-schema";

interface ProjectFormProps {
    onSubmit: (data: ProjectFormValues) => void;
    onCancel: () => void;
    initialValues?: ProjectFormValues;
    submitLabel?: string;
}

function ProjectForm({
    onSubmit,
    onCancel,
    initialValues,
    submitLabel = "Create Project",
}: ProjectFormProps) {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<ProjectFormValues>({
        resolver: zodResolver(projectSchema),
        defaultValues: initialValues ?? {
            name: "",
            description: "",
            status: "planning",
            startDate: "",
            dueDate: "",
        },
    });

    useEffect(() => {
        reset(
            initialValues ?? {
                name: "",
                description: "",
                status: "planning",
                startDate: "",
                dueDate: "",
            },
        );
    }, [initialValues, reset]);

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Project Name */}
            <div>
                <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium text-slate-700"
                >
                    Project Name
                </label>

                <input
                    id="name"
                    type="text"
                    placeholder="Enter project name"
                    {...register("name")}
                    className="w-full rounded-lg border border-border bg-white px-4 py-3 text-sm outline-none transition focus:border-primary-600 focus:ring-2 focus:ring-primary-100"
                />

                {errors.name && (
                    <p className="mt-1 text-sm text-danger">
                        {errors.name.message}
                    </p>
                )}
            </div>

            {/* Description */}
            <div>
                <label
                    htmlFor="description"
                    className="mb-2 block text-sm font-medium text-slate-700"
                >
                    Description
                </label>

                <textarea
                    id="description"
                    rows={4}
                    placeholder="Describe your project..."
                    {...register("description")}
                    className="w-full resize-none rounded-lg border border-border bg-white px-4 py-3 text-sm outline-none transition focus:border-primary-600 focus:ring-2 focus:ring-primary-100"
                />

                {errors.description && (
                    <p className="mt-1 text-sm text-danger">
                        {errors.description.message}
                    </p>
                )}
            </div>

            {/* Status */}
            <div>
                <label
                    htmlFor="status"
                    className="mb-2 block text-sm font-medium text-slate-700"
                >
                    Status
                </label>

                <select
                    id="status"
                    {...register("status")}
                    className="w-full rounded-lg border border-border bg-white px-4 py-3 text-sm outline-none transition focus:border-primary-600 focus:ring-2 focus:ring-primary-100"
                >
                    <option value="planning">Planning</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                    <option value="on-hold">On Hold</option>
                </select>

                {errors.status && (
                    <p className="mt-1 text-sm text-danger">
                        {errors.status.message}
                    </p>
                )}
            </div>

            {/* Dates */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                    <label
                        htmlFor="startDate"
                        className="mb-2 block text-sm font-medium text-slate-700"
                    >
                        Start Date
                    </label>

                    <input
                        id="startDate"
                        type="date"
                        {...register("startDate")}
                        className="w-full rounded-lg border border-border bg-white px-4 py-3 text-sm outline-none transition focus:border-primary-600 focus:ring-2 focus:ring-primary-100"
                    />

                    {errors.startDate && (
                        <p className="mt-1 text-sm text-danger">
                            {errors.startDate.message}
                        </p>
                    )}
                </div>

                <div>
                    <label
                        htmlFor="dueDate"
                        className="mb-2 block text-sm font-medium text-slate-700"
                    >
                        Due Date
                    </label>

                    <input
                        id="dueDate"
                        type="date"
                        {...register("dueDate")}
                        className="w-full rounded-lg border border-border bg-white px-4 py-3 text-sm outline-none transition focus:border-primary-600 focus:ring-2 focus:ring-primary-100"
                    />

                    {errors.dueDate && (
                        <p className="mt-1 text-sm text-danger">
                            {errors.dueDate.message}
                        </p>
                    )}
                </div>
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-3 border-t border-border pt-5">
                <button
                    type="button"
                    onClick={onCancel}
                    className="rounded-lg border border-border px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                >
                    Cancel
                </button>

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="rounded-lg bg-primary-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {submitLabel}
                </button>
            </div>
        </form>
    );
}

export default ProjectForm;
