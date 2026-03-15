import type { GoshenProject, PropertyValue } from "@/domain";
import type { CompilationContext } from "../core-compiler";

function emitThingPropertyAssertions(
  name: string,
  properties: Record<string, PropertyValue>,
  project: GoshenProject,
): string[] {
  const lines: string[] = [];
  for (const [key, propValue] of Object.entries(properties)) {
    const def = project.propertyDefinitions.find((d) => d.key === key);
    if (!def) continue;
    if (propValue.type === "boolean" && def.inform7Adjective) {
      if (propValue.value) {
        lines.push(`${name} is ${def.inform7Adjective}.`);
      } else {
        lines.push(`${name} is not ${def.inform7Adjective}.`);
      }
    }
  }
  return lines;
}

export function emitThings(project: GoshenProject, ctx: CompilationContext): void {
  const things = Object.values(project.things);
  if (things.length === 0) return;

  ctx.addComment("Things");
  ctx.addBlankLine();

  for (const thing of things) {
    const startLine = ctx.currentLine();

    // Find the location name
    const locationRoom = project.rooms[thing.location];
    const locationThing = project.things[thing.location];
    const locationName = locationRoom?.name ?? locationThing?.name ?? "(unknown)";

    // Kind declaration + location
    const kind = thing.kind === "thing" ? "thing" : thing.kind;

    if (thing.description) {
      ctx.addLine(`${thing.name} is a ${kind} in ${locationName}. "${thing.description}"`);
    } else {
      ctx.addLine(`${thing.name} is a ${kind} in ${locationName}.`);
    }

    // Printed name override
    if (thing.printedName) {
      ctx.addLine(`The printed name of ${thing.name} is "${thing.printedName}".`);
    }

    // Initial appearance
    if (thing.initialAppearance) {
      ctx.addLine(`The initial appearance of ${thing.name} is "${thing.initialAppearance}".`);
    }

    // Understand as (synonyms)
    if (thing.understandAs.length > 0) {
      const synonyms = thing.understandAs.map((s) => `"${s}"`).join(" or ");
      ctx.addLine(`Understand ${synonyms} as ${thing.name}.`);
    }

    // Properties
    const propLines = emitThingPropertyAssertions(thing.name, thing.properties, project);
    for (const line of propLines) {
      ctx.addLine(line);
    }

    ctx.addSourceMapEntry({
      entityId: thing.id,
      entityType: "thing",
      startLine,
      endLine: ctx.currentLine() - 1,
      section: "things",
    });

    ctx.addBlankLine();
  }
}
