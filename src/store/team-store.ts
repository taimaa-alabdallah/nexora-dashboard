import { create } from "zustand";
import { persist } from "zustand/middleware";

import { teamMembers as initialTeamMembers } from "../data/team";

import type { TeamMember } from "../types/team";

interface TeamState {
    members: TeamMember[];

    addMember: (member: TeamMember) => void;
    updateMember: (
        id: string,
        updates: Partial<Omit<TeamMember, "id">>,
    ) => void;
    deleteMember: (id: string) => void;
}

export const useTeamStore = create<TeamState>()(
    persist(
        (set) => ({
            members: initialTeamMembers,

            addMember: (member) =>
                set((state) => ({
                    members: [...state.members, member],
                })),

            updateMember: (id, updates) =>
                set((state) => ({
                    members: state.members.map((member) =>
                        member.id === id ? { ...member, ...updates } : member,
                    ),
                })),

            deleteMember: (id) =>
                set((state) => {
                    const memberToDelete = state.members.find(
                        (member) => member.id === id,
                    );

                    if (!memberToDelete) {
                        return state;
                    }

                    const ownersCount = state.members.filter(
                        (member) => member.role === "owner",
                    ).length;

                    if (memberToDelete.role === "owner" && ownersCount === 1) {
                        return state;
                    }

                    return {
                        members: state.members.filter(
                            (member) => member.id !== id,
                        ),
                    };
                }),
        }),
        {
            name: "nexora-team",
        },
    ),
);
