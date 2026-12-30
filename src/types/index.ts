export type UserRole = "owner" | "admin" | "member";

export type ProjectStatus =
    | "planning"
    | "in-progress"
    | "completed"
    | "on-hold";

export type TaskStatus = "todo" | "in-progress" | "review" | "completed";

export type Priority = "low" | "medium" | "high";

export type SubscriptionPlan = "free" | "pro" | "enterprise";

export interface Project {
    id: string;
    name: string;
    description: string;
    status: ProjectStatus;
    progress: number;
    startDate: string;
    dueDate: string;
    owner: string;
    members: number;
    color: string;
    createdAt: string;
}

export type CreateProjectData = Omit<Project, "id" | "createdAt">;

export type UpdateProjectData = Partial<CreateProjectData>;
