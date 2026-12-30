import { useState } from "react";
import { useTeamStore } from "../../../store/team-store";

const CURRENT_USER_ID = "19fae327-72db-45dc-8ad0-b0d1cdcec83f";

function ProfileSettings() {
    const member = useTeamStore((state) =>
        state.members.find((item) => item.id === CURRENT_USER_ID),
    );

    const updateMember = useTeamStore((state) => state.updateMember);

    const [name, setName] = useState(member?.name ?? "");
    const [email, setEmail] = useState(member?.email ?? "");
    const [saved, setSaved] = useState(false);

    if (!member) {
        return (
            <div className="rounded-2xl border border-border bg-white p-6">
                <p className="text-sm text-red-600">
                    User profile could not be found.
                </p>
            </div>
        );
    }

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const trimmedName = name.trim();
        const trimmedEmail = email.trim();

        if (!trimmedName || !trimmedEmail) return;

        const initials = trimmedName
            .split(/\s+/)
            .slice(0, 2)
            .map((part) => part[0].toUpperCase())
            .join("");

        updateMember(CURRENT_USER_ID, {
            name: trimmedName,
            email: trimmedEmail,
            initials,
        });

        setSaved(true);
    };

    return (
        <section className="rounded-2xl border border-border bg-white p-6 sm:p-8">
            <div className="mb-6">
                <h2 className="text-lg font-semibold text-foreground">
                    Profile Information
                </h2>

                <p className="mt-1 text-sm text-muted">
                    Update your personal information and profile details.
                </p>
            </div>

            {/* Profile Preview */}
            <div className="mb-8 flex items-center gap-4">
                <div
                    className={`flex h-16 w-16 items-center justify-center rounded-full text-lg font-semibold ${member.avatarColor}`}
                >
                    {member.initials}
                </div>

                <div>
                    <h3 className="font-semibold text-foreground">
                        {member.name}
                    </h3>

                    <p className="text-sm text-muted">
                        {member.role.charAt(0).toUpperCase() +
                            member.role.slice(1)}
                    </p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
                {/* Full Name */}
                <div>
                    <label
                        htmlFor="profile-name"
                        className="mb-2 block text-sm font-medium text-foreground"
                    >
                        Full Name
                    </label>

                    <input
                        id="profile-name"
                        type="text"
                        value={name}
                        onChange={(event) => {
                            setName(event.target.value);
                            setSaved(false);
                        }}
                        required
                        minLength={2}
                        className="w-full rounded-xl border border-border px-4 py-3 text-sm outline-none transition focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                        placeholder="Enter your full name"
                    />
                </div>

                {/* Email */}
                <div>
                    <label
                        htmlFor="profile-email"
                        className="mb-2 block text-sm font-medium text-foreground"
                    >
                        Email Address
                    </label>

                    <input
                        id="profile-email"
                        type="email"
                        value={email}
                        onChange={(event) => {
                            setEmail(event.target.value);
                            setSaved(false);
                        }}
                        required
                        className="w-full rounded-xl border border-border px-4 py-3 text-sm outline-none transition focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                        placeholder="Enter your email"
                    />
                </div>

                {/* Account Role */}
                <div>
                    <label className="mb-2 block text-sm font-medium text-foreground">
                        Account Role
                    </label>

                    <input
                        type="text"
                        value={member.role}
                        disabled
                        className="w-full cursor-not-allowed rounded-xl border border-border bg-slate-50 px-4 py-3 text-sm capitalize text-muted"
                    />
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-4 border-t border-border pt-5">
                    <button
                        type="submit"
                        className="rounded-xl bg-primary-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-700"
                    >
                        Save Changes
                    </button>

                    {saved && (
                        <p className="text-sm font-medium text-green-600">
                            Profile updated successfully.
                        </p>
                    )}
                </div>
            </form>
        </section>
    );
}

export default ProfileSettings;
