import { z } from "zod";

export const teamMemberSchema = z.object({
    name: z
        .string()
        .min(3, "Name must be at least 3 characters")
        .max(50, "Name cannot exceed 50 characters"),

    email: z
        .string()
        .min(1, "Email is required")
        .email("Please enter a valid email address"),

    role: z.enum(["owner", "admin", "member"]),

    status: z.enum(["active", "invited"]),
});

export type TeamMemberFormValues = z.infer<typeof teamMemberSchema>;
