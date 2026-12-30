import {
    MoreHorizontal,
    Mail,
    CalendarDays,
    ShieldCheck,
    Pencil,
    Trash2,
} from "lucide-react";

import type { TeamMember } from "../../../types/team";

interface TeamMemberCardProps {
    member: TeamMember;
    onEdit: (member: TeamMember) => void;
    onDelete: (member: TeamMember) => void;
}

const roleStyles = {
    owner: "bg-purple-50 text-purple-700",
    admin: "bg-blue-50 text-blue-700",
    member: "bg-slate-100 text-slate-700",
};

function TeamMemberCard({ member, onEdit, onDelete }: TeamMemberCardProps) {
    return (
        <div className="rounded-xl border border-border bg-white p-5 transition hover:shadow-sm">
            {/* Header */}
            <div className="flex items-start justify-between">
                <div
                    className={`flex h-12 w-12 items-center justify-center rounded-full text-sm font-bold ${member.avatarColor}`}
                >
                    {member.initials}
                </div>

                <div className="group relative">
                    <button
                        type="button"
                        className="rounded-lg p-2 text-muted transition hover:bg-slate-100 hover:text-foreground"
                        aria-label={`Actions for ${member.name}`}
                    >
                        <MoreHorizontal size={20} />
                    </button>

                    <div className="invisible absolute right-0 top-full z-10 mt-1 w-42 rounded-lg border border-border bg-white p-1 opacity-0 shadow-lg transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                        <button
                            type="button"
                            onClick={() => onEdit(member)}
                            className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-slate-700 transition hover:bg-slate-50"
                        >
                            <Pencil size={16} />
                            Edit Member
                        </button>

                        <button
                            type="button"
                            onClick={() => onDelete(member)}
                            className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-danger transition hover:bg-red-50"
                        >
                            <Trash2 size={16} />
                            Remove Member
                        </button>
                    </div>
                </div>
            </div>

            {/* Member Info */}
            <div className="mt-4">
                <h3 className="font-semibold text-foreground">{member.name}</h3>

                <div className="mt-2 flex items-center gap-2 text-sm text-muted">
                    <Mail size={15} />
                    <span className="truncate">{member.email}</span>
                </div>
            </div>

            {/* Role and Status */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
                <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${roleStyles[member.role]}`}
                >
                    <ShieldCheck size={13} />
                    {member.role}
                </span>

                <span
                    className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${
                        member.status === "active"
                            ? "bg-green-50 text-green-700"
                            : "bg-orange-50 text-orange-700"
                    }`}
                >
                    {member.status}
                </span>
            </div>

            {/* Joined Date */}
            <div className="mt-5 flex items-center gap-2 border-t border-border pt-4 text-xs text-muted">
                <CalendarDays size={14} />

                <span>Joined {member.joinedAt}</span>
            </div>
        </div>
    );
}

export default TeamMemberCard;
