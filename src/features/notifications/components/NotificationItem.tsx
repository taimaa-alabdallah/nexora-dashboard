import {
    Check,
    FolderKanban,
    ListTodo,
    Users,
    Settings,
    Trash2,
} from "lucide-react";

import type { Notification } from "../../../types/notification";

interface NotificationItemProps {
    notification: Notification;
    onMarkAsRead: (id: string) => void;
    onDelete: (id: string) => void;
}

const notificationConfig = {
    task: {
        icon: ListTodo,
        color: "bg-blue-50 text-blue-600",
    },
    project: {
        icon: FolderKanban,
        color: "bg-purple-50 text-purple-600",
    },
    team: {
        icon: Users,
        color: "bg-green-50 text-green-600",
    },
    system: {
        icon: Settings,
        color: "bg-amber-50 text-amber-600",
    },
};

function formatNotificationDate(date: string) {
    return new Intl.DateTimeFormat("en", {
        dateStyle: "medium",
        timeStyle: "short",
    }).format(new Date(date));
}

function NotificationItem({
    notification,
    onMarkAsRead,
    onDelete,
}: NotificationItemProps) {
    const config = notificationConfig[notification.type];
    const Icon = config.icon;

    return (
        <div
            className={`flex gap-4 rounded-xl border p-4 transition ${
                notification.isRead
                    ? "border-border bg-white"
                    : "border-primary-100 bg-primary-50/40"
            }`}
        >
            <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${config.color}`}
            >
                <Icon size={20} />
            </div>

            <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-semibold text-foreground">
                        {notification.title}
                    </h3>

                    {!notification.isRead && (
                        <span className="h-2 w-2 rounded-full bg-primary-600" />
                    )}
                </div>

                <p className="mt-1 text-sm leading-6 text-muted">
                    {notification.message}
                </p>

                <p className="mt-2 text-xs text-muted">
                    {formatNotificationDate(notification.createdAt)}
                </p>
            </div>

            <div className="flex shrink-0 items-start gap-1">
                {!notification.isRead && (
                    <button
                        type="button"
                        onClick={() => onMarkAsRead(notification.id)}
                        title="Mark as read"
                        aria-label="Mark as read"
                        className="rounded-lg p-2 text-muted transition hover:bg-white hover:text-primary-600"
                    >
                        <Check size={17} />
                    </button>
                )}

                <button
                    type="button"
                    onClick={() => onDelete(notification.id)}
                    title="Delete notification"
                    aria-label="Delete notification"
                    className="rounded-lg p-2 text-muted transition hover:bg-red-50 hover:text-red-600"
                >
                    <Trash2 size={17} />
                </button>
            </div>
        </div>
    );
}

export default NotificationItem;
