import type { Task } from "../types/task";

export type TaskAssignee = Task["assignee"];

export const assignees: TaskAssignee[] = [
    {
        id: "user-1",
        name: "Sarah Johnson",
        initials: "SJ",
        avatarColor: "bg-purple-100 text-purple-700",
    },
    {
        id: "user-2",
        name: "Michael Chen",
        initials: "MC",
        avatarColor: "bg-blue-100 text-blue-700",
    },
    {
        id: "user-3",
        name: "Emily Davis",
        initials: "ED",
        avatarColor: "bg-pink-100 text-pink-700",
    },
    {
        id: "user-4",
        name: "James Wilson",
        initials: "JW",
        avatarColor: "bg-orange-100 text-orange-700",
    },
    {
        id: "user-5",
        name: "David Brown",
        initials: "DB",
        avatarColor: "bg-green-100 text-green-700",
    },
];
