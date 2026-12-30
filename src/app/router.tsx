import { createBrowserRouter, Navigate } from "react-router-dom";
import DashboardLayout from "../components/layout/DashboardLayout";
import DashboardPage from "../features/dashboard/pages/DashboardPage";
import ProjectsPage from "../features/projects/pages/ProjectsPage";
import ProjectDetailsPage from "../features/projects/pages/ProjectDetailsPage";
import TasksPage from "../features/tasks/pages/TasksPage";
import CalendarPage from "../features/calendar/pages/CalendarPage";
import TeamPage from "../features/team/pages/TeamPage";
import ReportsPage from "../features/reports/pages/ReportsPage";
import NotificationsPage from "../features/notifications/pages/NotificationsPage";
import SettingsPage from "../features/settings/pages/SettingsPage";
import PageNotFound from "../components/layout/PageNotFound";

// function PlaceholderPage({ title }: { title: string }) {
//     return (
//         <div className="rounded-2xl border border-border bg-white p-8">
//             <h2 className="text-2xl font-bold text-foreground">{title}</h2>

//             <p className="mt-2 text-muted">This page is under development.</p>
//         </div>
//     );
// }

export const router = createBrowserRouter([
    // Authentication routes - outside DashboardLayout
    // {
    //     path: "/login",
    //     element: <PlaceholderPage title="Login" />,
    // },
    // {
    //     path: "/register",
    //     element: <PlaceholderPage title="Register" />,
    // },
    // {
    //     path: "/forgot-password",
    //     element: <PlaceholderPage title="Forgot Password" />,
    // },

    // Dashboard routes - inside DashboardLayout
    {
        path: "/",
        element: <DashboardLayout />,
        children: [
            {
                index: true,
                element: <Navigate to="/dashboard" replace />,
            },
            {
                path: "dashboard",
                element: <DashboardPage />,
            },
            {
                path: "projects",
                element: <ProjectsPage />,
            },
            {
                path: "projects/:projectId",
                element: <ProjectDetailsPage />,
            },
            {
                path: "tasks",
                element: <TasksPage />,
            },
            {
                path: "calendar",
                element: <CalendarPage />,
            },
            {
                path: "team",
                element: <TeamPage />,
            },
            {
                path: "reports",
                element: <ReportsPage />,
            },
            {
                path: "notifications",
                element: <NotificationsPage />,
            },
            {
                path: "settings",
                element: <SettingsPage />,
            },
            // {
            //     path: "billing",
            //     element: <PlaceholderPage title="Billing" />,
            // },
        ],
    },

    // 404
    {
        path: "*",
        element: <PageNotFound />,
    },
]);
