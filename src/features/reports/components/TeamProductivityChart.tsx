import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
} from "recharts";

import { useTasksStore } from "../../../store/tasks-store";
import { useTeamStore } from "../../../store/team-store";

function TeamProductivityChart() {
    const tasks = useTasksStore((state) => state.tasks);
    const members = useTeamStore((state) => state.members);

    const chartData = members.map((member) => {
        const completedTasks = tasks.filter(
            (task) =>
                task.assignee.id === member.id && task.status === "completed",
        ).length;

        return {
            name: member.name,
            completedTasks,
        };
    });

    return (
        <div className="rounded-2xl border border-border bg-white p-5 sm:p-6">
            <div className="mb-6">
                <h2 className="text-base font-bold text-foreground">
                    Team Productivity
                </h2>

                <p className="mt-1 text-sm text-muted">
                    Number of completed tasks by each team member.
                </p>
            </div>

            {chartData.length === 0 ? (
                <div className="flex h-72 items-center justify-center text-sm text-muted">
                    No team members available yet.
                </div>
            ) : (
                <div className="h-80 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                            layout="vertical"
                            data={chartData}
                            margin={{
                                top: 10,
                                right: 15,
                                left: 5,
                                bottom: 10,
                            }}
                        >
                            <CartesianGrid
                                strokeDasharray="3 3"
                                vertical={false}
                                stroke="#E2E8F0"
                            />

                            <XAxis
                                type="number"
                                allowDecimals={false}
                                axisLine={false}
                                tickLine={false}
                                tick={{
                                    fill: "#64748B",
                                    fontSize: 12,
                                }}
                            />

                            <YAxis
                                type="category"
                                dataKey="name"
                                width={100}
                                axisLine={false}
                                tickLine={false}
                                tick={{
                                    fill: "#64748B",
                                    fontSize: 11,
                                }}
                            />

                            <Tooltip
                                formatter={(value) => [
                                    `${value} tasks`,
                                    "Completed Tasks",
                                ]}
                                contentStyle={{
                                    borderRadius: "12px",
                                    border: "1px solid #E2E8F0",
                                    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                                }}
                            />

                            <Bar
                                dataKey="completedTasks"
                                name="Completed Tasks"
                                fill="#7657E8"
                                radius={[0, 6, 6, 0]}
                                barSize={24}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            )}
        </div>
    );
}

export default TeamProductivityChart;
