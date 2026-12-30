import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
    teamMemberSchema,
    type TeamMemberFormValues,
} from "../schemas/team-schema";

interface TeamMemberFormProps {
    initialValues?: TeamMemberFormValues;
    submitLabel?: string;
    serverError?: string;
    onSubmit: (values: TeamMemberFormValues) => void;
    onCancel: () => void;
}

const defaultValues: TeamMemberFormValues = {
    name: "",
    email: "",
    role: "member",
    status: "invited",
};

function TeamMemberForm({
    initialValues,
    submitLabel = "Add Member",
    serverError,
    onSubmit,
    onCancel,
}: TeamMemberFormProps) {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<TeamMemberFormValues>({
        resolver: zodResolver(teamMemberSchema),
        defaultValues: initialValues ?? defaultValues,
    });

    useEffect(() => {
        reset(initialValues ?? defaultValues);
    }, [initialValues, reset]);

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Name */}
            <div>
                <label
                    htmlFor="member-name"
                    className="mb-2 block text-sm font-medium text-foreground"
                >
                    Full Name
                </label>

                <input
                    id="member-name"
                    type="text"
                    {...register("name")}
                    placeholder="Enter full name"
                    className="h-11 w-full rounded-lg border border-border px-3 text-sm outline-none transition focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                />

                {errors.name && (
                    <p className="mt-1.5 text-xs text-red-600">
                        {errors.name.message}
                    </p>
                )}
            </div>

            {/* Email */}
            <div>
                <label
                    htmlFor="member-email"
                    className="mb-2 block text-sm font-medium text-foreground"
                >
                    Email Address
                </label>

                <input
                    id="member-email"
                    type="email"
                    {...register("email")}
                    placeholder="name@example.com"
                    className="h-11 w-full rounded-lg border border-border px-3 text-sm outline-none transition focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                />

                {errors.email && (
                    <p className="mt-1.5 text-xs text-red-600">
                        {errors.email.message}
                    </p>
                )}
            </div>

            {/* Role */}
            <div>
                <label
                    htmlFor="member-role"
                    className="mb-2 block text-sm font-medium text-foreground"
                >
                    Role
                </label>

                <select
                    id="member-role"
                    {...register("role")}
                    className="h-11 w-full rounded-lg border border-border bg-white px-3 text-sm outline-none transition focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                >
                    <option value="owner">Owner</option>
                    <option value="admin">Admin</option>
                    <option value="member">Member</option>
                </select>

                {errors.role && (
                    <p className="mt-1.5 text-xs text-red-600">
                        {errors.role.message}
                    </p>
                )}
            </div>

            {/* Status */}
            <div>
                <label
                    htmlFor="member-status"
                    className="mb-2 block text-sm font-medium text-foreground"
                >
                    Status
                </label>

                <select
                    id="member-status"
                    {...register("status")}
                    className="h-11 w-full rounded-lg border border-border bg-white px-3 text-sm outline-none transition focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                >
                    <option value="active">Active</option>
                    <option value="invited">Invited</option>
                </select>

                {errors.status && (
                    <p className="mt-1.5 text-xs text-red-600">
                        {errors.status.message}
                    </p>
                )}
            </div>

            {serverError && (
                <div
                    role="alert"
                    className="rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-700"
                >
                    {serverError}
                </div>
            )}

            {/* Actions */}
            <div className="flex justify-end gap-3 border-t border-border pt-4">
                <button
                    type="button"
                    onClick={onCancel}
                    className="h-10 rounded-lg border border-border px-4 text-sm font-medium text-foreground transition hover:bg-slate-50"
                >
                    Cancel
                </button>

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="h-10 rounded-lg bg-primary-600 px-5 text-sm font-semibold text-white transition hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {isSubmitting ? "Saving..." : submitLabel}
                </button>
            </div>
        </form>
    );
}

export default TeamMemberForm;
