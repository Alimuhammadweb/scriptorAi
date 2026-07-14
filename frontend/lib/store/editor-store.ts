import { create } from "zustand";

export type SaveStatus = "idle" | "saving" | "saved" | "error";

interface EditorState {
  activeChapterId: string | null;
  saveStatus: SaveStatus;
  wordCount: number;
  charCount: number;
  aiPanelOpen: boolean;
  setActiveChapter: (id: string | null) => void;
  setSaveStatus: (status: SaveStatus) => void;
  setCounts: (words: number, chars: number) => void;
  toggleAiPanel: (open?: boolean) => void;
}

export const useEditorStore = create<EditorState>((set) => ({
  activeChapterId: null,
  saveStatus: "idle",
  wordCount: 0,
  charCount: 0,
  aiPanelOpen: false,
  setActiveChapter: (id) => set({ activeChapterId: id }),
  setSaveStatus: (status) => set({ saveStatus: status }),
  setCounts: (words, chars) => set({ wordCount: words, charCount: chars }),
  toggleAiPanel: (open) =>
    set((state) => ({ aiPanelOpen: open ?? !state.aiPanelOpen })),
}));
