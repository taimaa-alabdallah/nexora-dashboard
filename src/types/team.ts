import type { UserRole } from "./index";

export type TeamMemberStatus = "active" | "invited";

export interface TeamMember {
    id: string;
    name: string;
    email: string;
    initials: string;
    avatarColor: string;
    role: UserRole;
    status: TeamMemberStatus;
    joinedAt: string;
}
