import { create } from "zustand";
import { Argument } from "./types";

interface DebateStore {
  currentDebateId: string | null;
  arguments: Argument[];
  summary: string | null;
  isComplete: boolean;
  isLoading: boolean;
  error: string | null;

  setDebateId: (id: string) => void;
  addArgument: (arg: Argument) => void;
  setSummary: (summary: string) => void;
  setComplete: () => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

export const useDebateStore = create<DebateStore>((set) => ({
  currentDebateId: null,
  arguments: [],
  summary: null,
  isComplete: false,
  isLoading: false,
  error: null,

  setDebateId: (id) => set({ currentDebateId: id }),
  addArgument: (arg) =>
    set((state) => ({ arguments: [...state.arguments, arg] })),
  setSummary: (summary) => set({ summary }),
  setComplete: () => set({ isComplete: true }),
  setLoading: (loading) => set({ isLoading: loading }),
  setError: (error) => set({ error }),
  reset: () =>
    set({
      currentDebateId: null,
      arguments: [],
      summary: null,
      isComplete: false,
      isLoading: false,
      error: null,
    }),
}));
