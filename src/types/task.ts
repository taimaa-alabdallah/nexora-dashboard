
export type TaskStatus = "todo" | "in-progress" | "review" | "completed";

export type TaskPriority = "low" | "medium" | "high";

export interface Task {
    id: string;
    projectId: string;
    title: string;
    description: string;
    status: TaskStatus;
    priority: TaskPriority;
    assignee: {
        id: string;
        name: string;
        initials: string;
        avatarColor: string;
    };
    dueDate: string;
    completedAt?: string;
}
