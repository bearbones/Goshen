import type { EntityId, Connection } from "@/domain";

export interface ConnectionsSlice {
  connections: Record<EntityId, Connection>;
  addConnection: (connection: Connection) => void;
  updateConnection: (id: EntityId, patch: Partial<Connection>) => void;
  removeConnection: (id: EntityId) => void;
  getConnectionsForRoom: (roomId: EntityId) => Connection[];
}

export type ConnectionsSliceCreator = (
  set: (fn: (state: { connections: Record<EntityId, Connection> }) => { connections: Record<EntityId, Connection> }) => void,
  get: () => { connections: Record<EntityId, Connection> },
) => ConnectionsSlice;

export const createConnectionsSlice: ConnectionsSliceCreator = (set, get) => ({
  connections: {},
  addConnection: (connection) =>
    set((state) => ({
      connections: { ...state.connections, [connection.id]: connection },
    })),
  updateConnection: (id, patch) =>
    set((state) => {
      const existing = state.connections[id];
      if (!existing) return state;
      return {
        connections: { ...state.connections, [id]: { ...existing, ...patch } },
      };
    }),
  removeConnection: (id) =>
    set((state) => {
      const { [id]: _, ...rest } = state.connections;
      return { connections: rest };
    }),
  getConnectionsForRoom: (roomId) =>
    Object.values(get().connections).filter(
      (c) => c.fromRoom === roomId || c.toRoom === roomId,
    ),
});
