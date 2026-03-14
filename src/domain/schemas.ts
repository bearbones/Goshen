import { z } from "zod";
import { DIRECTIONS } from "./directions";
import { THING_KINDS } from "./types";

// --- Property Values ---

const BooleanPropertyValue = z.object({
  type: z.literal("boolean"),
  value: z.boolean(),
});

const TextPropertyValue = z.object({
  type: z.literal("text"),
  value: z.string(),
});

const NumberPropertyValue = z.object({
  type: z.literal("number"),
  value: z.number(),
});

const EnumPropertyValue = z.object({
  type: z.literal("enum"),
  value: z.string(),
  options: z.array(z.string()),
});

export const PropertyValueSchema = z.discriminatedUnion("type", [
  BooleanPropertyValue,
  TextPropertyValue,
  NumberPropertyValue,
  EnumPropertyValue,
]);

export const PropertyDefinitionSchema = z.object({
  key: z.string().min(1),
  label: z.string().min(1),
  type: z.enum(["boolean", "text", "number", "enum"]),
  defaultValue: PropertyValueSchema,
  builtIn: z.boolean(),
  inform7Adjective: z.string().optional(),
  appliesToKinds: z.array(z.enum(THING_KINDS)),
});

// --- Direction ---

const DirectionSchema = z.enum(DIRECTIONS);

// --- Rule Expression (recursive) ---

import type { RuleExpression } from "./types";

export const RuleExpressionSchema: z.ZodType<RuleExpression> = z.lazy(() =>
  z.union([
    z.object({ type: z.literal("and"), children: z.array(RuleExpressionSchema) }),
    z.object({ type: z.literal("or"), children: z.array(RuleExpressionSchema) }),
    z.object({ type: z.literal("not"), child: RuleExpressionSchema }),
    z.object({ type: z.literal("playerIn"), room: z.string() }),
    z.object({ type: z.literal("playerCarries"), thing: z.string() }),
    z.object({
      type: z.literal("propertyCheck"),
      entity: z.string(),
      property: z.string(),
      value: PropertyValueSchema,
    }),
    z.object({ type: z.literal("sceneActive"), scene: z.string() }),
    z.object({ type: z.literal("custom"), inform7: z.string() }),
    z.object({
      type: z.literal("plugin"),
      pluginId: z.string(),
      expressionType: z.string(),
      data: z.unknown(),
    }),
  ]),
);

// --- Room ---

export const RoomSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  description: z.string(),
  position: z.object({ x: z.number(), y: z.number() }),
  properties: z.record(z.string(), PropertyValueSchema),
  tags: z.array(z.string()),
});

// --- Connection ---

export const ConnectionSchema = z.object({
  id: z.string().min(1),
  fromRoom: z.string().min(1),
  toRoom: z.string().min(1),
  direction: DirectionSchema,
  reverseDirection: DirectionSchema.optional(),
  isOneWay: z.boolean(),
  condition: RuleExpressionSchema.optional(),
});

// --- Thing ---

export const ThingSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  printedName: z.string().optional(),
  kind: z.enum(THING_KINDS),
  location: z.string().min(1),
  description: z.string(),
  initialAppearance: z.string().optional(),
  understandAs: z.array(z.string()),
  properties: z.record(z.string(), PropertyValueSchema),
  tags: z.array(z.string()),
});

// --- Scene ---

export const SceneSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  beginsWhen: RuleExpressionSchema,
  endsWhen: RuleExpressionSchema.optional(),
  isRecurring: z.boolean(),
});

// --- Action Trigger ---

const ActionTriggerSchema = z.object({
  action: z.string().min(1),
  noun: z.string().optional(),
  secondNoun: z.string().optional(),
});

// --- Action Response (recursive) ---

export const ActionResponseSchema: z.ZodType = z.lazy(() =>
  z.discriminatedUnion("type", [
    z.object({ type: z.literal("say"), text: z.string() }),
    z.object({ type: z.literal("move"), thing: z.string(), to: z.string() }),
    z.object({
      type: z.literal("changeProperty"),
      entity: z.string(),
      property: z.string(),
      value: PropertyValueSchema,
    }),
    z.object({
      type: z.literal("endGame"),
      style: z.enum(["victory", "death", "custom"]),
      text: z.string().optional(),
    }),
    z.object({ type: z.literal("custom"), inform7: z.string() }),
    z.object({ type: z.literal("sequence"), steps: z.array(z.lazy(() => ActionResponseSchema)) }),
  ]),
);

// --- Action Rule ---

export const ActionRuleSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  trigger: ActionTriggerSchema,
  condition: RuleExpressionSchema.optional(),
  response: ActionResponseSchema,
  rulebook: z.enum(["before", "instead", "after", "check", "carry out", "report"]),
});

// --- Graph Layout ---

export const GraphLayoutSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  type: z.enum(["map", "scene", "conversation", "custom"]),
  viewport: z.object({ x: z.number(), y: z.number(), zoom: z.number() }),
});

// --- Project Metadata ---

const ProjectMetadataSchema = z.object({
  title: z.string().min(1),
  author: z.string().min(1),
  headline: z.string().optional(),
  ifid: z.string().min(1),
  inform7Version: z.string().min(1),
});

// --- Project (Root) ---

export const GoshenProjectSchema = z.object({
  version: z.string().min(1),
  meta: ProjectMetadataSchema,
  rooms: z.record(z.string(), RoomSchema),
  connections: z.record(z.string(), ConnectionSchema),
  things: z.record(z.string(), ThingSchema),
  scenes: z.record(z.string(), SceneSchema),
  actionRules: z.record(z.string(), ActionRuleSchema),
  propertyDefinitions: z.array(PropertyDefinitionSchema),
  pluginData: z.record(z.string(), z.unknown()),
  userSource: z.string(),
  graphLayouts: z.record(z.string(), GraphLayoutSchema),
});
