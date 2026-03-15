import type { EntityId, Scene } from "@/domain";

export interface ScenesSlice {
  scenes: Record<EntityId, Scene>;
  addScene: (scene: Scene) => void;
  updateScene: (id: EntityId, patch: Partial<Scene>) => void;
  removeScene: (id: EntityId) => void;
}

export type ScenesSliceCreator = (
  set: (fn: (state: { scenes: Record<EntityId, Scene> }) => { scenes: Record<EntityId, Scene> }) => void,
  get: () => { scenes: Record<EntityId, Scene> },
) => ScenesSlice;

export const createScenesSlice: ScenesSliceCreator = (set, _get) => ({
  scenes: {},
  addScene: (scene) =>
    set((state) => ({
      scenes: { ...state.scenes, [scene.id]: scene },
    })),
  updateScene: (id, patch) =>
    set((state) => {
      const existing = state.scenes[id];
      if (!existing) return state;
      return {
        scenes: { ...state.scenes, [id]: { ...existing, ...patch } },
      };
    }),
  removeScene: (id) =>
    set((state) => {
      const { [id]: _, ...rest } = state.scenes;
      return { scenes: rest };
    }),
});
