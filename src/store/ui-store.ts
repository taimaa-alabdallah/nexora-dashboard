import { create } from "zustand";

interface UIState {
    sidebarCollapsed: boolean;
    mobileSidebarOpen: boolean;

    toggleSidebar: () => void;
    setSidebarCollapsed: (value: boolean) => void;
    setMobileSidebarOpen: (value: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
    sidebarCollapsed: false,
    mobileSidebarOpen: false,

    toggleSidebar: () =>
        set((state) => ({
            sidebarCollapsed: !state.sidebarCollapsed,
        })),

    setSidebarCollapsed: (value) => set({ sidebarCollapsed: value }),
    setMobileSidebarOpen: (value) => set({ mobileSidebarOpen: value }),
}));

