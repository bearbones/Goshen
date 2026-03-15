import type { GoshenProject } from "@/domain";
import { DIRECTION_INFORM7 } from "@/domain";
import type { CompilationContext } from "../core-compiler";
import { compileRuleExpression } from "./rule-expression-compiler";

export function emitConnections(project: GoshenProject, ctx: CompilationContext): void {
  const connections = Object.values(project.connections);
  if (connections.length === 0) return;

  ctx.addComment("Map Connections");
  ctx.addBlankLine();

  for (const conn of connections) {
    const fromRoom = project.rooms[conn.fromRoom];
    const toRoom = project.rooms[conn.toRoom];
    if (!fromRoom || !toRoom) continue;

    const startLine = ctx.currentLine();
    const dir = DIRECTION_INFORM7[conn.direction];

    if (conn.isOneWay) {
      ctx.addLine(`${dir} of ${fromRoom.name} is ${toRoom.name}.`);
    } else {
      ctx.addLine(`${dir} of ${fromRoom.name} is ${toRoom.name}.`);
    }

    // Conditional connections emit an instead rule
    if (conn.condition) {
      const condText = compileRuleExpression(conn.condition, project);
      ctx.addLine(`Instead of going ${dir} from ${fromRoom.name} when ${condText} is false:`);
      ctx.addLine(`\tsay "You can't go that way right now."`);
    }

    ctx.addSourceMapEntry({
      entityId: conn.id,
      entityType: "connection",
      startLine,
      endLine: ctx.currentLine() - 1,
      section: "connections",
    });

    ctx.addBlankLine();
  }
}
