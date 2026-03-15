import { create } from "zustand";
import type { EntityId } from "@/domain";

export type ActivePanel = "graph" | "table" | "source" | "properties";

export interface UIState {
  activePanel: ActivePanel;
  selectedEntityIds: EntityId[];
  compiledSource: string | null;

  setActivePanel: (panel: ActivePanel) => void;
  selectEntities: (ids: EntityId[]) => void;
  toggleEntitySelection: (id: EntityId) => void;
  clearSelection: () => void;
  setCompiledSource: (source: string | null) => void;
}

export const useUIStore = create<UIState>()((set) => ({
  activePanel: "graph",
  selectedEntityIds: [],
  compiledSource: null,

  setActivePanel: (panel) => set({ activePanel: panel }),
  selectEntities: (ids) => set({ selectedEntityIds: ids }),
  toggleEntitySelection: (id) =>
    set((state) => {
      const exists = state.selectedEntityIds.includes(id);
      return {
        selectedEntityIds: exists
          ? state.selectedEntityIds.filter((eid) => eid !== id)
          : [...state.selectedEntityIds, id],
      };
    }),
  clearSelection: () => set({ selectedEntityIds: [] }),
  setCompiledSource: (source) => set({ compiledSource: source }),
}));
