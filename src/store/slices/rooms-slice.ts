import type { EntityId, Room } from "@/domain";

export interface RoomsSlice {
  rooms: Record<EntityId, Room>;
  addRoom: (room: Room) => void;
  updateRoom: (id: EntityId, patch: Partial<Room>) => void;
  removeRoom: (id: EntityId) => void;
  getRoomById: (id: EntityId) => Room | undefined;
}

export type RoomsSliceCreator = (
  set: (fn: (state: { rooms: Record<EntityId, Room> }) => { rooms: Record<EntityId, Room> }) => void,
  get: () => { rooms: Record<EntityId, Room> },
) => RoomsSlice;

export const createRoomsSlice: RoomsSliceCreator = (set, get) => ({
  rooms: {},
  addRoom: (room) =>
    set((state) => ({
      rooms: { ...state.rooms, [room.id]: room },
    })),
  updateRoom: (id, patch) =>
    set((state) => {
      const existing = state.rooms[id];
      if (!existing) return state;
      return {
        rooms: { ...state.rooms, [id]: { ...existing, ...patch } },
      };
    }),
  removeRoom: (id) =>
    set((state) => {
      const { [id]: _, ...rest } = state.rooms;
      return { rooms: rest };
    }),
  getRoomById: (id) => get().rooms[id],
});
