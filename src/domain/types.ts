import type { EntityId } from "./ids";
import type { Direction } from "./directions";

// --- Property System ---

export type PropertyValueType = "boolean" | "text" | "number" | "enum";

export type PropertyValue =
  | { type: "boolean"; value: boolean }
  | { type: "text"; value: string }
  | { type: "number"; value: number }
  | { type: "enum"; value: string; options: string[] };

export interface PropertyDefinition {
  key: string;
  label: string;
  type: PropertyValueType;
  defaultValue: PropertyValue;
  builtIn: boolean;
  inform7Adjective?: string;
  appliesToKinds: ThingKind[];
}

// --- Rooms ---

export interface Room {
  id: EntityId;
  name: string;
  description: string;
  position: { x: number; y: number };
  properties: Record<string, PropertyValue>;
  tags: string[];
}

// --- Connections ---

export interface Connection {
  id: EntityId;
  fromRoom: EntityId;
  toRoom: EntityId;
  direction: Direction;
  reverseDirection?: Direction;
  isOneWay: boolean;
  condition?: RuleExpression;
}

// --- Things ---

export const THING_KINDS = [
  "thing", "container", "supporter", "door",
  "device", "vehicle", "person", "backdrop",
] as const;

export type ThingKind = (typeof THING_KINDS)[number];

export interface Thing {
  id: EntityId;
  name: string;
  printedName?: string;
  kind: ThingKind;
  location: EntityId;
  description: string;
  initialAppearance?: string;
  understandAs: string[];
  properties: Record<string, PropertyValue>;
  tags: string[];
}

// --- Scenes ---

export interface Scene {
  id: EntityId;
  name: string;
  beginsWhen: RuleExpression;
  endsWhen?: RuleExpression;
  isRecurring: boolean;
}

// --- Rule Expressions ---

export type RuleExpression =
  | { type: "and"; children: RuleExpression[] }
  | { type: "or"; children: RuleExpression[] }
  | { type: "not"; child: RuleExpression }
  | { type: "playerIn"; room: EntityId }
  | { type: "playerCarries"; thing: EntityId }
  | { type: "propertyCheck"; entity: EntityId; property: string; value: PropertyValue }
  | { type: "sceneActive"; scene: EntityId }
  | { type: "custom"; inform7: string }
  | { type: "plugin"; pluginId: string; expressionType: string; data?: unknown };

// --- Action Rules ---

export type RuleBook = "before" | "instead" | "after" | "check" | "carry out" | "report";

export interface ActionTrigger {
  action: string;
  noun?: EntityId;
  secondNoun?: EntityId;
}

export type ActionResponse =
  | { type: "say"; text: string }
  | { type: "move"; thing: EntityId; to: EntityId }
  | { type: "changeProperty"; entity: EntityId; property: string; value: PropertyValue }
  | { type: "endGame"; style: "victory" | "death" | "custom"; text?: string }
  | { type: "custom"; inform7: string }
  | { type: "sequence"; steps: ActionResponse[] };

export interface ActionRule {
  id: EntityId;
  name: string;
  trigger: ActionTrigger;
  condition?: RuleExpression;
  response: ActionResponse;
  rulebook: RuleBook;
}

// --- Graph Layouts ---

export type GraphLayerType = "map" | "scene" | "conversation" | "custom";

export interface GraphLayout {
  id: string;
  name: string;
  type: GraphLayerType;
  viewport: { x: number; y: number; zoom: number };
}

// --- Project (Root) ---

export interface ProjectMetadata {
  title: string;
  author: string;
  headline?: string;
  ifid: string;
  inform7Version: string;
}

export interface GoshenProject {
  version: string;
  meta: ProjectMetadata;
  rooms: Record<EntityId, Room>;
  connections: Record<EntityId, Connection>;
  things: Record<EntityId, Thing>;
  scenes: Record<EntityId, Scene>;
  actionRules: Record<EntityId, ActionRule>;
  propertyDefinitions: PropertyDefinition[];
  pluginData: Record<string, unknown>;
  userSource: string;
  graphLayouts: Record<string, GraphLayout>;
}
