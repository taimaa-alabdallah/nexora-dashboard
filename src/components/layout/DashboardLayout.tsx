import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { useUIStore } from "../../store/ui-store";

import { useEffect } from "react";

import { useProjectsStore } from "../../store/projects-store";
import { useNotificationsStore } from "../../store/notification-store";
import { useTasksStore } from "../../store/tasks-store";
import { createTaskDeadlineNotifications } from "../../features/notifications/utils/checkTaskDeadlines";
import { createDeadlineNotifications } from "../../features/notifications/utils/checkProjectDeadlines";

function DashboardLayout() {
    const mobileSidebarOpen = useUIStore((state) => state.mobileSidebarOpen);

    const setMobileSidebarOpen = useUIStore(
        (state) => state.setMobileSidebarOpen,
    );
    const projects = useProjectsStore((state) => state.projects);
    const tasks = useTasksStore((state) => state.tasks);
    const notifications = useNotificationsStore((state) => state.notifications);

    const addNotification = useNotificationsStore(
        (state) => state.addNotification,
    );

    const dismissedDeadlineIds = useNotificationsStore(
        (state) => state.dismissedDeadlineIds,
    );

    const dismissedTaskDeadlineIds = useNotificationsStore(
        (state) => state.dismissedTaskDeadlineIds,
    );

    useEffect(() => {
        createDeadlineNotifications(
            projects,
            notifications,
            dismissedDeadlineIds,
            addNotification,
        );

        createTaskDeadlineNotifications(
            tasks,
            notifications,
            dismissedTaskDeadlineIds,
            addNotification,
        );
    }, [
        projects,
        tasks,
        notifications,
        dismissedDeadlineIds,
        dismissedTaskDeadlineIds,
        addNotification,
    ]);

    return (
        <div className="flex min-h-screen bg-background">
            <Sidebar />

            {/* Mobile Overlay */}
            {mobileSidebarOpen && (
                <button
                    type="button"
                    aria-label="Close sidebar overlay"
                    onClick={() => setMobileSidebarOpen(false)}
                    className="fixed inset-0 z-30 bg-slate-950/40 md:hidden"
                />
            )}

            <div className="flex min-w-0 flex-1 flex-col">
                <Topbar />

                <main className="flex-1 p-4 sm:p-6 lg:p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}

export default DashboardLayout;
