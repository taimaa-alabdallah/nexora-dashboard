import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
} from "recharts";

import { useProjectsStore } from "../../../store/projects-store";

function ProjectPerformanceChart() {
    const projects = useProjectsStore((state) => state.projects);

    const chartData = projects.map((project) => ({
        name: project.name,
        progress: project.progress,
    }));

    return (
        <div className="rounded-2xl border border-border bg-white p-5 sm:p-6">
            <div className="mb-6">
                <h2 className="text-base font-bold text-foreground">
                    Project Performance
                </h2>

                <p className="mt-1 text-sm text-muted">
                    Track completion progress across all projects.
                </p>
            </div>

            {chartData.length === 0 ? (
                <div className="flex h-72 items-center justify-center text-sm text-muted">
                    No projects available yet.
                </div>
            ) : (
                <div className="h-80 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                            data={chartData}
                            margin={{
                                top: 10,
                                right: 10,
                                left: -15,
                                bottom: 10,
                            }}
                        >
                            <CartesianGrid
                                strokeDasharray="3 3"
                                vertical={false}
                                stroke="#E2E8F0"
                            />

                            <XAxis
                                dataKey="name"
                                axisLine={false}
                                tickLine={false}
                                tick={{
                                    fill: "#64748B",
                                    fontSize: 11,
                                }}
                                interval={0}
                                angle={-15}
                                textAnchor="end"
                                height={60}
                            />

                            <YAxis
                                domain={[0, 100]}
                                tickFormatter={(value) => `${value}%`}
                                axisLine={false}
                                tickLine={false}
                                tick={{
                                    fill: "#64748B",
                                    fontSize: 12,
                                }}
                            />

                            <Tooltip
                                formatter={(value) => [
                                    `${value}%`,
                                    "Completion",
                                ]}
                                contentStyle={{
                                    borderRadius: "12px",
                                    border: "1px solid #E2E8F0",
                                    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                                }}
                            />

                            <Bar
                                dataKey="progress"
                                name="Project Progress"
                                fill="#7657E8"
                                radius={[6, 6, 0, 0]}
                                barSize={36}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            )}
        </div>
    );
}

export default ProjectPerformanceChart;
