import { useMemo } from "react";
import { Clock3 } from "lucide-react";

import { useNotificationsStore } from "../../../store/notification-store";

const activityStyles = {
    task: {
        initials: "TK",
        color: "bg-purple-100 text-purple-700",
    },
    project: {
        initials: "PR",
        color: "bg-blue-100 text-blue-700",
    },
    team: {
        initials: "TM",
        color: "bg-pink-100 text-pink-700",
    },
    system: {
        initials: "SY",
        color: "bg-amber-100 text-amber-700",
    },
};

function getRelativeTime(dateString: string) {
    const date = new Date(dateString);

    if (Number.isNaN(date.getTime())) {
        return "Unknown time";
    }

    const diffInSeconds = Math.max(
        0,
        Math.floor((Date.now() - date.getTime()) / 1000),
    );

    if (diffInSeconds < 60) {
        return "Just now";
    }

    const minutes = Math.floor(diffInSeconds / 60);

    if (minutes < 60) {
        return `${minutes} ${minutes === 1 ? "minute" : "minutes"} ago`;
    }

    const hours = Math.floor(minutes / 60);

    if (hours < 24) {
        return `${hours} ${hours === 1 ? "hour" : "hours"} ago`;
    }

    const days = Math.floor(hours / 24);

    if (days < 7) {
        return `${days} ${days === 1 ? "day" : "days"} ago`;
    }

    return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
    });
}

function RecentActivity() {
    const notifications = useNotificationsStore((state) => state.notifications);

    const activities = useMemo(() => {
        return [...notifications]
            .filter(
                (notification) =>
                    notification.title !== "Upcoming Deadline" &&
                    notification.title !== "Upcoming Task Deadline",
            )
            .sort(
                (a, b) =>
                    new Date(b.createdAt).getTime() -
                    new Date(a.createdAt).getTime(),
            )
            .slice(0, 5);
    }, [notifications]);

    return (
        <div className="rounded-2xl border border-border bg-white p-5 sm:p-6">
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h3 className="text-base font-bold text-foreground">
                        Recent Activity
                    </h3>

                    <p className="mt-1 text-sm text-muted">
                        Latest updates from your workspace
                    </p>
                </div>

                <span className="text-sm font-semibold text-primary-600">
                    {activities.length} activities
                </span>
            </div>

            {activities.length > 0 ? (
                <div className="space-y-6">
                    {activities.map((activity) => {
                        const style = activityStyles[activity.type];

                        return (
                            <div key={activity.id} className="flex gap-3">
                                <div
                                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold ${style.color}`}
                                >
                                    {style.initials}
                                </div>

                                <div className="min-w-0 flex-1">
                                    <p className="text-sm leading-6 text-foreground">
                                        <span className="font-semibold">
                                            {activity.title}
                                        </span>
                                    </p>

                                    <p className="mt-1 text-sm leading-5 text-muted">
                                        {activity.message}
                                    </p>

                                    <div className="mt-2 flex items-center gap-1.5 text-xs text-muted">
                                        <Clock3 size={13} />
                                        {getRelativeTime(activity.createdAt)}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            ) : (
                <div className="flex min-h-40 items-center justify-center text-center">
                    <p className="text-sm text-muted">
                        No recent activity yet.
                    </p>
                </div>
            )}
        </div>
    );
}

export default RecentActivity;
