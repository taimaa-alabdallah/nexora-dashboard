import {
    FolderKanban,
    CheckCircle2,
    ListTodo,
    CircleAlert,
    Download,
} from "lucide-react";

import { useProjectsStore } from "../../../store/projects-store";
import { useTasksStore } from "../../../store/tasks-store";

import {
    exportProjectsReport,
    exportTasksReport,
} from "../utils/exportReports";

import TasksByStatusChart from "../components/TasksByStatusChart";
import ProjectPerformanceChart from "../components/ProjectPerformanceChart";
import TeamProductivityChart from "../components/TeamProductivityChart";
import ProjectsByStatusChart from "../components/ProjectsByStatusChart";

function ReportsPage() {
    const projects = useProjectsStore((state) => state.projects);
    const tasks = useTasksStore((state) => state.tasks);

    const handleExportProjects = () => {
        exportProjectsReport(projects);
    };

    const handleExportTasks = () => {
        exportTasksReport(tasks);
    };

    const totalProjects = projects.length;

    const completedProjects = projects.filter(
        (project) => project.status === "completed",
    ).length;

    const totalTasks = tasks.length;

    const completedTasks = tasks.filter(
        (task) => task.status === "completed",
    ).length;

    const overdueTasks = tasks.filter((task) => {
        const today = new Date().toISOString().slice(0, 10);

        return task.dueDate < today && task.status !== "completed";
    }).length;

    const completionRate =
        totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

    const stats = [
        {
            title: "Total Projects",
            value: totalProjects,
            icon: FolderKanban,
            color: "bg-purple-50 text-purple-600",
        },
        {
            title: "Completed Projects",
            value: completedProjects,
            icon: CheckCircle2,
            color: "bg-green-50 text-green-600",
        },
        {
            title: "Total Tasks",
            value: totalTasks,
            icon: ListTodo,
            color: "bg-blue-50 text-blue-600",
        },
        {
            title: "Overdue Tasks",
            value: overdueTasks,
            icon: CircleAlert,
            color: "bg-red-50 text-red-600",
        },
    ];

    return (
        <div className="mx-auto max-w-[1600px] space-y-7">
            {/* Page Header */}
            <div>
                <h1 className="text-2xl font-bold tracking-tight text-foreground">
                    Reports & Analytics
                </h1>

                <p className="mt-2 text-sm text-muted">
                    Track project performance, task completion, and team
                    productivity.
                </p>
            </div>

            {/* Export Reports */}
            <div className="flex flex-wrap items-center gap-3">
                <button
                    type="button"
                    onClick={handleExportProjects}
                    className="inline-flex items-center gap-2 rounded-lg bg-primary-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-primary-700"
                >
                    <Download size={16} />
                    Export Projects
                </button>

                <button
                    type="button"
                    onClick={handleExportTasks}
                    className="inline-flex items-center gap-2 rounded-lg border border-border bg-white px-4 py-2.5 text-sm font-medium text-foreground transition hover:bg-slate-50"
                >
                    <Download size={16} />
                    Export Tasks
                </button>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => {
                    const Icon = stat.icon;

                    return (
                        <div
                            key={stat.title}
                            className="rounded-xl border border-border bg-white p-5"
                        >
                            <div className="flex items-center justify-between">
                                <p className="text-sm font-medium text-muted">
                                    {stat.title}
                                </p>

                                <div
                                    className={`rounded-lg p-2.5 ${stat.color}`}
                                >
                                    <Icon size={20} />
                                </div>
                            </div>

                            <p className="mt-4 text-2xl font-bold text-foreground">
                                {stat.value}
                            </p>
                        </div>
                    );
                })}
            </div>

            {/* Overall Completion */}
            <div className="rounded-xl border border-border bg-white p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h2 className="text-base font-bold text-foreground">
                            Overall Task Completion
                        </h2>

                        <p className="mt-1 text-sm text-muted">
                            Percentage of completed tasks across all projects.
                        </p>
                    </div>

                    <span className="text-2xl font-bold text-primary-600">
                        {completionRate}%
                    </span>
                </div>

                <div className="mt-5 h-3 overflow-hidden rounded-full bg-slate-100">
                    <div
                        className="h-full rounded-full bg-primary-600 transition-all duration-500"
                        style={{ width: `${completionRate}%` }}
                    />
                </div>

                <p className="mt-3 text-sm text-muted">
                    {completedTasks} of {totalTasks} tasks completed
                </p>
            </div>

            {/* Analytics Charts */}
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
                {/* Projects by Status Chart */}
                <ProjectsByStatusChart />
                
                {/* Project Performance Chart */}
                <ProjectPerformanceChart />

                {/* Tasks by Status Chart */}
                <TasksByStatusChart />

                {/* Team Productivity Chart */}
                <TeamProductivityChart />
            </div>
        </div>
    );
}

export default ReportsPage;
