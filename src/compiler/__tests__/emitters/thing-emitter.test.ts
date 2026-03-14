import { describe, it, expect } from "vitest";
import { CompilationContext } from "../../core-compiler";
import { emitThings } from "../../emitters/thing-emitter";
import { createEmptyProject, createRoom, createThing } from "@/domain";

describe("thing-emitter", () => {
  it("emits nothing for a project with no things", () => {
    const project = createEmptyProject("Test", "Author");
    const ctx = new CompilationContext();
    emitThings(project, ctx);
    expect(ctx.getLines()).toHaveLength(0);
  });

  it("emits a thing with kind, location, and description", () => {
    const project = createEmptyProject("Test", "Author");
    const room = createRoom("Kitchen");
    project.rooms[room.id] = room;
    const thing = createThing("brass key", "thing", room.id);
    thing.description = "A small key.";
    project.things[thing.id] = thing;

    const ctx = new CompilationContext();
    emitThings(project, ctx);
    const output = ctx.getLines().join("\n");

    expect(output).toContain("brass key is a thing in Kitchen.");
    expect(output).toContain("A small key.");
  });

  it("emits a container with properties", () => {
    const project = createEmptyProject("Test", "Author");
    const room = createRoom("Room");
    project.rooms[room.id] = room;
    const chest = createThing("chest", "container", room.id);
    chest.properties = {
      openable: { type: "boolean", value: true },
      locked: { type: "boolean", value: true },
    };
    project.things[chest.id] = chest;

    const ctx = new CompilationContext();
    emitThings(project, ctx);
    const output = ctx.getLines().join("\n");

    expect(output).toContain("chest is a container in Room.");
    expect(output).toContain("chest is openable.");
    expect(output).toContain("chest is locked.");
  });

  it("emits understand-as synonyms", () => {
    const project = createEmptyProject("Test", "Author");
    const room = createRoom("Room");
    project.rooms[room.id] = room;
    const thing = createThing("old key", "thing", room.id);
    thing.understandAs = ["key", "rusty key"];
    project.things[thing.id] = thing;

    const ctx = new CompilationContext();
    emitThings(project, ctx);
    const output = ctx.getLines().join("\n");

    expect(output).toContain('Understand "key" or "rusty key" as old key.');
  });

  it("emits initial appearance", () => {
    const project = createEmptyProject("Test", "Author");
    const room = createRoom("Room");
    project.rooms[room.id] = room;
    const thing = createThing("newspaper", "thing", room.id);
    thing.initialAppearance = "A newspaper lies on the floor.";
    project.things[thing.id] = thing;

    const ctx = new CompilationContext();
    emitThings(project, ctx);
    const output = ctx.getLines().join("\n");

    expect(output).toContain('The initial appearance of newspaper is "A newspaper lies on the floor."');
  });
});
