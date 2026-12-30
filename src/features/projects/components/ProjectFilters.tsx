import { Search, SlidersHorizontal, X } from "lucide-react";
import type { ProjectStatus } from "../../../types/project";

interface ProjectFiltersProps {
    searchQuery: string;
    onSearchChange: (value: string) => void;
    selectedStatus: ProjectStatus | "all";
    onStatusChange: (value: ProjectStatus | "all") => void;
}

function ProjectFilters({
    searchQuery,
    onSearchChange,
    selectedStatus,
    onStatusChange,
}: ProjectFiltersProps) {
    return (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            {/* Search */}
            <div className="relative flex-1">
                <Search
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
                />

                <input
                    type="text"
                    value={searchQuery}
                    onChange={(event) => onSearchChange(event.target.value)}
                    placeholder="Search projects by name or description..."
                    className="h-12 w-full rounded-xl border border-border bg-white pl-11 pr-10 text-sm text-foreground outline-none transition placeholder:text-slate-400 focus:border-primary-500 focus:ring-4 focus:ring-primary-100"
                />

                {searchQuery && (
                    <button
                        type="button"
                        onClick={() => onSearchChange("")}
                        aria-label="Clear search"
                        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted hover:bg-slate-100"
                    >
                        <X size={17} />
                    </button>
                )}
            </div>

            {/* Status Filter */}
            <div className="relative sm:w-52">
                <SlidersHorizontal
                    size={17}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                />

                <select
                    value={selectedStatus}
                    onChange={(event) =>
                        onStatusChange(
                            event.target.value as ProjectStatus | "all",
                        )
                    }
                    className="h-12 w-full appearance-none rounded-xl border border-border bg-white pl-10 pr-4 text-sm font-medium text-foreground outline-none transition focus:border-primary-500 focus:ring-4 focus:ring-primary-100"
                >
                    <option value="all">All Statuses</option>
                    <option value="planning">Planning</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                    <option value="on-hold">On Hold</option>
                </select>
            </div>
        </div>
    );
}

export default ProjectFilters;
