import { CalendarDays, CheckCircle2, Clock3, FolderKanban } from "lucide-react";

import type { Project } from "../../../types/project";

interface ProjectOverviewProps {
    project: Project;
}

function ProjectOverview({ project }: ProjectOverviewProps) {        
    return (
        <div className="space-y-6">
            {/* Description */}
            <div className="rounded-2xl border border-border bg-white p-6">
                <h3 className="text-base font-bold text-foreground">
                    About this project
                </h3>

                <p className="mt-3 text-sm leading-7 text-muted">
                    {project.description}
                </p>
            </div>

            {/* Progress */}
            <div className="rounded-2xl border border-border bg-white p-6">
                <div className="flex items-center justify-between gap-3">
                    <div>
                        <h3 className="text-base font-bold text-foreground">
                            Project Progress
                        </h3>

                        <p className="mt-1 text-sm text-muted">
                            Overall project completion
                        </p>
                    </div>

                    <span className="text-2xl font-bold text-primary-600">
                        {project.progress}%
                    </span>
                </div>

                <div className="mt-5 h-3 overflow-hidden rounded-full bg-slate-100">
                    <div
                        className="h-full rounded-full bg-primary-600 transition-all duration-500"
                        style={{ width: `${project.progress}%` }}
                    />
                </div>

                <div className="mt-3 flex justify-between text-xs text-muted">
                    <span>{project.completedTasks} tasks completed</span>

                    <span>{project.tasksCount} total tasks</span>
                </div>
            </div>

            {/* Project Details */}
            <div className="rounded-2xl border border-border bg-white p-6">
                <h3 className="text-base font-bold text-foreground">
                    Project Information
                </h3>

                <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                            <CalendarDays size={19} />
                        </div>

                        <div>
                            <p className="text-xs text-muted">Start Date</p>
                            <p className="mt-1 text-sm font-semibold text-foreground">
                                {project.startDate}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                            <Clock3 size={19} />
                        </div>

                        <div>
                            <p className="text-xs text-muted">Due Date</p>
                            <p className="mt-1 text-sm font-semibold text-foreground">
                                {project.dueDate}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-green-600">
                            <CheckCircle2 size={19} />
                        </div>

                        <div>
                            <p className="text-xs text-muted">
                                Completed Tasks
                            </p>
                            <p className="mt-1 text-sm font-semibold text-foreground">
                                {project.completedTasks}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                            <FolderKanban size={19} />
                        </div>

                        <div>
                            <p className="text-xs text-muted">Total Tasks</p>
                            <p className="mt-1 text-sm font-semibold text-foreground">
                                {project.tasksCount}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ProjectOverview;
