
import type { Project } from "../../types/project";
import { projects as initialProjects } from "../../data/projects";

const STORAGE_KEY = "nexora_projects";

export const projectStorage = {
    getAll(): Project[] {
        try {
            const storedData = localStorage.getItem(STORAGE_KEY);

            if (storedData) {
                return JSON.parse(storedData) as Project[];
            }

            localStorage.setItem(STORAGE_KEY, JSON.stringify(initialProjects));

            return initialProjects;
        } catch (error) {
            console.error("Failed to load projects:", error);
            return initialProjects;
        }
    },

    save(projects: Project[]): void {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
        } catch (error) {
            console.error("Failed to save projects:", error);
        }
    },

    reset(): void {
        localStorage.removeItem(STORAGE_KEY);
    },
};
