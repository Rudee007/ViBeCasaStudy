import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { createUserSlice, type UserSlice } from './slices/userSlice';
import { createFileSlice, type FileSlice } from './slices/fileSlice';
import { createNotificationSlice, type notificationsSlice  } from './slices/notificationsSlice';
type DesignHubStore = UserSlice & FileSlice  & notificationsSlice;

export const useDesignHubStore = create<DesignHubStore>()(
  devtools(
    persist(
      (set, get) => ({
        ...createUserSlice(set),
        ...createFileSlice(set),
        ...createNotificationSlice(set),
      }),
      { name: 'designhub-store' }
    )
  )
);