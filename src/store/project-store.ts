import { create } from "zustand";
import { temporal } from "zundo";
import type { GoshenProject, EntityId, Room, Connection, Thing, Scene, ActionRule, PropertyDefinition, GraphLayout } from "@/domain";
import { createEmptyProject } from "@/domain";

export interface ProjectState {
  // --- Project data ---
  version: string;
  meta: GoshenProject["meta"];
  rooms: Record<EntityId, Room>;
  connections: Record<EntityId, Connection>;
  things: Record<EntityId, Thing>;
  scenes: Record<EntityId, Scene>;
  actionRules: Record<EntityId, ActionRule>;
  propertyDefinitions: PropertyDefinition[];
  pluginData: Record<string, unknown>;
  userSource: string;
  graphLayouts: Record<string, GraphLayout>;

  // --- Room operations ---
  addRoom: (room: Room) => void;
  updateRoom: (id: EntityId, patch: Partial<Room>) => void;
  removeRoom: (id: EntityId) => void;

  // --- Connection operations ---
  addConnection: (connection: Connection) => void;
  updateConnection: (id: EntityId, patch: Partial<Connection>) => void;
  removeConnection: (id: EntityId) => void;

  // --- Thing operations ---
  addThing: (thing: Thing) => void;
  updateThing: (id: EntityId, patch: Partial<Thing>) => void;
  removeThing: (id: EntityId) => void;

  // --- Scene operations ---
  addScene: (scene: Scene) => void;
  updateScene: (id: EntityId, patch: Partial<Scene>) => void;
  removeScene: (id: EntityId) => void;

  // --- Action rule operations ---
  addActionRule: (rule: ActionRule) => void;
  updateActionRule: (id: EntityId, patch: Partial<ActionRule>) => void;
  removeActionRule: (id: EntityId) => void;

  // --- Property definitions ---
  addPropertyDefinition: (def: PropertyDefinition) => void;
  removePropertyDefinition: (key: string) => void;

  // --- User source ---
  setUserSource: (source: string) => void;

  // --- Project-level operations ---
  loadProject: (project: GoshenProject) => void;
  resetProject: (title?: string, author?: string) => void;
  getProject: () => GoshenProject;
}

function extractProjectData(state: ProjectState): GoshenProject {
  return {
    version: state.version,
    meta: state.meta,
    rooms: state.rooms,
    connections: state.connections,
    things: state.things,
    scenes: state.scenes,
    actionRules: state.actionRules,
    propertyDefinitions: state.propertyDefinitions,
    pluginData: state.pluginData,
    userSource: state.userSource,
    graphLayouts: state.graphLayouts,
  };
}

const defaultProject = createEmptyProject("Untitled", "Anonymous");

export const useProjectStore = create<ProjectState>()(
  temporal(
    (set, get) => ({
      // --- Initial state ---
      ...defaultProject,

      // --- Room operations ---
      addRoom: (room) =>
        set((state) => ({
          rooms: { ...state.rooms, [room.id]: room },
        })),
      updateRoom: (id, patch) =>
        set((state) => {
          const existing = state.rooms[id];
          if (!existing) return {};
          return { rooms: { ...state.rooms, [id]: { ...existing, ...patch } } };
        }),
      removeRoom: (id) =>
        set((state) => {
          const { [id]: _, ...rest } = state.rooms;
          return { rooms: rest };
        }),

      // --- Connection operations ---
      addConnection: (connection) =>
        set((state) => ({
          connections: { ...state.connections, [connection.id]: connection },
        })),
      updateConnection: (id, patch) =>
        set((state) => {
          const existing = state.connections[id];
          if (!existing) return {};
          return { connections: { ...state.connections, [id]: { ...existing, ...patch } } };
        }),
      removeConnection: (id) =>
        set((state) => {
          const { [id]: _, ...rest } = state.connections;
          return { connections: rest };
        }),

      // --- Thing operations ---
      addThing: (thing) =>
        set((state) => ({
          things: { ...state.things, [thing.id]: thing },
        })),
      updateThing: (id, patch) =>
        set((state) => {
          const existing = state.things[id];
          if (!existing) return {};
          return { things: { ...state.things, [id]: { ...existing, ...patch } } };
        }),
      removeThing: (id) =>
        set((state) => {
          const { [id]: _, ...rest } = state.things;
          return { things: rest };
        }),

      // --- Scene operations ---
      addScene: (scene) =>
        set((state) => ({
          scenes: { ...state.scenes, [scene.id]: scene },
        })),
      updateScene: (id, patch) =>
        set((state) => {
          const existing = state.scenes[id];
          if (!existing) return {};
          return { scenes: { ...state.scenes, [id]: { ...existing, ...patch } } };
        }),
      removeScene: (id) =>
        set((state) => {
          const { [id]: _, ...rest } = state.scenes;
          return { scenes: rest };
        }),

      // --- Action rule operations ---
      addActionRule: (rule) =>
        set((state) => ({
          actionRules: { ...state.actionRules, [rule.id]: rule },
        })),
      updateActionRule: (id, patch) =>
        set((state) => {
          const existing = state.actionRules[id];
          if (!existing) return {};
          return { actionRules: { ...state.actionRules, [id]: { ...existing, ...patch } } };
        }),
      removeActionRule: (id) =>
        set((state) => {
          const { [id]: _, ...rest } = state.actionRules;
          return { actionRules: rest };
        }),

      // --- Property definitions ---
      addPropertyDefinition: (def) =>
        set((state) => ({
          propertyDefinitions: [...state.propertyDefinitions, def],
        })),
      removePropertyDefinition: (key) =>
        set((state) => ({
          propertyDefinitions: state.propertyDefinitions.filter((d) => d.key !== key),
        })),

      // --- User source ---
      setUserSource: (source) => set({ userSource: source }),

      // --- Project-level operations ---
      loadProject: (project) => set({ ...project }),
      resetProject: (title = "Untitled", author = "Anonymous") =>
        set({ ...createEmptyProject(title, author) }),
      getProject: () => extractProjectData(get()),
    }),
    {
      limit: 100,
      equality: (pastState, currentState) =>
        JSON.stringify(extractProjectData(pastState as unknown as ProjectState)) ===
        JSON.stringify(extractProjectData(currentState as unknown as ProjectState)),
    },
  ),
);
