import type { GoshenProject, PropertyValue } from "@/domain";
import type { CompilationContext } from "../core-compiler";

function emitPropertyAssertions(name: string, properties: Record<string, PropertyValue>, project: GoshenProject): string[] {
  const lines: string[] = [];
  for (const [key, propValue] of Object.entries(properties)) {
    const def = project.propertyDefinitions.find((d) => d.key === key);
    if (!def) continue;

    if (propValue.type === "boolean" && propValue.value && def.inform7Adjective) {
      lines.push(`${name} is ${def.inform7Adjective}.`);
    } else if (propValue.type === "boolean" && !propValue.value && def.inform7Adjective) {
      lines.push(`${name} is not ${def.inform7Adjective}.`);
    }
  }
  return lines;
}

export function emitRooms(project: GoshenProject, ctx: CompilationContext): void {
  const rooms = Object.values(project.rooms);
  if (rooms.length === 0) return;

  ctx.addComment("Rooms");
  ctx.addBlankLine();

  for (const room of rooms) {
    const startLine = ctx.currentLine();

    // Room declaration with description
    if (room.description) {
      ctx.addLine(`${room.name} is a room. "${room.description}"`);
    } else {
      ctx.addLine(`${room.name} is a room.`);
    }

    // Property assertions
    const propLines = emitPropertyAssertions(room.name, room.properties, project);
    for (const line of propLines) {
      ctx.addLine(line);
    }

    ctx.addSourceMapEntry({
      entityId: room.id,
      entityType: "room",
      startLine,
      endLine: ctx.currentLine() - 1,
      section: "rooms",
    });

    ctx.addBlankLine();
  }
}
