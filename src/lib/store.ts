import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Note = {
  id: string;
  pageId: string;
  text: string;
  createdAt: number;
  updatedAt: number;
};

type Mode = "gui" | "cli";

type State = {
  pageId: string;
  mode: Mode;
  notes: Note[];
  draft: string;
  setPage: (id: string) => void;
  setMode: (mode: Mode) => void;
  setDraft: (draft: string) => void;
  addNote: (pageId: string, text: string) => string | null;
  updateNote: (id: string, text: string) => void;
  removeNote: (id: string) => void;
};

const MAX = 2000;

export const useMeow = create<State>()(
  persist(
    (set, get) => ({
      pageId: "inicio",
      mode: "gui",
      notes: [],
      draft: "",
      setPage: (pageId) => set({ pageId }),
      setMode: (mode) => set({ mode }),
      setDraft: (draft) => set({ draft }),
      addNote: (pageId, text) => {
        const clean = text.trim();
        if (!clean || clean.length > MAX) return null;
        const note: Note = {
          id: crypto.randomUUID(),
          pageId,
          text: clean,
          createdAt: Date.now(),
          updatedAt: Date.now(),
        };
        set({ notes: [note, ...get().notes] });
        return note.id;
      },
      updateNote: (id, text) => {
        const clean = text.trim();
        if (clean.length > MAX) return;
        set({
          notes: get().notes.flatMap((note) => {
            if (note.id !== id) return [note];
            if (!clean) return [];
            return [{ ...note, text: clean, updatedAt: Date.now() }];
          }),
        });
      },
      removeNote: (id) => set({ notes: get().notes.filter((note) => note.id !== id) }),
    }),
    {
      name: "meow-terminal",
      skipHydration: true,
      partialize: (state) => ({
        pageId: state.pageId,
        mode: state.mode,
        notes: state.notes,
      }),
    },
  ),
);
