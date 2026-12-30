export type ProjectStatus =
    | "planning"
    | "in-progress"
    | "completed"
    | "on-hold";

export interface ProjectMember {
    id: string;
    name: string;
    initials: string;
    avatarColor: string;
}

export interface Project {
    id: string;
    name: string;
    description: string;
    status: ProjectStatus;
    progress: number;
    startDate: string;
    dueDate: string;
    members: ProjectMember[];
    tasksCount: number;
    completedTasks: number;
}
