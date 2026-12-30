import { useMemo, useState } from "react";
import { Users, UserCheck, Mail, UserPlus } from "lucide-react";

import { useTeamStore } from "../../../store/team-store";
import { useNotificationsStore } from "../../../store/notification-store";

import TeamMemberCard from "../components/TeamMemberCard";
import TeamFilters from "../components/TeamFilters";
import TeamMemberForm from "../components/TeamMemberForm";
import ProjectModal from "../../projects/components/ProjectModal";
import ConfirmationModal from "../../../components/common/ConfirmationModal";

import type { UserRole } from "../../../types";
import type { TeamMember, TeamMemberStatus } from "../../../types/team";
import type { TeamMemberFormValues } from "../schemas/team-schema";

function TeamPage() {
    const members = useTeamStore((state) => state.members);
    const addMember = useTeamStore((state) => state.addMember);
    const addNotification = useNotificationsStore(
        (state) => state.addNotification,
    );
    const updateMember = useTeamStore((state) => state.updateMember);
    const deleteMember = useTeamStore((state) => state.deleteMember);
    const [deletingMember, setDeletingMember] = useState<TeamMember | null>(
        null,
    );

    const [createError, setCreateError] = useState("");
    const [updateError, setUpdateError] = useState("");
    const [deleteError, setDeleteError] = useState("");

    const [searchQuery, setSearchQuery] = useState("");
    const [roleFilter, setRoleFilter] = useState<UserRole | "all">("all");
    const [statusFilter, setStatusFilter] = useState<TeamMemberStatus | "all">(
        "all",
    );

    const filteredMembers = useMemo(() => {
        return members.filter((member) => {
            const matchesSearch =
                member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                member.email.toLowerCase().includes(searchQuery.toLowerCase());

            const matchesRole =
                roleFilter === "all" || member.role === roleFilter;

            const matchesStatus =
                statusFilter === "all" || member.status === statusFilter;

            return matchesSearch && matchesRole && matchesStatus;
        });
    }, [members, searchQuery, roleFilter, statusFilter]);

    const activeMembers = members.filter(
        (member) => member.status === "active",
    ).length;

    const invitedMembers = members.filter(
        (member) => member.status === "invited",
    ).length;

    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [editingMember, setEditingMember] = useState<TeamMember | null>(null);

    const handleClearFilters = () => {
        setSearchQuery("");
        setRoleFilter("all");
        setStatusFilter("all");
    };

    const isEmailAlreadyUsed = (email: string, excludeId?: string) => {
        return members.some(
            (member) =>
                member.email.toLowerCase() === email.trim().toLowerCase() &&
                member.id !== excludeId,
        );
    };

    const handleCreateMember = (values: TeamMemberFormValues) => {
        if (isEmailAlreadyUsed(values.email)) {
            setCreateError(
                "This email address is already used by another member.",
            );
            return;
        }

        setCreateError("");
        const nameParts = values.name.trim().split(/\s+/);

        const initials = nameParts
            .slice(0, 2)
            .map((part) => part[0].toUpperCase())
            .join("");

        const avatarColors = [
            "bg-purple-100 text-purple-700",
            "bg-blue-100 text-blue-700",
            "bg-pink-100 text-pink-700",
            "bg-orange-100 text-orange-700",
            "bg-green-100 text-green-700",
        ];

        const member = {
            id: crypto.randomUUID(),
            name: values.name.trim(),
            email: values.email.trim().toLowerCase(),
            initials,
            avatarColor:
                avatarColors[Math.floor(Math.random() * avatarColors.length)],
            role: values.role,
            status: values.status,
            joinedAt: new Date().toISOString().slice(0, 10),
        };

        addMember(member);

        addNotification({
            id: crypto.randomUUID(),
            title: "New Team Member",
            message: `${member.name} has joined your team.`,
            type: "team",
            isRead: false,
            createdAt: new Date().toISOString(),
        });

        setIsAddModalOpen(false);
    };

    const handleEditMember = (member: TeamMember) => {
        setUpdateError("");
        setEditingMember(member);
    };

    const editingMemberValues = useMemo(() => {
        if (!editingMember) return undefined;

        return {
            name: editingMember.name,
            email: editingMember.email,
            role: editingMember.role,
            status: editingMember.status,
        };
    }, [editingMember]);

    const handleUpdateMember = (values: TeamMemberFormValues) => {
        if (!editingMember) return;

        if (isEmailAlreadyUsed(values.email, editingMember.id)) {
            setUpdateError(
                "This email address is already used by another member.",
            );
            return;
        }

        const ownersCount = members.filter(
            (member) => member.role === "owner",
        ).length;

        if (
            editingMember.role === "owner" &&
            values.role !== "owner" &&
            ownersCount === 1
        ) {
            setUpdateError(
                "You cannot change the role of the last owner. Assign the owner role to another team member first.",
            );

            return;
        }

        setUpdateError("");

        const nameParts = values.name.trim().split(/\s+/);

        const initials = nameParts
            .slice(0, 2)
            .map((part) => part[0].toUpperCase())
            .join("");

        updateMember(editingMember.id, {
            name: values.name.trim(),
            email: values.email.trim().toLowerCase(),
            role: values.role,
            status: values.status,
            initials,
        });

        addNotification({
            id: crypto.randomUUID(),
            title: "Team Member Updated",
            message: `The team member "${values.name.trim()}" has been updated successfully.`,
            type: "team",
            isRead: false,
            createdAt: new Date().toISOString(),
        });

        setEditingMember(null);
    };

    const handleDeleteMember = (member: TeamMember) => {
        setDeleteError("");

        const ownersCount = members.filter(
            (item) => item.role === "owner",
        ).length;

        if (member.role === "owner" && ownersCount === 1) {
            setDeleteError(
                "You cannot remove the last owner. Assign the owner role to another team member before removing this member.",
            );

            return;
        }

        setDeletingMember(member);
    };

    const confirmDeleteMember = () => {
        if (!deletingMember) return;

        const deletedMemberName = deletingMember.name;

        deleteMember(deletingMember.id);

        addNotification({
            id: crypto.randomUUID(),
            title: "Team Member Removed",
            message: `${deletedMemberName} has been removed from your team.`,
            type: "team",
            isRead: false,
            createdAt: new Date().toISOString(),
        });

        setDeletingMember(null);
    };

    return (
        <div className="mx-auto max-w-[1600px] space-y-7">
            {/* Page Header */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-foreground">
                        Team
                    </h1>

                    <p className="mt-2 text-sm text-muted">
                        Manage your team members and their roles.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => {
                        setCreateError("");
                        setIsAddModalOpen(true);
                    }}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary-600 px-4 text-sm font-semibold text-white transition hover:bg-primary-700"
                >
                    <UserPlus size={18} />
                    Invite Member
                </button>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-border bg-white p-5">
                    <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-muted">
                            Total Members
                        </p>

                        <Users size={20} className="text-primary-600" />
                    </div>

                    <p className="mt-3 text-2xl font-bold text-foreground">
                        {members.length}
                    </p>
                </div>

                <div className="rounded-xl border border-border bg-white p-5">
                    <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-muted">
                            Active Members
                        </p>

                        <UserCheck size={20} className="text-green-600" />
                    </div>

                    <p className="mt-3 text-2xl font-bold text-foreground">
                        {activeMembers}
                    </p>
                </div>

                <div className="rounded-xl border border-border bg-white p-5">
                    <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-muted">
                            Pending Invitations
                        </p>

                        <Mail size={20} className="text-orange-600" />
                    </div>

                    <p className="mt-3 text-2xl font-bold text-foreground">
                        {invitedMembers}
                    </p>
                </div>
            </div>

            {/* Filters */}
            <TeamFilters
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                roleFilter={roleFilter}
                onRoleChange={setRoleFilter}
                statusFilter={statusFilter}
                onStatusChange={setStatusFilter}
                onClearFilters={handleClearFilters}
            />

            {deleteError && (
                <div
                    role="alert"
                    className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                >
                    {deleteError}
                </div>
            )}

            {/* Members Grid */}
            {filteredMembers.length > 0 ? (
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {filteredMembers.map((member) => (
                        <TeamMemberCard
                            key={member.id}
                            member={member}
                            onEdit={handleEditMember}
                            onDelete={handleDeleteMember}
                        />
                    ))}
                </div>
            ) : (
                <div className="rounded-xl border border-dashed border-border bg-white px-6 py-16 text-center">
                    <Users size={36} className="mx-auto text-slate-300" />

                    <h3 className="mt-4 font-semibold text-foreground">
                        No members found
                    </h3>

                    <p className="mt-2 text-sm text-muted">
                        Try changing your search or filter criteria.
                    </p>

                    <button
                        type="button"
                        onClick={handleClearFilters}
                        className="mt-4 text-sm font-semibold text-primary-600 hover:text-primary-700"
                    >
                        Clear Filters
                    </button>
                </div>
            )}

            <ProjectModal
                isOpen={isAddModalOpen}
                title="Invite Team Member"
                onClose={() => setIsAddModalOpen(false)}
            >
                <TeamMemberForm
                    submitLabel="Invite Member"
                    serverError={createError}
                    onSubmit={handleCreateMember}
                    onCancel={() => {
                        setCreateError("");
                        setIsAddModalOpen(false);
                    }}
                />
            </ProjectModal>

            <ProjectModal
                isOpen={editingMember !== null}
                title="Edit Team Member"
                onClose={() => setEditingMember(null)}
            >
                {editingMember && (
                    <TeamMemberForm
                        initialValues={editingMemberValues}
                        submitLabel="Save Changes"
                        serverError={updateError}
                        onSubmit={handleUpdateMember}
                        onCancel={() => {
                            setUpdateError("");
                            setEditingMember(null);
                        }}
                    />
                )}
            </ProjectModal>

            <ConfirmationModal
                isOpen={deletingMember !== null}
                title="Remove Team Member"
                message={`Are you sure you want to remove ${deletingMember?.name} from your team? This action cannot be undone.`}
                confirmLabel="Remove Member"
                onConfirm={confirmDeleteMember}
                onCancel={() => setDeletingMember(null)}
            />
        </div>
    );
}

export default TeamPage;
