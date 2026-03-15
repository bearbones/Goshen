import { create } from "zustand";
import type { EntityId } from "@/domain";

/** Top-level pages the user can navigate between */
export type Page = "worldMap" | "things" | "scenes" | "rules" | "source";

export interface UIState {
  activePage: Page;
  selectedEntityIds: EntityId[];
  detailPanelOpen: boolean;
  compiledSource: string | null;

  setActivePage: (page: Page) => void;
  selectEntities: (ids: EntityId[]) => void;
  selectEntity: (id: EntityId) => void;
  toggleEntitySelection: (id: EntityId) => void;
  clearSelection: () => void;
  setDetailPanelOpen: (open: boolean) => void;
  setCompiledSource: (source: string | null) => void;
}

export const useUIStore = create<UIState>()((set) => ({
  activePage: "worldMap",
  selectedEntityIds: [],
  detailPanelOpen: false,
  compiledSource: null,

  setActivePage: (page) => set({ activePage: page, selectedEntityIds: [], detailPanelOpen: false }),
  selectEntities: (ids) => set({ selectedEntityIds: ids, detailPanelOpen: ids.length > 0 }),
  selectEntity: (id) => set({ selectedEntityIds: [id], detailPanelOpen: true }),
  toggleEntitySelection: (id) =>
    set((state) => {
      const exists = state.selectedEntityIds.includes(id);
      const next = exists
        ? state.selectedEntityIds.filter((eid) => eid !== id)
        : [...state.selectedEntityIds, id];
      return { selectedEntityIds: next, detailPanelOpen: next.length > 0 };
    }),
  clearSelection: () => set({ selectedEntityIds: [], detailPanelOpen: false }),
  setDetailPanelOpen: (open) => set({ detailPanelOpen: open }),
  setCompiledSource: (source) => set({ compiledSource: source }),
}));
