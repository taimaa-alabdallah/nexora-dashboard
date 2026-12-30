export const ROUTES = {
    HOME: "/",

    LOGIN: "/login",
    REGISTER: "/register",
    FORGOT_PASSWORD: "/forgot-password",

    DASHBOARD: "/dashboard",
    PROJECTS: "/projects",
    PROJECT_DETAILS: (id : string) => `/projects/${id}`,

    TASKS: "/tasks",
    CALENDAR: "/calendar",
    TEAM: "/team",
    REPORTS : "/reports",
    NOTIFICATIONS: "/notifications",
    SETTINGS: "/settings",
    BILLING: "/billing"
} as const;