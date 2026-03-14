import { describe, it, expect } from "vitest";
import { serializeProject } from "../serializer";
import { deserializeProject } from "../deserializer";
import { createSmallProject } from "@/__test-fixtures__/small-project";
import { createEmptyProject } from "@/domain";

describe("persistence round-trip", () => {
  it("round-trips an empty project", () => {
    const original = createEmptyProject("Test", "Author");
    const json = serializeProject(original);
    const result = deserializeProject(json);

    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.project.meta.title).toBe("Test");
      expect(result.project.meta.author).toBe("Author");
      expect(Object.keys(result.project.rooms)).toHaveLength(0);
    }
  });

  it("round-trips a small project preserving all entities", () => {
    const original = createSmallProject();
    const json = serializeProject(original);
    const result = deserializeProject(json);

    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.project.meta.title).toBe("The Test House");
      expect(Object.keys(result.project.rooms)).toHaveLength(3);
      expect(Object.keys(result.project.connections)).toHaveLength(2);
      expect(Object.keys(result.project.things)).toHaveLength(4);
      expect(Object.keys(result.project.scenes)).toHaveLength(1);
      expect(Object.keys(result.project.actionRules)).toHaveLength(1);
    }
  });

  it("preserves thing properties through round-trip", () => {
    const original = createSmallProject();
    const json = serializeProject(original);
    const result = deserializeProject(json);

    expect(result.ok).toBe(true);
    if (result.ok) {
      const chest = result.project.things["thing-2"];
      expect(chest).toBeDefined();
      expect(chest!.properties["openable"]).toEqual({ type: "boolean", value: true });
      expect(chest!.properties["locked"]).toEqual({ type: "boolean", value: true });
    }
  });

  it("preserves scene conditions through round-trip", () => {
    const original = createSmallProject();
    const json = serializeProject(original);
    const result = deserializeProject(json);

    expect(result.ok).toBe(true);
    if (result.ok) {
      const scene = result.project.scenes["scene-1"];
      expect(scene).toBeDefined();
      expect(scene!.beginsWhen).toEqual({
        type: "playerCarries",
        thing: "thing-1",
      });
    }
  });

  it("rejects invalid JSON", () => {
    const result = deserializeProject("not valid json");
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.error).toBe("Invalid JSON");
    }
  });

  it("rejects a project missing required fields", () => {
    const result = deserializeProject(JSON.stringify({ version: "1.0.0" }));
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.error).toContain("Validation failed");
    }
  });
});
