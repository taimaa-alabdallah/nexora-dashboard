import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CalendarDays, MoreHorizontal } from "lucide-react";

import { useProjectsStore } from "../../../store/projects-store";
import { useTasksStore } from "../../../store/tasks-store";

import ProjectOverview from "../components/ProjectOverview";
import ProjectTeam from "../components/ProjectTeam";
import ProjectTasks from "../components/ProjectTasks";

const statusConfig = {
    planning: {
        label: "Planning",
        className: "bg-blue-50 text-blue-700",
    },
    "in-progress": {
        label: "In Progress",
        className: "bg-purple-50 text-purple-700",
    },
    completed: {
        label: "Completed",
        className: "bg-green-50 text-green-700",
    },
    "on-hold": {
        label: "On Hold",
        className: "bg-orange-50 text-orange-700",
    },
};

function ProjectDetailsPage() {
    const { projectId } = useParams<{ projectId: string }>();

    const projects = useProjectsStore((state) => state.projects);

    const project = projects.find((item) => item.id === projectId);

    const tasks = useTasksStore((state) => state.tasks);    
    
    if (!project) {
        return (
            <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
                <h2 className="text-2xl font-bold text-foreground">
                    Project Not Found
                </h2>

                <p className="mt-2 text-sm text-muted">
                    The project you're looking for doesn't exist.
                </p>

                <Link
                    to="/projects"
                    className="mt-5 rounded-xl bg-primary-600 px-5 py-3 text-sm font-semibold text-white hover:bg-primary-700"
                >
                    Back to Projects
                </Link>
            </div>
        );
    }

    const status = statusConfig[project.status];

    return (
        <div className="mx-auto max-w-[1600px] space-y-6">
            {/* Breadcrumb */}
            <Link
                to="/projects"
                className="inline-flex items-center gap-2 text-sm font-medium text-muted transition hover:text-primary-600"
            >
                <ArrowLeft size={17} />
                Back to Projects
            </Link>

            {/* Project Header */}
            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-white p-5 sm:flex-row sm:items-center sm:p-6">
                <div className="flex min-w-0 items-start gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary-50 text-2xl font-bold text-primary-700">
                        {project.name.charAt(0)}
                    </div>

                    <div className="min-w-0">
                        <h2 className="text-xl font-bold text-foreground sm:text-2xl">
                            {project.name}
                        </h2>

                        <div className="mt-3 flex flex-wrap items-center gap-3">
                            <span
                                className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${status.className}`}
                            >
                                {status.label}
                            </span>

                            <span className="flex items-center gap-1.5 text-xs text-muted">
                                <CalendarDays size={14} />
                                Due {project.dueDate}
                            </span>
                        </div>
                    </div>
                </div>

                <button
                    type="button"
                    aria-label="Project options"
                    className="self-start rounded-xl border border-border p-3 text-muted transition hover:bg-slate-50"
                >
                    <MoreHorizontal size={20} />
                </button>
            </div>

            {/* Project Content */}
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
                <div className="space-y-6 xl:col-span-2">
                    <ProjectOverview project={project} />
                    <ProjectTasks
                        tasks={tasks.filter(
                            (task) => task.projectId === project.id,
                        )}
                    />
                </div>

                <div className="xl:col-span-1">
                    <ProjectTeam project={project} />
                </div>
            </div>
        </div>
    );
}

export default ProjectDetailsPage;
