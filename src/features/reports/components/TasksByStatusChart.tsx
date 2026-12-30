import {
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
} from "recharts";

import { useTasksStore } from "../../../store/tasks-store";

const STATUS_CONFIG = [
    {
        key: "todo",
        name: "To Do",
        color: "#94A3B8",
    },
    {
        key: "in-progress",
        name: "In Progress",
        color: "#3B82F6",
    },
    {
        key: "review",
        name: "Review",
        color: "#F59E0B",
    },
    {
        key: "completed",
        name: "Completed",
        color: "#22C55E",
    },
] as const;

function TasksByStatusChart() {
    const tasks = useTasksStore((state) => state.tasks);

    const chartData = STATUS_CONFIG.map((status) => ({
        name: status.name,
        value: tasks.filter((task) => task.status === status.key).length,
        color: status.color,
    }));

    const totalTasks = tasks.length;

    return (
        <div className="rounded-2xl border border-border bg-white p-5 sm:p-6">
            <div className="mb-5">
                <h2 className="text-base font-bold text-foreground">
                    Tasks by Status
                </h2>

                <p className="mt-1 text-sm text-muted">
                    Distribution of tasks across different statuses.
                </p>
            </div>

            {totalTasks === 0 ? (
                <div className="flex h-72 items-center justify-center text-sm text-muted">
                    No tasks available yet.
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
                                    `${value} tasks`,
                                    "Count",
                                ]}
                                contentStyle={{
                                    borderRadius: "12px",
                                    border: "1px solid #E2E8F0",
                                    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                                }}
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

export default TasksByStatusChart;
