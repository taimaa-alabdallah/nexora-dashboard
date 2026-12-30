import { Link, useLocation } from "react-router-dom";
import { Menu, Bell, ChevronRight } from "lucide-react";
import { useUIStore } from "../../store/ui-store";

import { useNotificationsStore } from "../../store/notification-store";

function getPageTitle(pathname: string) {
    if (pathname.startsWith("/projects/")) return "Project Details";

    const titles: Record<string, string> = {
        "/dashboard": "Dashboard",
        "/projects": "Projects",
        "/tasks": "Tasks",
        "/calendar": "Calendar",
        "/team": "Team",
        "/reports": "Reports",
        "/notifications": "Notifications",
        "/settings": "Settings",
        "/billing": "Billing",
    };

    return titles[pathname] ?? "Dashboard";
}

function Topbar() {
    const location = useLocation();

    const setMobileSidebarOpen = useUIStore(
        (state) => state.setMobileSidebarOpen,
    );

    const unreadCount = useNotificationsStore(
        (state) =>
            state.notifications.filter((notification) => !notification.isRead)
                .length,
    );
    const title = getPageTitle(location.pathname);

    return (
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-border bg-white/90 px-4 backdrop-blur-sm sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
                <button
                    onClick={() => setMobileSidebarOpen(true)}
                    className="rounded-lg p-2 text-muted hover:bg-slate-100 md:hidden"
                    aria-label="Open sidebar"
                >
                    <Menu size={21} />
                </button>

                <div>
                    <div className="flex items-center gap-2 text-xs text-muted">
                        <span>Workspace</span>
                        <ChevronRight size={13} />
                        <span className="font-medium text-foreground">
                            {title}
                        </span>
                    </div>

                    <h1 className="mt-1 text-lg font-bold text-foreground sm:text-xl">
                        {title}
                    </h1>
                </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-4">
                {/* <button
                    className="hidden rounded-xl p-2.5 text-muted transition hover:bg-slate-100 sm:block"
                    aria-label="Search"
                    type="button"
                >
                    <Search size={20} />
                </button> */}

                <Link
                    to="/notifications"
                    className="relative rounded-xl p-2.5 text-muted transition hover:bg-slate-100"
                    aria-label={`Notifications${unreadCount > 0 ? `, ${unreadCount} unread` : ""}`}
                >
                    <Bell size={20} />

                    {unreadCount > 0 && (
                        <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-danger px-1 text-[10px] font-bold text-white ring-2 ring-white">
                            {unreadCount > 99 ? "99+" : unreadCount}
                        </span>
                    )}
                </Link>

                <div className="hidden h-8 w-px bg-border sm:block" />

                <div className="flex items-center gap-2 sm:gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-100 text-sm font-semibold text-primary-700">
                        TA
                    </div>

                    <div className="hidden sm:block">
                        <p className="text-sm font-semibold text-foreground">
                            Team Admin
                        </p>
                        <p className="text-xs text-muted">Owner</p>
                    </div>
                </div>
            </div>
        </header>
    );
}

export default Topbar;
