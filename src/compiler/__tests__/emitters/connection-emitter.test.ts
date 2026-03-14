import { describe, it, expect } from "vitest";
import { CompilationContext } from "../../core-compiler";
import { emitConnections } from "../../emitters/connection-emitter";
import { createEmptyProject, createRoom, createConnection } from "@/domain";

describe("connection-emitter", () => {
  it("emits nothing for a project with no connections", () => {
    const project = createEmptyProject("Test", "Author");
    const ctx = new CompilationContext();
    emitConnections(project, ctx);
    expect(ctx.getLines()).toHaveLength(0);
  });

  it("emits a two-way connection", () => {
    const project = createEmptyProject("Test", "Author");
    const r1 = { ...createRoom("Kitchen"), id: "r1" };
    const r2 = { ...createRoom("Hallway"), id: "r2" };
    project.rooms["r1"] = r1;
    project.rooms["r2"] = r2;

    const conn = createConnection("r1", "r2", "east");
    project.connections[conn.id] = conn;

    const ctx = new CompilationContext();
    emitConnections(project, ctx);
    const output = ctx.getLines().join("\n");

    expect(output).toContain("east of Kitchen is Hallway.");
  });

  it("emits a conditional connection", () => {
    const project = createEmptyProject("Test", "Author");
    const r1 = { ...createRoom("Room A"), id: "r1" };
    const r2 = { ...createRoom("Room B"), id: "r2" };
    project.rooms["r1"] = r1;
    project.rooms["r2"] = r2;

    const conn = createConnection("r1", "r2", "north");
    conn.condition = { type: "custom", inform7: "the door is unlocked" };
    project.connections[conn.id] = conn;

    const ctx = new CompilationContext();
    emitConnections(project, ctx);
    const output = ctx.getLines().join("\n");

    expect(output).toContain("north of Room A is Room B.");
    expect(output).toContain("the door is unlocked");
  });

  it("skips connections with missing rooms", () => {
    const project = createEmptyProject("Test", "Author");
    const conn = createConnection("missing-1", "missing-2", "north");
    project.connections[conn.id] = conn;

    const ctx = new CompilationContext();
    emitConnections(project, ctx);
    const lines = ctx.getLines().filter((l) => l.includes("is"));

    // Only the comment line should have text; no connection lines
    expect(lines.every((l) => l.startsWith("["))).toBe(true);
  });
});
