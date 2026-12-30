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

function ProductivityChart() {
    const tasks = useTasksStore((state) => state.tasks);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Calculate the start of the current week (Monday).
    const weekStart = new Date(today);
    const dayOffset = (today.getDay() + 6) % 7;
    weekStart.setDate(today.getDate() - dayOffset);

    const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

    const productivityData = weekDays.map((day, index) => {
        const currentDate = new Date(weekStart);
        currentDate.setDate(weekStart.getDate() + index);

        const completed = tasks.filter((task) => {
            if (!task.completedAt) return false;

            const completionDate = new Date(task.completedAt);

            return (
                !Number.isNaN(completionDate.getTime()) &&
                completionDate.toDateString() === currentDate.toDateString()
            );
        }).length;

        return {
            day,
            completed,
        };
    });

    return (
        <div className="rounded-2xl border border-border bg-white p-5 sm:p-6">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h3 className="text-base font-bold text-foreground">
                        Productivity Overview
                    </h3>

                    <p className="mt-1 text-sm text-muted">
                        Tasks completed during this week
                    </p>
                </div>

                <span className="rounded-lg border border-border px-3 py-2 text-xs font-medium text-muted">
                    This Week
                </span>
            </div>

            <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        data={productivityData}
                        margin={{
                            top: 10,
                            right: 5,
                            left: -20,
                            bottom: 0,
                        }}
                    >
                        <CartesianGrid
                            strokeDasharray="3 3"
                            vertical={false}
                            stroke="#E2E8F0"
                        />

                        <XAxis
                            dataKey="day"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: "#64748B", fontSize: 12 }}
                            dy={10}
                        />

                        <YAxis
                            allowDecimals={false}
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: "#64748B", fontSize: 12 }}
                        />

                        <Tooltip
                            cursor={{ fill: "#F5F3FF" }}
                            contentStyle={{
                                borderRadius: "12px",
                                border: "1px solid #E2E8F0",
                                boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                            }}
                        />

                        <Bar
                            dataKey="completed"
                            name="Completed Tasks"
                            fill="#7657E8"
                            radius={[6, 6, 0, 0]}
                            barSize={32}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}

export default ProductivityChart;
