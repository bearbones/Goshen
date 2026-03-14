import { generateId } from "./ids";
import type { Direction } from "./directions";
import { REVERSE_DIRECTION } from "./directions";
import type {
  Room, Connection, Thing, ThingKind, Scene, ActionRule,
  RuleExpression, ActionTrigger, ActionResponse, RuleBook,
  PropertyDefinition, GoshenProject, GraphLayout,
} from "./types";

export function createRoom(
  name: string,
  position: { x: number; y: number } = { x: 0, y: 0 },
): Room {
  return {
    id: generateId(),
    name,
    description: "",
    position,
    properties: {},
    tags: [],
  };
}

export function createConnection(
  fromRoom: string,
  toRoom: string,
  direction: Direction,
  isOneWay = false,
): Connection {
  return {
    id: generateId(),
    fromRoom,
    toRoom,
    direction,
    reverseDirection: isOneWay ? undefined : REVERSE_DIRECTION[direction],
    isOneWay,
  };
}

export function createThing(
  name: string,
  kind: ThingKind,
  location: string,
): Thing {
  return {
    id: generateId(),
    name,
    kind,
    location,
    description: "",
    understandAs: [],
    properties: {},
    tags: [],
  };
}

export function createScene(name: string, beginsWhen: RuleExpression): Scene {
  return {
    id: generateId(),
    name,
    beginsWhen,
    isRecurring: false,
  };
}

export function createActionRule(
  name: string,
  trigger: ActionTrigger,
  response: ActionResponse,
  rulebook: RuleBook = "instead",
): ActionRule {
  return {
    id: generateId(),
    name,
    trigger,
    response,
    rulebook,
  };
}

export function createGraphLayout(
  name: string,
  type: GraphLayout["type"] = "map",
): GraphLayout {
  return {
    id: generateId(),
    name,
    type,
    viewport: { x: 0, y: 0, zoom: 1 },
  };
}

export function createEmptyProject(title: string, author: string): GoshenProject {
  return {
    version: "1.0.0",
    meta: {
      title,
      author,
      ifid: crypto.randomUUID(),
      inform7Version: "10.1",
    },
    rooms: {},
    connections: {},
    things: {},
    scenes: {},
    actionRules: {},
    propertyDefinitions: [...BUILT_IN_PROPERTIES],
    pluginData: {},
    userSource: "",
    graphLayouts: {},
  };
}

// --- Built-in Property Definitions ---

export const BUILT_IN_PROPERTIES: PropertyDefinition[] = [
  {
    key: "portable",
    label: "Portable",
    type: "boolean",
    defaultValue: { type: "boolean", value: true },
    builtIn: true,
    inform7Adjective: "portable",
    appliesToKinds: ["thing", "container", "supporter", "device"],
  },
  {
    key: "edible",
    label: "Edible",
    type: "boolean",
    defaultValue: { type: "boolean", value: false },
    builtIn: true,
    inform7Adjective: "edible",
    appliesToKinds: ["thing"],
  },
  {
    key: "openable",
    label: "Openable",
    type: "boolean",
    defaultValue: { type: "boolean", value: false },
    builtIn: true,
    inform7Adjective: "openable",
    appliesToKinds: ["container", "door"],
  },
  {
    key: "open",
    label: "Open",
    type: "boolean",
    defaultValue: { type: "boolean", value: false },
    builtIn: true,
    inform7Adjective: "open",
    appliesToKinds: ["container", "door"],
  },
  {
    key: "locked",
    label: "Locked",
    type: "boolean",
    defaultValue: { type: "boolean", value: false },
    builtIn: true,
    inform7Adjective: "locked",
    appliesToKinds: ["container", "door"],
  },
  {
    key: "lockable",
    label: "Lockable",
    type: "boolean",
    defaultValue: { type: "boolean", value: false },
    builtIn: true,
    inform7Adjective: "lockable",
    appliesToKinds: ["container", "door"],
  },
  {
    key: "fixed",
    label: "Fixed in Place",
    type: "boolean",
    defaultValue: { type: "boolean", value: false },
    builtIn: true,
    inform7Adjective: "fixed in place",
    appliesToKinds: ["thing", "container", "supporter", "device"],
  },
  {
    key: "lit",
    label: "Lit",
    type: "boolean",
    defaultValue: { type: "boolean", value: false },
    builtIn: true,
    inform7Adjective: "lit",
    appliesToKinds: ["thing", "device"],
  },
  {
    key: "transparent",
    label: "Transparent",
    type: "boolean",
    defaultValue: { type: "boolean", value: false },
    builtIn: true,
    inform7Adjective: "transparent",
    appliesToKinds: ["container"],
  },
  {
    key: "enterable",
    label: "Enterable",
    type: "boolean",
    defaultValue: { type: "boolean", value: false },
    builtIn: true,
    inform7Adjective: "enterable",
    appliesToKinds: ["container", "supporter"],
  },
  {
    key: "wearable",
    label: "Wearable",
    type: "boolean",
    defaultValue: { type: "boolean", value: false },
    builtIn: true,
    inform7Adjective: "wearable",
    appliesToKinds: ["thing"],
  },
  {
    key: "scenery",
    label: "Scenery",
    type: "boolean",
    defaultValue: { type: "boolean", value: false },
    builtIn: true,
    inform7Adjective: "scenery",
    appliesToKinds: ["thing", "container", "supporter", "device", "backdrop"],
  },
  {
    key: "switchedOn",
    label: "Switched On",
    type: "boolean",
    defaultValue: { type: "boolean", value: false },
    builtIn: true,
    inform7Adjective: "switched on",
    appliesToKinds: ["device"],
  },
];
