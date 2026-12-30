import { useProjectsStore } from "../../../store/projects-store";

import {
    FolderKanban,
    CheckCircle2,
    Clock3,
    ChartNoAxesCombined,
} from "lucide-react";

import StatCard from "../components/StatCard";
import ProductivityChart from "../components/ProductivityChart";
import RecentActivity from "../components/RecentActivity";
import UpcomingDeadlines from "../components/UpcomingDeadlines";

function DashboardPage() {
    const projects = useProjectsStore((state) => state.projects);

    const totalProjects = projects.length;

    const activeProjects = projects.filter(
        (project) => project.status === "in-progress",
    ).length;

    const completedProjects = projects.filter(
        (project) => project.status === "completed",
    ).length;

    const overallProgress = projects.length
        ? Math.round(
            projects.reduce((total, project) => total + project.progress, 0) /
                projects.length,
        )
        : 0;
    return (
        <div className="mx-auto max-w-[1600px] space-y-8">
            {/* Welcome Section */}
            <div>
                <h2 className="text-2xl font-bold tracking-tight text-foreground">
                    Welcome back, Team Admin 👋
                </h2>

                <p className="mt-2 text-sm text-muted">
                    Here's what's happening with your workspace today.
                </p>
            </div>

            {/* Statistics */}
            <section>
                <div className="mb-4">
                    <h3 className="text-base font-bold text-foreground">
                        Projects Overview
                    </h3>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <StatCard
                        title="Total Projects"
                        value={totalProjects.toString()}
                        change="All projects"
                        isPositive={true}
                        icon={FolderKanban}
                        iconColor="text-primary-700"
                        iconBackground="bg-primary-50"
                    />

                    <StatCard
                        title="Active Projects"
                        value={activeProjects.toString()}
                        change="Currently in progress"
                        isPositive={true}
                        icon={Clock3}
                        iconColor="text-blue-600"
                        iconBackground="bg-blue-50"
                    />

                    <StatCard
                        title="Completed Projects"
                        value={completedProjects.toString()}
                        change="Successfully completed"
                        isPositive={true}
                        icon={CheckCircle2}
                        iconColor="text-green-600"
                        iconBackground="bg-green-50"
                    />

                    <StatCard
                        title="Average Progress"
                        value={`${overallProgress}%`}
                        change="Across all projects"
                        isPositive={true}
                        icon={ChartNoAxesCombined}
                        iconColor="text-orange-600"
                        iconBackground="bg-orange-50"
                    />
                </div>
            </section>

            {/* Productivity Chart */}
            <section>
                <ProductivityChart />
            </section>

            {/* Activity and Deadlines */}
            <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">
                <RecentActivity />
                <UpcomingDeadlines />
            </section>
        </div>
    );
}

export default DashboardPage;
