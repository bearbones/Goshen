import type { EntityId, Thing } from "@/domain";

export interface ThingsSlice {
  things: Record<EntityId, Thing>;
  addThing: (thing: Thing) => void;
  updateThing: (id: EntityId, patch: Partial<Thing>) => void;
  removeThing: (id: EntityId) => void;
  getThingsInRoom: (roomId: EntityId) => Thing[];
}

export type ThingsSliceCreator = (
  set: (fn: (state: { things: Record<EntityId, Thing> }) => { things: Record<EntityId, Thing> }) => void,
  get: () => { things: Record<EntityId, Thing> },
) => ThingsSlice;

export const createThingsSlice: ThingsSliceCreator = (set, get) => ({
  things: {},
  addThing: (thing) =>
    set((state) => ({
      things: { ...state.things, [thing.id]: thing },
    })),
  updateThing: (id, patch) =>
    set((state) => {
      const existing = state.things[id];
      if (!existing) return state;
      return {
        things: { ...state.things, [id]: { ...existing, ...patch } },
      };
    }),
  removeThing: (id) =>
    set((state) => {
      const { [id]: _, ...rest } = state.things;
      return { things: rest };
    }),
  getThingsInRoom: (roomId) =>
    Object.values(get().things).filter((t) => t.location === roomId),
});
