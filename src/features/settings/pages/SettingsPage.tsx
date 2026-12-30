import ProfileSettings from "../components/ProfileSettings";
import SecuritySettings from "../components/SecuritySettings";
import NotificationSettings from "../components/NotificationSettings";

function SettingsPage() {
    return (
        <div className="mx-auto max-w-300 space-y-8">
            {/* Page Header */}
            <div>
                <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
                    Settings
                </h1>

                <p className="mt-2 text-sm text-muted">
                    Manage your account preferences and workspace settings.
                </p>
            </div>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <ProfileSettings />

                <SecuritySettings />

                <NotificationSettings />

            </div>
        </div>
    );
}

export default SettingsPage;
