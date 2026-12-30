import { Search, Filter, X } from "lucide-react";

import type { UserRole } from "../../../types/index";
import type { TeamMemberStatus } from "../../../types/team";

interface TeamFiltersProps {
    searchQuery: string;
    onSearchChange: (value: string) => void;

    roleFilter: UserRole | "all";
    onRoleChange: (value: UserRole | "all") => void;

    statusFilter: TeamMemberStatus | "all";
    onStatusChange: (value: TeamMemberStatus | "all") => void;

    onClearFilters: () => void;
}

function TeamFilters({
    searchQuery,
    onSearchChange,
    roleFilter,
    onRoleChange,
    statusFilter,
    onStatusChange,
    onClearFilters,
}: TeamFiltersProps) {
    const hasActiveFilters =
        searchQuery !== "" || roleFilter !== "all" || statusFilter !== "all";

    return (
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            {/* Search */}
            <div className="relative flex-1">
                <Search
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                />

                <input
                    type="text"
                    value={searchQuery}
                    onChange={(event) => onSearchChange(event.target.value)}
                    placeholder="Search members by name or email..."
                    className="h-11 w-full rounded-lg border border-border bg-white pl-10 pr-4 text-sm text-foreground outline-none transition placeholder:text-muted focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                />
            </div>

            {/* Role Filter */}
            <div className="relative">
                <Filter
                    size={16}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                />

                <select
                    value={roleFilter}
                    onChange={(event) =>
                        onRoleChange(event.target.value as UserRole | "all")
                    }
                    className="h-11 w-full appearance-none rounded-lg border border-border bg-white pl-9 pr-8 text-sm text-foreground outline-none transition focus:border-primary-500 focus:ring-2 focus:ring-primary-100 lg:w-40"
                >
                    <option value="all">All Roles</option>
                    <option value="owner">Owner</option>
                    <option value="admin">Admin</option>
                    <option value="member">Member</option>
                </select>
            </div>

            {/* Status Filter */}
            <select
                value={statusFilter}
                onChange={(event) =>
                    onStatusChange(
                        event.target.value as TeamMemberStatus | "all",
                    )
                }
                className="h-11 rounded-lg border border-border bg-white px-3 text-sm text-foreground outline-none transition focus:border-primary-500 focus:ring-2 focus:ring-primary-100 lg:w-40"
            >
                <option value="all">All Statuses</option>
                <option value="active">Active</option>
                <option value="invited">Invited</option>
            </select>

            {/* Clear Filters */}
            {hasActiveFilters && (
                <button
                    type="button"
                    onClick={onClearFilters}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-lg px-3 text-sm font-medium text-muted transition hover:bg-slate-100 hover:text-foreground"
                >
                    <X size={16} />
                    Clear Filters
                </button>
            )}
        </div>
    );
}

export default TeamFilters;
