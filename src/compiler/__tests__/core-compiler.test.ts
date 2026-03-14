import { describe, it, expect } from "vitest";
import { compile } from "../core-compiler";
import { createSmallProject } from "@/__test-fixtures__/small-project";
import { createEmptyProject } from "@/domain";

describe("core-compiler", () => {
  it("compiles an empty project", () => {
    const project = createEmptyProject("Test Story", "Test Author");
    const result = compile(project);

    expect(result.source).toContain('"Test Story" by Test Author');
    expect(result.source).toContain("[---- BEGIN GENERATED SOURCE (do not edit) ----]");
    expect(result.source).toContain("[---- END GENERATED SOURCE ----]");
    expect(result.diagnostics).toHaveLength(0);
  });

  it("compiles a small project with rooms, things, connections, scenes, and rules", () => {
    const project = createSmallProject();
    const result = compile(project);

    // Preamble
    expect(result.source).toContain('"The Test House" by Test Author');
    expect(result.source).toContain('The story headline is "An Interactive Test".');

    // Rooms
    expect(result.source).toContain("The Kitchen is a room.");
    expect(result.source).toContain("The Hallway is a room.");
    expect(result.source).toContain("The Garden is a room.");

    // Room descriptions
    expect(result.source).toContain("A clean, well-lit space with copper pots hanging from the ceiling.");

    // Connections
    expect(result.source).toContain("east of The Kitchen is The Hallway.");
    expect(result.source).toContain("south of The Hallway is The Garden.");

    // Things
    expect(result.source).toContain("brass key is a thing in The Kitchen.");
    expect(result.source).toContain("wooden chest is a container in The Hallway.");
    expect(result.source).toContain("rose bush is a backdrop in The Garden.");

    // Thing properties
    expect(result.source).toContain("wooden chest is openable.");
    expect(result.source).toContain("wooden chest is locked.");
    expect(result.source).toContain("rose bush is scenery.");

    // Understand as
    expect(result.source).toContain('Understand "key" or "old key" as brass key.');

    // Initial appearance
    expect(result.source).toContain('The initial appearance of old newspaper is "An old newspaper lies crumpled on the counter."');

    // Scene
    expect(result.source).toContain("The Discovery is a scene.");
    expect(result.source).toContain("The Discovery begins when the player carries brass key.");

    // Action rule
    expect(result.source).toContain("instead unlocking wooden chest when the player carries brass key");
    expect(result.source).toContain('say "You turn the brass key in the lock. Click!"');

    // No diagnostics
    expect(result.diagnostics).toHaveLength(0);
  });

  it("includes user source as passthrough", () => {
    const project = createEmptyProject("Test", "Author");
    project.userSource = "Every turn: say \"Tick.\";";
    const result = compile(project);

    expect(result.source).toContain('Every turn: say "Tick.";');
  });

  it("generates source map entries", () => {
    const project = createSmallProject();
    const result = compile(project);

    const roomEntries = result.sourceMap.getAll().filter((e) => e.entityType === "room");
    expect(roomEntries.length).toBe(3);

    const thingEntries = result.sourceMap.getAll().filter((e) => e.entityType === "thing");
    expect(thingEntries.length).toBe(4);
  });

  it("integrates plugin compiler hooks", () => {
    const project = createEmptyProject("Test", "Author");
    const result = compile(project, {
      plugins: [
        {
          preamble: () => 'Include Epistemology by Eric Eve.',
          compile: (_proj, ctx) => {
            ctx.addComment("Epistemology plugin output");
            ctx.addLine("A thing has a number called familiarity.");
          },
          validate: () => [
            { severity: "info", message: "Epistemology plugin loaded" },
          ],
        },
      ],
    });

    expect(result.source).toContain("Include Epistemology by Eric Eve.");
    expect(result.source).toContain("[Epistemology plugin output]");
    expect(result.source).toContain("A thing has a number called familiarity.");
    expect(result.diagnostics).toHaveLength(1);
    expect(result.diagnostics[0]!.message).toBe("Epistemology plugin loaded");
  });
});
