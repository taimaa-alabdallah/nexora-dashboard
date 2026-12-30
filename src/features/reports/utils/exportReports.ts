import type { Project } from "../../../types/project";
import type { Task } from "../../../types/task";

const downloadCSV = (filename: string, rows: string[][]) => {
    const escapeCSV = (value: string | number) => {
        const text = String(value);
        return `"${text.replace(/"/g, '""')}"`;
    };

    const csvContent = [
        rows.map((row) => row.map(escapeCSV).join(",")).join("\n"),
    ].join("\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
        type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = filename;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
};

export const exportProjectsReport = (projects: Project[]) => {
    const rows = [
        [
            "Project Name",
            "Status",
            "Progress",
            "Completed Tasks",
            "Total Tasks",
            "Start Date",
            "Due Date",
        ],
        ...projects.map((project) => [
            project.name,
            project.status,
            `${project.progress}%`,
            String(project.completedTasks),
            String(project.tasksCount),
            project.startDate,
            project.dueDate,
        ]),
    ];

    downloadCSV("projects-report.csv", rows);
};

export const exportTasksReport = (tasks: Task[]) => {
    const rows = [
        [
            "Task Title",
            "Status",
            "Priority",
            "Project ID",
            "Assignee",
            "Due Date",
        ],
        ...tasks.map((task) => [
            task.title,
            task.status,
            task.priority,
            task.projectId,
            task.assignee.name,
            task.dueDate,
        ]),
    ];

    downloadCSV("tasks-report.csv", rows);
};
