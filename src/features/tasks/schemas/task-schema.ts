import { z } from "zod";

export const taskSchema = z.object({
    title: z
        .string()
        .min(3, "Task title must be at least 3 characters")
        .max(100, "Task title cannot exceed 100 characters"),

    description: z
        .string()
        .min(10, "Description must be at least 10 characters")
        .max(300, "Description cannot exceed 300 characters"),

    projectId: z.string().min(1, "Please select a project"),

    assigneeId: z.string().min(1, "Please select an assignee"),

    status: z.enum(["todo", "in-progress", "review", "completed"]),

    priority: z.enum(["low", "medium", "high"]),

    dueDate: z
        .string()
        .min(1, "Due date is required")
        .refine(
            (value) => !Number.isNaN(new Date(`${value}T00:00:00`).getTime()),
            "Please enter a valid due date",
        ),
});

export type TaskFormValues = z.infer<typeof taskSchema>;
