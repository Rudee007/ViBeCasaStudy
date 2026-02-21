
export interface notificationsSlice {
    notification: {id: string, message: string, read: boolean} [] | null;
    addNotification: (notification: {id: string,message: string}[]) => void;
    markAsRead: (notification: {id: string,read: boolean}) => void;
    clearNotifications: () => void;
}

export const createNotificationSlice = (set: any) => ({

    notification: [],
     addNotification: (notification: { id: string; message: string }[]) => set({notification}),
    
    markAsRead: (notification: { id: string; read: boolean }) =>
    set((state: notificationsSlice) => ({
      notification: (state.notification ?? []).map((n) =>
        n.id === notification.id ? { ...n, read: notification.read } : n
      ),
    })),

    clearNotifications: () => set({notification: null}),

});

