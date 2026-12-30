import { useState } from "react";
import { Lock, Eye, EyeOff } from "lucide-react";

function SecuritySettings() {
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPasswords, setShowPasswords] = useState(false);
    const [saved, setSaved] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError("");
        setSaved(false);

        if (newPassword.length < 8) {
            setError("New password must be at least 8 characters.");
            return;
        }

        if (newPassword !== confirmPassword) {
            setError("New password and confirmation do not match.");
            return;
        }

        if (currentPassword === newPassword) {
            setError("New password must be different from current password.");
            return;
        }

        setSaved(true);
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
    };

    const inputType = showPasswords ? "text" : "password";

    return (
        <section className="rounded-2xl border border-border bg-white p-6 sm:p-8">
            <div className="mb-6">
                <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                        <Lock size={22} />
                    </div>

                    <div>
                        <h2 className="text-lg font-semibold text-foreground">
                            Security Settings
                        </h2>
                        <p className="mt-1 text-sm text-muted">
                            Manage your account password.
                        </p>
                    </div>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="max-w-2xl space-y-5">
                {[
                    {
                        id: "current-password",
                        label: "Current Password",
                        value: currentPassword,
                        onChange: setCurrentPassword,
                    },
                    {
                        id: "new-password",
                        label: "New Password",
                        value: newPassword,
                        onChange: setNewPassword,
                    },
                    {
                        id: "confirm-password",
                        label: "Confirm New Password",
                        value: confirmPassword,
                        onChange: setConfirmPassword,
                    },
                ].map((field) => (
                    <div key={field.id}>
                        <label
                            htmlFor={field.id}
                            className="mb-2 block text-sm font-medium text-foreground"
                        >
                            {field.label}
                        </label>

                        <div className="relative">
                            <input
                                id={field.id}
                                type={inputType}
                                value={field.value}
                                onChange={(event) => {
                                    field.onChange(event.target.value);
                                    setSaved(false);
                                    setError("");
                                }}
                                required
                                className="w-full rounded-xl border border-border px-4 py-3 pr-12 text-sm outline-none transition focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                                placeholder={`Enter ${field.label.toLowerCase()}`}
                            />

                            <button
                                type="button"
                                onClick={() =>
                                    setShowPasswords((previous) => !previous)
                                }
                                aria-label={
                                    showPasswords
                                        ? "Hide passwords"
                                        : "Show passwords"
                                }
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-foreground"
                            >
                                {showPasswords ? (
                                    <EyeOff size={18} />
                                ) : (
                                    <Eye size={18} />
                                )}
                            </button>
                        </div>
                    </div>
                ))}

                {error && (
                    <p role="alert" className="text-sm text-red-600">
                        {error}
                    </p>
                )}

                {saved && (
                    <p className="text-sm font-medium text-green-600">
                        Password updated successfully.
                    </p>
                )}

                <div className="border-t border-border pt-5">
                    <button
                        type="submit"
                        className="rounded-xl bg-primary-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-700"
                    >
                        Update Password
                    </button>
                </div>
            </form>
        </section>
    );
}

export default SecuritySettings;
