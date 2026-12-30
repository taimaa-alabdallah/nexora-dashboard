import type { Notification } from "../types/notification";

export const initialNotifications: Notification[] = [
    {
        id: "notification-1",
        title: "Task Completed",
        message: "Sarah Johnson completed the Design homepage layout task.",
        type: "task",
        isRead: false,
        createdAt: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
    },
    {
        id: "notification-2",
        title: "New Project",
        message: "A new project named Website Redesign has been created.",
        type: "project",
        isRead: false,
        createdAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    },
    {
        id: "notification-3",
        title: "New Team Member",
        message: "Emily Davis has joined your team.",
        type: "team",
        isRead: false,
        createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
    },
];
