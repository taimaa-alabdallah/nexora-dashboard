import type { Project } from "../types/project";

export const projects: Project[] = [
    {
        id: "project-1",
        name: "Website Redesign",
        description:
            "Redesign the company website with a modern interface and improved user experience.",
        status: "in-progress",
        progress: 50,
        startDate: "2026-12-01",
        dueDate: "2027-01-15",
        members: [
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
        ],
        tasksCount: 6,
        completedTasks: 3,
    },
    {
        id: "project-2",
        name: "Mobile Application",
        description:
            "Develop a cross-platform mobile application for managing customer accounts.",
        status: "in-progress",
        progress: 25,
        startDate: "2026-11-20",
        dueDate: "2027-02-10",
        members: [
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
                id: "user-4",
                name: "James Wilson",
                initials: "JW",
                avatarColor: "bg-orange-100 text-orange-700",
            },
        ],
        tasksCount: 4,
        completedTasks: 1,
    },
    {
        id: "project-3",
        name: "Marketing Campaign",
        description:
            "Plan and execute a digital marketing campaign for the upcoming product launch.",
        status: "planning",
        progress: 0,
        startDate: "2026-12-20",
        dueDate: "2027-02-20",
        members: [
            {
                id: "user-3",
                name: "Emily Davis",
                initials: "ED",
                avatarColor: "bg-pink-100 text-pink-700",
            },
            {
                id: "user-5",
                name: "David Brown",
                initials: "DB",
                avatarColor: "bg-green-100 text-green-700",
            },
        ],
        tasksCount: 3,
        completedTasks: 0,
    },
    {
        id: "project-4",
        name: "E-commerce Platform",
        description:
            "Build an online shopping platform with product management and checkout features.",
        status: "completed",
        progress: 100,
        startDate: "2026-09-01",
        dueDate: "2026-12-10",
        members: [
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
        ],
        tasksCount: 4,
        completedTasks: 4,
    },
    {
        id: "project-5",
        name: "Analytics Dashboard",
        description:
            "Create an analytics dashboard to visualize business performance and key metrics.",
        status: "on-hold",
        progress: 33,
        startDate: "2026-10-15",
        dueDate: "2027-01-30",
        members: [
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
                id: "user-5",
                name: "David Brown",
                initials: "DB",
                avatarColor: "bg-green-100 text-green-700",
            },
        ],
        tasksCount: 3,
        completedTasks: 1,
    },
    {
        id: "project-6",
        name: "Brand Identity",
        description:
            "Develop a consistent visual identity including logo, typography, and brand guidelines.",
        status: "in-progress",
        progress: 33,
        startDate: "2026-12-22",
        dueDate: "2027-02-05",
        members: [
            {
                id: "user-1",
                name: "Sarah Johnson",
                initials: "SJ",
                avatarColor: "bg-purple-100 text-purple-700",
            },
            {
                id: "user-3",
                name: "Emily Davis",
                initials: "ED",
                avatarColor: "bg-pink-100 text-pink-700",
            },
            {
                id: "user-5",
                name: "David Brown",
                initials: "DB",
                avatarColor: "bg-green-100 text-green-700",
            },
        ],
        tasksCount: 3,
        completedTasks: 1,
    },
];
