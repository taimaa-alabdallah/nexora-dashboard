import { z } from "zod";

export const projectSchema = z
    .object({
        name: z
            .string()
            .min(3, "Project name must be at least 3 characters")
            .max(50, "Project name cannot exceed 50 characters"),

        description: z
            .string()
            .min(10, "Description must be at least 10 characters")
            .max(300, "Description cannot exceed 300 characters"),

        status: z.enum(["planning", "in-progress", "completed", "on-hold"]),

        startDate: z.string().min(1, "Start date is required"),

        dueDate: z.string().min(1, "Due date is required"),
    })
    .refine((data) => data.dueDate >= data.startDate, {
        message: "Due date must be after or equal to start date",
        path: ["dueDate"],
    });

export type ProjectFormValues = z.infer<typeof projectSchema>;
