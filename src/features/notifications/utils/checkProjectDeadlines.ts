import type { Project } from "../../../types/project";
import type { Notification } from "../../../types/notification";

export function checkProjectDeadlines(projects: Project[]) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return projects.filter((project) => {
        if (project.status === "completed") return false;

        const dueDate = new Date(`${project.dueDate}T00:00:00`);

        if (Number.isNaN(dueDate.getTime())) return false;

        const daysRemaining = Math.ceil(
            (dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24),
        );

        return daysRemaining >= 0 && daysRemaining <= 3;
    });
}
export function createDeadlineNotifications(
    projects: Project[],
    existingNotifications: Notification[],
    dismissedDeadlineIds: string[],
    addNotification: (notification: Notification) => void,
) {
    const upcomingProjects = checkProjectDeadlines(projects);

    upcomingProjects.forEach((project) => {
        const notificationId = `deadline-${project.id}-${project.dueDate}`;

        const alreadyNotified = existingNotifications.some(
            (notification) => notification.id === notificationId,
        );

        const alreadyDismissed = dismissedDeadlineIds.includes(notificationId);

        if (alreadyNotified || alreadyDismissed) return;

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const dueDate = new Date(`${project.dueDate}T00:00:00`);

        const daysRemaining = Math.ceil(
            (dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24),
        );

        const deadlineMessage =
            daysRemaining === 0
                ? "is due today."
                : `is due in ${daysRemaining} days.`;

        addNotification({
            id: notificationId,
            title: "Upcoming Project Deadline",
            message: `The project "${project.name}" ${deadlineMessage}`,
            type: "project",
            isRead: false,
            createdAt: new Date().toISOString(),
        });
    });
}
