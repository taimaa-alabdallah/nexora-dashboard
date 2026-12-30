import { useState } from "react";
import { Link } from "react-router-dom";
import {
    CalendarDays,
    CheckCircle2,
    MoreHorizontal,
    Pencil,
    Trash2,
} from "lucide-react";

import type { Project } from "../../../types/project";

interface ProjectCardProps {
    project: Project;
    onEdit: (project: Project) => void;
    onDelete: (project: Project) => void;
}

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

function ProjectCard({ project, onEdit, onDelete }: ProjectCardProps) {
    const status = statusConfig[project.status];
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <article className="group rounded-2xl border border-border bg-white p-5 transition-all duration-200 hover:-translate-y-1 hover:border-primary-200 hover:shadow-lg hover:shadow-slate-200/50">
            {/* Card Header */}
            <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-lg font-bold text-primary-700">
                        {project.name.charAt(0)}
                    </div>

                    <div className="min-w-0">
                        <h3 className="truncate font-bold text-foreground">
                            {project.name}
                        </h3>

                        <p className="mt-1 text-xs text-muted">
                            {project.tasksCount} tasks
                        </p>
                    </div>
                </div>

                {/* Options Menu */}
                <div className="relative">
                    <button
                        type="button"
                        aria-label={`More options for ${project.name}`}
                        aria-expanded={isMenuOpen}
                        onClick={() => setIsMenuOpen((prev) => !prev)}
                        className="rounded-lg p-2 text-muted transition hover:bg-slate-100"
                    >
                        <MoreHorizontal size={20} />
                    </button>

                    {isMenuOpen && (
                        <div className="absolute right-0 top-full z-20 mt-2 w-40 rounded-xl border border-border bg-white p-1 shadow-lg">
                            <button
                                type="button"
                                onClick={() => {
                                    onEdit(project);
                                    setIsMenuOpen(false);
                                }}
                                className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-slate-700 transition hover:bg-slate-50"
                            >
                                <Pencil size={16} />
                                Edit Project
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    onDelete(project);
                                    setIsMenuOpen(false);
                                }}
                                className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-danger transition hover:bg-red-50"
                            >
                                <Trash2 size={16} />
                                Delete Project
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* Description */}
            <p className="mt-5 min-h-12 text-sm leading-6 text-muted">
                {project.description}
            </p>

            {/* Status */}
            <div className="mt-4">
                <span
                    className={`inline-flex rounded-lg px-3 py-1.5 text-xs font-semibold ${status.className}`}
                >
                    {status.label}
                </span>
            </div>

            {/* Progress */}
            <div className="mt-6">
                <div className="mb-2 flex items-center justify-between">
                    <span className="text-xs font-medium text-muted">
                        Progress
                    </span>

                    <span className="text-sm font-bold text-foreground">
                        {project.progress}%
                    </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                        className="h-full rounded-full bg-primary-600 transition-all duration-500"
                        style={{ width: `${project.progress}%` }}
                    />
                </div>

                <p className="mt-2 text-xs text-muted">
                    {project.completedTasks} of {project.tasksCount} tasks
                    completed
                </p>
            </div>

            {/* Divider */}
            <div className="my-5 border-t border-border" />

            {/* Project Footer */}
            <div className="flex items-center justify-between gap-3">
                <div className="flex items-center">
                    {project.members.slice(0, 3).map((member, index) => (
                        <div
                            key={member.id}
                            title={member.name}
                            className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-white text-[10px] font-bold ${member.avatarColor} ${
                                index > 0 ? "-ml-2" : ""
                            }`}
                        >
                            {member.initials}
                        </div>
                    ))}

                    {project.members.length > 3 && (
                        <span className="ml-2 text-xs text-muted">
                            +{project.members.length - 3}
                        </span>
                    )}
                </div>

                <div className="flex flex-col items-end gap-1 text-xs text-muted">
                    <span className="flex items-center gap-1">
                        <CalendarDays size={13} />
                        {project.dueDate}
                    </span>

                    <span className="flex items-center gap-1">
                        <CheckCircle2 size={13} />
                        {project.completedTasks}/{project.tasksCount}
                    </span>
                </div>
            </div>

            {/* Details Link */}
            <Link
                to={`/projects/${project.id}`}
                className="mt-5 flex w-full items-center justify-center rounded-xl border border-border py-2.5 text-sm font-semibold text-foreground transition hover:border-primary-600 hover:bg-primary-50 hover:text-primary-700"
            >
                View Project
            </Link>
        </article>
    );
}

export default ProjectCard;
