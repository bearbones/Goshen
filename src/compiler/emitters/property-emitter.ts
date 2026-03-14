import type { GoshenProject } from "@/domain";
import type { CompilationContext } from "../core-compiler";

/**
 * Emits custom property definitions (non-built-in).
 * Built-in properties (portable, edible, etc.) are already known to Inform 7,
 * so only user-defined properties need declaration.
 */
export function emitPropertyDefinitions(project: GoshenProject, ctx: CompilationContext): void {
  const customProps = project.propertyDefinitions.filter((d) => !d.builtIn);
  if (customProps.length === 0) return;

  ctx.addComment("Custom Property Definitions");
  ctx.addBlankLine();

  for (const prop of customProps) {
    const startLine = ctx.currentLine();
    const kindsText = prop.appliesToKinds.join(" or ");

    switch (prop.type) {
      case "boolean": {
        const adjective = prop.inform7Adjective ?? prop.key;
        ctx.addLine(`A ${kindsText} can be ${adjective} or not ${adjective}. A ${kindsText} is usually not ${adjective}.`);
        break;
      }
      case "text":
        ctx.addLine(`A ${kindsText} has a text called ${prop.key}.`);
        break;
      case "number":
        ctx.addLine(`A ${kindsText} has a number called ${prop.key}.`);
        break;
      case "enum": {
        if (prop.defaultValue.type === "enum") {
          const opts = prop.defaultValue.options.join(", ");
          ctx.addLine(`${prop.key} is a kind of value. The ${prop.key} values are ${opts}.`);
          ctx.addLine(`A ${kindsText} has a ${prop.key}.`);
        }
        break;
      }
    }

    ctx.addSourceMapEntry({
      entityId: prop.key,
      entityType: "property",
      startLine,
      endLine: ctx.currentLine() - 1,
      section: "properties",
    });

    ctx.addBlankLine();
  }
}
