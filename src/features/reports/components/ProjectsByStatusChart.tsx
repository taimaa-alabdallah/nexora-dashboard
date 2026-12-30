import {
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
} from "recharts";

import { useProjectsStore } from "../../../store/projects-store";

const STATUS_CONFIG = [
    {
        key: "planning",
        name: "Planning",
        color: "#94A3B8",
    },
    {
        key: "in-progress",
        name: "In Progress",
        color: "#3B82F6",
    },
    {
        key: "completed",
        name: "Completed",
        color: "#22C55E",
    },
    {
        key: "on-hold",
        name: "On Hold",
        color: "#F59E0B",
    },
] as const;

function ProjectsByStatusChart() {
    const projects = useProjectsStore((state) => state.projects);

    const chartData = STATUS_CONFIG.map((status) => ({
        name: status.name,
        value: projects.filter((project) => project.status === status.key)
            .length,
        color: status.color,
    }));

    const totalProjects = projects.length;

    return (
        <div className="rounded-2xl border border-border bg-white p-5 sm:p-6">
            <div className="mb-5">
                <h2 className="text-base font-bold text-foreground">
                    Projects by Status
                </h2>

                <p className="mt-1 text-sm text-muted">
                    Distribution of projects across different statuses.
                </p>
            </div>

            {totalProjects === 0 ? (
                <div className="flex h-72 items-center justify-center text-sm text-muted">
                    No projects available yet.
                </div>
            ) : (
                <div className="h-72 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={chartData}
                                dataKey="value"
                                nameKey="name"
                                cx="50%"
                                cy="45%"
                                innerRadius={65}
                                outerRadius={100}
                                paddingAngle={3}
                            >
                                {chartData.map((entry) => (
                                    <Cell key={entry.name} fill={entry.color} />
                                ))}
                            </Pie>

                            <Tooltip
                                formatter={(value) => [
                                    `${value} projects`,
                                    "Count",
                                ]}
                            />

                            <Legend
                                verticalAlign="bottom"
                                iconType="circle"
                                iconSize={8}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            )}
        </div>
    );
}

export default ProjectsByStatusChart;
