import type { Task } from "../../../types/task";
import type { Notification } from "../../../types/notification";

export function checkTaskDeadlines(tasks: Task[]) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return tasks.filter((task) => {
        if (task.status === "completed") return false;

        const dueDate = new Date(`${task.dueDate}T00:00:00`);

        if (Number.isNaN(dueDate.getTime())) return false;

        const daysRemaining = Math.ceil(
            (dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24),
        );

        return daysRemaining >= 0 && daysRemaining <= 3;
    });
}


export function createTaskDeadlineNotifications(
    tasks: Task[],
    existingNotifications: Notification[],
    dismissedTaskDeadlineIds: string[],
    addNotification: (notification: Notification) => void,
) {
    const upcomingTasks = checkTaskDeadlines(tasks);

    upcomingTasks.forEach((task) => {
        const notificationId = `task-deadline-${task.id}-${task.dueDate}`;

        const alreadyExists = existingNotifications.some(
            (notification) => notification.id === notificationId,
        );

        const wasDismissed =
            dismissedTaskDeadlineIds.includes(notificationId);

        if (alreadyExists || wasDismissed) return;

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const dueDate = new Date(`${task.dueDate}T00:00:00`);

        const daysRemaining = Math.ceil(
            (dueDate.getTime() - today.getTime()) /
                (1000 * 60 * 60 * 24),
        );

        const dueMessage =
            daysRemaining === 0
                ? "is due today."
                : `is due in ${daysRemaining} days.`;

        addNotification({
            id: notificationId,
            title: "Upcoming Task Deadline",
            message: `The task "${task.title}" ${dueMessage}`,
            type: "task",
            isRead: false,
            createdAt: new Date().toISOString(),
        });
    });
}
