import { useState } from "react";
import { Bell, Mail, Monitor } from "lucide-react";

interface NotificationPreferences {
    taskUpdates: boolean;
    projectUpdates: boolean;
    teamUpdates: boolean;
    emailNotifications: boolean;
    pushNotifications: boolean;
}

const initialPreferences: NotificationPreferences = {
    taskUpdates: true,
    projectUpdates: true,
    teamUpdates: true,
    emailNotifications: false,
    pushNotifications: true,
};

function NotificationSettings() {
    const [preferences, setPreferences] =
        useState<NotificationPreferences>(initialPreferences);

    const [saved, setSaved] = useState(false);

    const handleToggle = (key: keyof NotificationPreferences) => {
        setPreferences((previous) => ({
            ...previous,
            [key]: !previous[key],
        }));

        setSaved(false);
    };

    const notificationOptions: {
        key: keyof NotificationPreferences;
        title: string;
        description: string;
    }[] = [
        {
            key: "taskUpdates",
            title: "Task Updates",
            description:
                "Receive notifications when tasks are created or updated.",
        },
        {
            key: "projectUpdates",
            title: "Project Updates",
            description: "Receive notifications about project changes.",
        },
        {
            key: "teamUpdates",
            title: "Team Updates",
            description: "Receive notifications about team activities.",
        },
        {
            key: "emailNotifications",
            title: "Email Notifications",
            description: "Receive notifications through your email.",
        },
        {
            key: "pushNotifications",
            title: "Push Notifications",
            description: "Receive browser push notifications.",
        },
    ];

    const handleSave = () => {
        setSaved(true);
    };

    return (
        <section className="rounded-2xl border border-border bg-white p-6 sm:p-8">
            <div className="mb-6">
                <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                        <Bell size={22} />
                    </div>

                    <div>
                        <h2 className="text-lg font-semibold text-foreground">
                            Notification Preferences
                        </h2>
                        <p className="mt-1 text-sm text-muted">
                            Choose which notifications you want to receive.
                        </p>
                    </div>
                </div>
            </div>

            <div className="max-w-2xl divide-y divide-border">
                {notificationOptions.map((option) => (
                    <div
                        key={option.key}
                        className="flex items-center justify-between gap-4 py-5"
                    >
                        <div className="flex items-start gap-3">
                            {option.key === "emailNotifications" ? (
                                <Mail size={19} className="mt-1 text-muted" />
                            ) : option.key === "pushNotifications" ? (
                                <Monitor
                                    size={19}
                                    className="mt-1 text-muted"
                                />
                            ) : (
                                <Bell size={19} className="mt-1 text-muted" />
                            )}

                            <div>
                                <h3 className="text-sm font-medium text-foreground">
                                    {option.title}
                                </h3>
                                <p className="mt-1 text-sm text-muted">
                                    {option.description}
                                </p>
                            </div>
                        </div>

                        <button
                            type="button"
                            role="switch"
                            aria-checked={preferences[option.key]}
                            aria-label={option.title}
                            onClick={() => handleToggle(option.key)}
                            className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                                preferences[option.key]
                                    ? "bg-primary-600"
                                    : "bg-slate-300"
                            }`}
                        >
                            <span
                                className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-all ${
                                    preferences[option.key]
                                        ? "left-6"
                                        : "left-1"
                                }`}
                            />
                        </button>
                    </div>
                ))}
            </div>

            <div className="mt-5 flex items-center gap-4 border-t border-border pt-5">
                <button
                    type="button"
                    onClick={handleSave}
                    className="rounded-xl bg-primary-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-700"
                >
                    Save Preferences
                </button>

                {saved && (
                    <p className="text-sm font-medium text-green-600">
                        Notification preferences saved successfully.
                    </p>
                )}
            </div>
        </section>
    );
}

export default NotificationSettings;
