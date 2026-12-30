import { useState } from "react";

import { CheckCheck, Bell } from "lucide-react";

import { useNotificationsStore } from "../../../store/notification-store";

import NotificationItem from "../components/NotificationItem";

type NotificationFilter = "all" | "unread" | "read";

function NotificationsPage() {
    const notifications = useNotificationsStore((state) => state.notifications);

    const [activeFilter, setActiveFilter] = useState<NotificationFilter>("all");

    const filteredNotifications = notifications.filter((notification) => {
        if (activeFilter === "unread") return !notification.isRead;

        if (activeFilter === "read") return notification.isRead;

        return true;
    });

    const markAllAsRead = useNotificationsStore((state) => state.markAllAsRead);

    const markAsRead = useNotificationsStore((state) => state.markAsRead);

    const deleteNotification = useNotificationsStore(
        (state) => state.deleteNotification,
    );

    const unreadCount = notifications.filter(
        (notification) => !notification.isRead,
    ).length;

    return (
        <div className="mx-auto max-w-300 space-y-7">
            {/* Page Header */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-foreground">
                        Notifications
                    </h1>

                    <p className="mt-2 text-sm text-muted">
                        Stay updated with your workspace activities.
                    </p>
                </div>

                {unreadCount > 0 && (
                    <button
                        type="button"
                        onClick={markAllAsRead}
                        className="inline-flex items-center gap-2 rounded-lg border border-border bg-white px-4 py-2.5 text-sm font-medium text-foreground transition hover:bg-slate-50"
                    >
                        <CheckCheck size={17} />
                        Mark all as read
                    </button>
                )}
            </div>

            {/* Notification Summary */}
            <div className="rounded-xl border border-border bg-white p-5">
                <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                        <Bell size={21} />
                    </div>

                    <div>
                        <p className="text-sm font-medium text-muted">
                            Unread Notifications
                        </p>

                        <p className="mt-1 text-2xl font-bold text-foreground">
                            {unreadCount}
                        </p>
                    </div>
                </div>
            </div>

            {/* Notification Filters */}
            <div className="flex flex-wrap items-center gap-2">
                {[
                    { label: "All", value: "all" },
                    { label: "Unread", value: "unread" },
                    { label: "Read", value: "read" },
                ].map((filter) => (
                    <button
                        key={filter.value}
                        type="button"
                        onClick={() =>
                            setActiveFilter(filter.value as NotificationFilter)
                        }
                        className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                            activeFilter === filter.value
                                ? "bg-primary-600 text-white"
                                : "border border-border bg-white text-muted hover:bg-slate-50"
                        }`}
                    >
                        {filter.label}
                    </button>
                ))}
            </div>

            {/* Notification List */}
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-base font-bold text-foreground">
                        {activeFilter.charAt(0).toUpperCase() +
                            activeFilter.slice(1)}{" "}
                        Notifications
                    </h2>

                    <span className="text-sm text-muted">
                        {filteredNotifications.length} notifications
                    </span>
                </div>

                {filteredNotifications.length === 0 ? (
                    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-white px-5 py-12 text-center">
                        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-muted">
                            <Bell size={24} />
                        </div>

                        <h3 className="mt-4 text-base font-semibold text-foreground">
                            {notifications.length === 0
                                ? "No notifications"
                                : "No matching notifications"}
                        </h3>

                        <p className="mt-1 text-sm text-muted">
                            {notifications.length === 0
                                ? "You're all caught up. There are no notifications to show."
                                : "Try selecting a different filter."}
                        </p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {filteredNotifications.map((notification) => (
                            <NotificationItem
                                key={notification.id}
                                notification={notification}
                                onMarkAsRead={markAsRead}
                                onDelete={deleteNotification}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default NotificationsPage;
