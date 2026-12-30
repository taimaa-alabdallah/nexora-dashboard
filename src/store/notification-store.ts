import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { Notification } from "../types/notification";

import { initialNotifications } from "../data/notifications";

interface NotificationsState {
    notifications: Notification[];
    dismissedDeadlineIds: string[];
    dismissedTaskDeadlineIds: string[];
    removeDuplicateNotifications: () => void;
    addNotification: (notification: Notification) => void;
    markAsRead: (id: string) => void;
    markAllAsRead: () => void;
    deleteNotification: (id: string) => void;
    clearAllNotifications: () => void;
}

export const useNotificationsStore = create<NotificationsState>()(
    persist(
        (set) => ({
            notifications: initialNotifications,

            dismissedDeadlineIds: [],

            dismissedTaskDeadlineIds: [],

            addNotification: (notification) =>
                set((state) => ({
                    notifications: [
                        notification,
                        ...state.notifications.filter(
                            (item) => item.id !== notification.id,
                        ),
                    ],
                })),

            markAsRead: (id) =>
                set((state) => ({
                    notifications: state.notifications.map((notification) =>
                        notification.id === id
                            ? { ...notification, isRead: true }
                            : notification,
                    ),
                })),

            markAllAsRead: () =>
                set((state) => ({
                    notifications: state.notifications.map((notification) => ({
                        ...notification,
                        isRead: true,
                    })),
                })),

            deleteNotification: (id) =>
                set((state) => ({
                    notifications: state.notifications.filter(
                        (notification) => notification.id !== id,
                    ),

                    dismissedDeadlineIds: id.startsWith("deadline-")
                        ? Array.from(
                              new Set([...state.dismissedDeadlineIds, id]),
                          )
                        : state.dismissedDeadlineIds,

                    dismissedTaskDeadlineIds: id.startsWith("task-deadline-")
                        ? Array.from(
                              new Set([...state.dismissedTaskDeadlineIds, id]),
                          )
                        : state.dismissedTaskDeadlineIds,
                })),

            clearAllNotifications: () =>
                set({
                    notifications: [],
                }),

            removeDuplicateNotifications: () =>
                set((state) => {
                    const uniqueNotifications = Array.from(
                        new Map(
                            state.notifications.map((notification) => [
                                notification.id,
                                notification,
                            ]),
                        ).values(),
                    );

                    if (
                        uniqueNotifications.length ===
                        state.notifications.length
                    ) {
                        return state;
                    }

                    return {
                        notifications: uniqueNotifications,
                    };
                }),
        }),
        {
            name: "nexora-notifications",
        },
    ),
);
