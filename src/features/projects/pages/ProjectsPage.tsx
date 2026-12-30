import { useMemo, useState } from "react";
import { FolderKanban, Plus } from "lucide-react";
import ConfirmationModal from "../../../components/common/ConfirmationModal";

import { useProjectsStore } from "../../../store/projects-store";
import { useNotificationsStore } from "../../../store/notification-store";
import type { ProjectStatus } from "../../../types/project";
import type { ProjectFormValues } from "../schemas/project-schema";
import type { Project } from "../../../types/project";

import ProjectCard from "../components/ProjectCard";
import ProjectFilters from "../components/ProjectFilters";
import ProjectForm from "../components/ProjectForm";
import ProjectModal from "../components/ProjectModal";

function ProjectsPage() {
    const projects = useProjectsStore((state) => state.projects);
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedStatus, setSelectedStatus] = useState<ProjectStatus | "all">(
        "all",
    );

    const filteredProjects = useMemo(() => {
        return projects.filter((project) => {
            const search = searchQuery.trim().toLowerCase();

            const matchesSearch =
                project.name.toLowerCase().includes(search) ||
                project.description.toLowerCase().includes(search);

            const matchesStatus =
                selectedStatus === "all" || project.status === selectedStatus;

            return matchesSearch && matchesStatus;
        });
    }, [projects, searchQuery, selectedStatus]);

    const isProjectNameTaken = (name: string, currentId?: string) => {
        return projects.some(
            (project) =>
                project.name.trim().toLowerCase() ===
                    name.trim().toLowerCase() && project.id !== currentId,
        );
    };

    const [isModalOpen, setIsModalOpen] = useState(false);
    const addProject = useProjectsStore((state) => state.addProject);
    const addNotification = useNotificationsStore(
        (state) => state.addNotification,
    );

    const handleCreateProject = (data: ProjectFormValues) => {
        if (isProjectNameTaken(data.name)) {
            alert("A project with this name already exists.");
            return;
        }

        const newProject = {
            id: crypto.randomUUID(),
            name: data.name.trim(),
            description: data.description.trim(),
            status: data.status,
            startDate: data.startDate,
            dueDate: data.dueDate,
            progress: 0,
            members: [],
            tasksCount: 0,
            completedTasks: 0,
        };

        addProject(newProject);

        addNotification({
            id: crypto.randomUUID(),
            title: "New Project Created",
            message: `The project "${newProject.name}" has been successfully created.`,
            type: "project",
            isRead: false,
            createdAt: new Date().toISOString(),
        });

        setIsModalOpen(false);
    };

    const [editingProject, setEditingProject] = useState<Project | null>(null);
    const updateProject = useProjectsStore((state) => state.updateProject);
    const handleEditProject = (data: ProjectFormValues) => {
        if (!editingProject) return;

        if (isProjectNameTaken(data.name, editingProject.id)) {
            alert("A project with this name already exists.");
            return;
        }

        const updatedProjectName = data.name.trim();

        updateProject(editingProject.id, {
            ...data,
            name: updatedProjectName,
            description: data.description.trim(),
        });

        addNotification({
            id: crypto.randomUUID(),
            title: "Project Updated",
            message: `The project "${updatedProjectName}" has been updated successfully.`,
            type: "project",
            isRead: false,
            createdAt: new Date().toISOString(),
        });

        setEditingProject(null);
        setIsModalOpen(false);
    };
    const openEditModal = (project: Project) => {
        setEditingProject(project);
        setIsModalOpen(true);
    };

    const [deletingProject, setDeletingProject] = useState<Project | null>(
        null,
    );
    const deleteProject = useProjectsStore((state) => state.deleteProject);
    const handleDeleteProject = () => {
        if (!deletingProject) return;

        const deletedProjectName = deletingProject.name;

        deleteProject(deletingProject.id);

        addNotification({
            id: crypto.randomUUID(),
            title: "Project Deleted",
            message: `The project "${deletedProjectName}" has been deleted.`,
            type: "project",
            isRead: false,
            createdAt: new Date().toISOString(),
        });

        setDeletingProject(null);
    };

    return (
        <div className="mx-auto max-w-[1600px] space-y-7">
            {/* Page Header */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <div className="flex items-center gap-2">
                        <FolderKanban size={22} className="text-primary-600" />

                        <h2 className="text-2xl font-bold tracking-tight text-foreground">
                            Projects
                        </h2>
                    </div>

                    <p className="mt-2 text-sm text-muted">
                        Manage and track all your workspace projects.
                    </p>
                </div>

                <button
                    type="button"
                    title="Project creation will be implemented in the CRUD stage"
                    className="flex  items-center justify-center gap-2 rounded-xl bg-primary-600 px-5 py-3 text-sm font-semibold text-white"
                    onClick={() => setIsModalOpen(true)}
                >
                    <Plus size={18} />
                    New Project
                </button>
            </div>

            {/* Filters */}
            <ProjectFilters
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                selectedStatus={selectedStatus}
                onStatusChange={setSelectedStatus}
            />

            {/* Results Header */}
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h3 className="text-base font-bold text-foreground">
                        All Projects
                    </h3>

                    <p className="mt-1 text-sm text-muted">
                        Showing {filteredProjects.length} of {projects.length}{" "}
                        projects
                    </p>
                </div>

                {(searchQuery || selectedStatus !== "all") && (
                    <button
                        type="button"
                        onClick={() => {
                            setSearchQuery("");
                            setSelectedStatus("all");
                        }}
                        className="text-sm font-semibold text-primary-600 hover:text-primary-700"
                    >
                        Clear filters
                    </button>
                )}
            </div>

            {/* Projects Grid */}
            {filteredProjects.length > 0 ? (
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 2xl:grid-cols-3">
                    {filteredProjects.map((project) => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                            onEdit={openEditModal}
                            onDelete={setDeletingProject}
                        />
                    ))}
                </div>
            ) : (
                <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-white px-5 text-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-50 text-primary-600">
                        <FolderKanban size={26} />
                    </div>

                    <h3 className="mt-4 text-lg font-bold text-foreground">
                        No projects found
                    </h3>

                    <p className="mt-2 text-sm text-muted">
                        Try changing your search or filters, or create a new
                        project.
                    </p>

                    <button
                        type="button"
                        onClick={() => setIsModalOpen(true)}
                        className="mt-5 rounded-lg bg-primary-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-primary-700"
                    >
                        Create Project
                    </button>
                </div>
            )}

            <ProjectModal
                isOpen={isModalOpen}
                title={editingProject ? "Edit Project" : "Create New Project"}
                onClose={() => {
                    setIsModalOpen(false);
                    setEditingProject(null);
                }}
            >
                <ProjectForm
                    key={editingProject?.id ?? "new-project"}
                    initialValues={
                        editingProject
                            ? {
                                  name: editingProject.name,
                                  description: editingProject.description,
                                  status: editingProject.status,
                                  startDate: editingProject.startDate,
                                  dueDate: editingProject.dueDate,
                              }
                            : undefined
                    }
                    submitLabel={
                        editingProject ? "Save Changes" : "Create Project"
                    }
                    onSubmit={
                        editingProject ? handleEditProject : handleCreateProject
                    }
                    onCancel={() => {
                        setIsModalOpen(false);
                        setEditingProject(null);
                    }}
                />
            </ProjectModal>

            <ConfirmationModal
                isOpen={Boolean(deletingProject)}
                title="Delete Project"
                message={`Are you sure you want to delete "${deletingProject?.name}"? This action cannot be undone.`}
                confirmLabel="Delete Project"
                onConfirm={handleDeleteProject}
                onCancel={() => setDeletingProject(null)}
            />
        </div>
    );
}

export default ProjectsPage;
