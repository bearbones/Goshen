import { describe, it, expect } from "vitest";
import { CompilationContext } from "../../core-compiler";
import { emitRooms } from "../../emitters/room-emitter";
import { createEmptyProject, createRoom } from "@/domain";

describe("room-emitter", () => {
  it("emits nothing for a project with no rooms", () => {
    const project = createEmptyProject("Test", "Author");
    const ctx = new CompilationContext();
    emitRooms(project, ctx);
    expect(ctx.getLines()).toHaveLength(0);
  });

  it("emits a room with description", () => {
    const project = createEmptyProject("Test", "Author");
    const room = createRoom("The Kitchen");
    room.description = "A warm kitchen.";
    project.rooms[room.id] = room;

    const ctx = new CompilationContext();
    emitRooms(project, ctx);
    const output = ctx.getLines().join("\n");

    expect(output).toContain("The Kitchen is a room.");
    expect(output).toContain("A warm kitchen.");
  });

  it("emits a room without description", () => {
    const project = createEmptyProject("Test", "Author");
    const room = createRoom("Empty Room");
    project.rooms[room.id] = room;

    const ctx = new CompilationContext();
    emitRooms(project, ctx);
    const output = ctx.getLines().join("\n");

    expect(output).toContain("Empty Room is a room.");
    expect(output).not.toContain('""');
  });

  it("emits room properties", () => {
    const project = createEmptyProject("Test", "Author");
    const room = createRoom("Bright Room");
    room.properties = { lit: { type: "boolean", value: true } };
    project.rooms[room.id] = room;

    const ctx = new CompilationContext();
    emitRooms(project, ctx);
    const output = ctx.getLines().join("\n");

    expect(output).toContain("Bright Room is lit.");
  });

  it("creates source map entries for each room", () => {
    const project = createEmptyProject("Test", "Author");
    project.rooms["r1"] = { ...createRoom("Room A"), id: "r1" };
    project.rooms["r2"] = { ...createRoom("Room B"), id: "r2" };

    const ctx = new CompilationContext();
    emitRooms(project, ctx);
    const entries = ctx.getSourceMap().getAll();

    expect(entries).toHaveLength(2);
    expect(entries[0]!.entityId).toBe("r1");
    expect(entries[1]!.entityId).toBe("r2");
  });
});
