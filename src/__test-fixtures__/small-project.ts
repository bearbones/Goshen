import type { GoshenProject } from "@/domain";
import { BUILT_IN_PROPERTIES } from "@/domain";

/**
 * A small test project: 3 rooms, 2 connections, 4 things, 1 scene, 1 action rule.
 * Used as both a test fixture and documentation of the compilation contract.
 */
export function createSmallProject(): GoshenProject {
  return {
    version: "1.0.0",
    meta: {
      title: "The Test House",
      author: "Test Author",
      headline: "An Interactive Test",
      ifid: "00000000-0000-0000-0000-000000000001",
      inform7Version: "10.1",
    },
    rooms: {
      "room-1": {
        id: "room-1",
        name: "The Kitchen",
        description: "A clean, well-lit space with copper pots hanging from the ceiling.",
        position: { x: 0, y: 0 },
        properties: {},
        tags: [],
      },
      "room-2": {
        id: "room-2",
        name: "The Hallway",
        description: "A narrow corridor with faded wallpaper.",
        position: { x: 200, y: 0 },
        properties: {},
        tags: [],
      },
      "room-3": {
        id: "room-3",
        name: "The Garden",
        description: "A lush garden filled with roses.",
        position: { x: 200, y: 200 },
        properties: {},
        tags: [],
      },
    },
    connections: {
      "conn-1": {
        id: "conn-1",
        fromRoom: "room-1",
        toRoom: "room-2",
        direction: "east",
        reverseDirection: "west",
        isOneWay: false,
      },
      "conn-2": {
        id: "conn-2",
        fromRoom: "room-2",
        toRoom: "room-3",
        direction: "south",
        reverseDirection: "north",
        isOneWay: false,
      },
    },
    things: {
      "thing-1": {
        id: "thing-1",
        name: "brass key",
        kind: "thing",
        location: "room-1",
        description: "A small brass key with an ornate handle.",
        understandAs: ["key", "old key"],
        properties: {},
        tags: [],
      },
      "thing-2": {
        id: "thing-2",
        name: "wooden chest",
        kind: "container",
        location: "room-2",
        description: "A sturdy wooden chest with iron bands.",
        understandAs: ["chest", "box"],
        properties: {
          openable: { type: "boolean", value: true },
          locked: { type: "boolean", value: true },
          lockable: { type: "boolean", value: true },
        },
        tags: [],
      },
      "thing-3": {
        id: "thing-3",
        name: "old newspaper",
        kind: "thing",
        location: "room-1",
        description: "Yesterday's newspaper, already yellowing.",
        initialAppearance: "An old newspaper lies crumpled on the counter.",
        understandAs: ["newspaper", "paper"],
        properties: {},
        tags: [],
      },
      "thing-4": {
        id: "thing-4",
        name: "rose bush",
        kind: "backdrop",
        location: "room-3",
        description: "A magnificent rose bush in full bloom.",
        understandAs: ["roses", "bush"],
        properties: {
          scenery: { type: "boolean", value: true },
        },
        tags: [],
      },
    },
    scenes: {
      "scene-1": {
        id: "scene-1",
        name: "The Discovery",
        beginsWhen: {
          type: "playerCarries",
          thing: "thing-1",
        },
        endsWhen: {
          type: "propertyCheck",
          entity: "thing-2",
          property: "open",
          value: { type: "boolean", value: true },
        },
        isRecurring: false,
      },
    },
    actionRules: {
      "rule-1": {
        id: "rule-1",
        name: "unlock the chest",
        trigger: {
          action: "unlocking",
          noun: "thing-2",
        },
        condition: {
          type: "playerCarries",
          thing: "thing-1",
        },
        response: {
          type: "sequence",
          steps: [
            { type: "say", text: "You turn the brass key in the lock. Click!" },
            {
              type: "changeProperty",
              entity: "thing-2",
              property: "locked",
              value: { type: "boolean", value: false },
            },
          ],
        },
        rulebook: "instead",
      },
    },
    propertyDefinitions: [...BUILT_IN_PROPERTIES],
    pluginData: {},
    userSource: "",
    graphLayouts: {},
  };
}
