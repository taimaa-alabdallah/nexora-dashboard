import { Users, Mail } from "lucide-react";
import type { Project } from "../../../types/project";

interface ProjectTeamProps {
    project: Project;
}

function ProjectTeam({ project }: ProjectTeamProps) {
    return (
        <div className="rounded-2xl border border-border bg-white p-6">
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-base font-bold text-foreground">
                        Project Team
                    </h3>

                    <p className="mt-1 text-sm text-muted">
                        Members working on this project
                    </p>
                </div>

                <div className="flex items-center gap-1.5 rounded-lg bg-primary-50 px-3 py-2 text-xs font-semibold text-primary-700">
                    <Users size={15} />
                    {project.members.length} Members
                </div>
            </div>

            <div className="mt-5 space-y-4">
                {project.members.map((member, index) => (
                    <div
                        key={member.id}
                        className="flex items-center justify-between gap-3"
                    >
                        <div className="flex min-w-0 items-center gap-3">
                            <div
                                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold ${member.avatarColor}`}
                            >
                                {member.initials}
                            </div>

                            <div className="min-w-0">
                                <p className="truncate text-sm font-semibold text-foreground">
                                    {member.name}
                                </p>

                                <p className="mt-1 text-xs text-muted">
                                    {index === 0
                                        ? "Project Lead"
                                        : "Team Member"}
                                </p>
                            </div>
                        </div>

                        <button
                            type="button"
                            aria-label={`Contact ${member.name}`}
                            className="rounded-lg p-2 text-muted transition hover:bg-slate-100 hover:text-primary-600"
                        >
                            <Mail size={17} />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ProjectTeam;
