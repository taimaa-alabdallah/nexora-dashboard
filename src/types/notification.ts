export type NotificationType = "task" | "project" | "team" | "system";

export interface Notification {
    id: string;
    title: string;
    message: string;
    type: NotificationType;
    isRead: boolean;
    createdAt: string;
}
