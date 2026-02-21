import { create } from 'zustand';

interface Collaborator {
  id: string;
  name: string;
  email: string;
}

interface CollaboratorState {
  collaborators: Collaborator[];
  setCollaborators: (users: Collaborator[]) => void;
}

export const useCollaboratorStore = create<CollaboratorState>((set) => ({
  collaborators: [],
  setCollaborators: (users) => set({ collaborators: users }),
}));
