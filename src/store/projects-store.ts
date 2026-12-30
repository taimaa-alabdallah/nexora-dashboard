import { create } from "zustand";
import { persist } from "zustand/middleware";
import { projects as initialProjects } from "../data/projects";
import type { Project } from "../types/project";

interface ProjectsState {
    projects: Project[];
    addProject: (project: Project) => void;
    updateProject: (id: string, updates: Partial<Project>) => void;
    deleteProject: (id: string) => void;
}

export const useProjectsStore = create<ProjectsState>()(
    persist(
        (set) => ({
            projects: initialProjects,

            addProject: (project) =>
                set((state) => ({
                    projects: [...state.projects, project],
                })),

            updateProject: (id, updates) =>
                set((state) => ({
                    projects: state.projects.map((project) =>
                        project.id === id
                            ? { ...project, ...updates }
                            : project,
                    ),
                })),

            deleteProject: (id) =>
                set((state) => ({
                    projects: state.projects.filter(
                        (project) => project.id !== id,
                    ),
                })),
        }),
        {
            name: "nexora-projects",
        },
    ),
);
