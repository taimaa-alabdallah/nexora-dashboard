import { NavLink } from "react-router-dom";
import {
    LayoutDashboard,
    FolderKanban,
    CheckSquare,
    CalendarDays,
    Users,
    FileBarChart,
    Bell,
    Settings,
    // CreditCard,
    PanelLeftClose,
    PanelLeftOpen,
    X,
} from "lucide-react";
import { useUIStore } from "../../store/ui-store";

const navigation = [
    {
        title: "Workspace",
        items: [
            { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
            { label: "Projects", path: "/projects", icon: FolderKanban },
            { label: "Tasks", path: "/tasks", icon: CheckSquare },
            { label: "Calendar", path: "/calendar", icon: CalendarDays },
        ],
    },
    {
        title: "Management",
        items: [
            { label: "Team", path: "/team", icon: Users },
            { label: "Reports", path: "/reports", icon: FileBarChart },
            { label: "Notifications", path: "/notifications", icon: Bell },
        ],
    },
    {
        title: "Preferences",
        items: [
            { label: "Settings", path: "/settings", icon: Settings },
            // { label: "Billing", path: "/billing", icon: CreditCard },
        ],
    },
];

function Sidebar() {
    const sidebarCollapsed = useUIStore((state) => state.sidebarCollapsed);

    const mobileSidebarOpen = useUIStore((state) => state.mobileSidebarOpen);

    const toggleSidebar = useUIStore((state) => state.toggleSidebar);

    const setMobileSidebarOpen = useUIStore(
        (state) => state.setMobileSidebarOpen,
    );

    return (
        <aside
            className={`
        fixed inset-y-0 left-0 z-40 flex flex-col
        border-r border-border bg-white
        transition-all duration-300
        w-72
        md:relative md:translate-x-0
        ${sidebarCollapsed ? "md:w-20" : "md:w-64"}
        ${mobileSidebarOpen ? "translate-x-0" : "-translate-x-full"}
      `}
        >
            {/* Logo */}
            <div className="flex h-20 items-center justify-between border-b border-border px-5">
                <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-600 text-lg font-bold text-white">
                        N
                    </div>

                    <span
                        className={`text-xl font-bold tracking-tight text-foreground ${
                            sidebarCollapsed ? "md:hidden" : ""
                        }`}
                    >
                        Nexora
                    </span>
                </div>

                <button
                    onClick={() => setMobileSidebarOpen(false)}
                    className="rounded-lg p-2 text-muted hover:bg-slate-100 md:hidden"
                    aria-label="Close sidebar"
                >
                    <X size={20} />
                </button>

                <button
                    onClick={toggleSidebar}
                    className="hidden rounded-lg p-2 text-muted hover:bg-slate-100 md:block"
                    aria-label="Toggle sidebar"
                >
                    {sidebarCollapsed ? (
                        <PanelLeftOpen size={19} />
                    ) : (
                        <PanelLeftClose size={19} />
                    )}
                </button>
            </div>

            {/* Navigation */}
            <nav className="flex-1 space-y-7 overflow-y-auto px-3 py-6">
                {navigation.map((group) => (
                    <div key={group.title}>
                        <p
                            className={`mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400 ${
                                sidebarCollapsed ? "md:hidden" : ""
                            }`}
                        >
                            {group.title}
                        </p>

                        <div className="space-y-1">
                            {group.items.map((item) => {
                                const Icon = item.icon;

                                return (
                                    <NavLink
                                        key={item.path}
                                        to={item.path}
                                        onClick={() =>
                                            setMobileSidebarOpen(false)
                                        }
                                        title={
                                            sidebarCollapsed
                                                ? item.label
                                                : undefined
                                        }
                                        className={({ isActive }) =>
                                            `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-colors ${
                                                isActive
                                                    ? "bg-primary-50 text-primary-700"
                                                    : "text-slate-500 hover:bg-slate-50 hover:text-foreground"
                                            } ${
                                                sidebarCollapsed
                                                    ? "md:justify-center md:px-2"
                                                    : ""
                                            }`
                                        }
                                    >
                                        <Icon size={20} className="shrink-0" />

                                        <span
                                            className={
                                                sidebarCollapsed
                                                    ? "md:hidden"
                                                    : ""
                                            }
                                        >
                                            {item.label}
                                        </span>
                                    </NavLink>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </nav>

            {/* Sidebar Footer */}
            <div className="border-t border-border p-4">
                <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-100 text-sm font-semibold text-primary-700">
                        TA
                    </div>

                    <div className={sidebarCollapsed ? "md:hidden" : ""}>
                        <p className="text-sm font-semibold text-foreground">
                            Team Admin
                        </p>
                        <p className="text-xs text-muted">Workspace Owner</p>
                    </div>
                </div>
            </div>
        </aside>
    );
}

export default Sidebar;
