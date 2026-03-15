import type { GoshenProject, ActionResponse } from "@/domain";
import type { CompilationContext } from "../core-compiler";
import { compileRuleExpression } from "./rule-expression-compiler";

function compileActionResponse(
  response: ActionResponse,
  project: GoshenProject,
  indent: string,
): string[] {
  const lines: string[] = [];

  switch (response.type) {
    case "say":
      lines.push(`${indent}say "${response.text}";`);
      break;

    case "move": {
      const thing = project.things[response.thing];
      const dest = project.rooms[response.to] ?? project.things[response.to];
      const thingName = thing?.name ?? "(unknown)";
      const destName = dest ? ("name" in dest ? dest.name : "(unknown)") : "(unknown)";
      lines.push(`${indent}now ${thingName} is in ${destName};`);
      break;
    }

    case "changeProperty": {
      const entity = project.rooms[response.entity] ?? project.things[response.entity];
      const entityName = entity ? ("name" in entity ? entity.name : "(unknown)") : "(unknown)";
      const def = project.propertyDefinitions.find((d) => d.key === response.property);

      if (response.value.type === "boolean" && def?.inform7Adjective) {
        if (response.value.value) {
          lines.push(`${indent}now ${entityName} is ${def.inform7Adjective};`);
        } else {
          lines.push(`${indent}now ${entityName} is not ${def.inform7Adjective};`);
        }
      } else {
        lines.push(`${indent}now the ${response.property} of ${entityName} is ${String(response.value.value)};`);
      }
      break;
    }

    case "endGame":
      if (response.style === "victory") {
        lines.push(`${indent}end the story finally;`);
      } else if (response.style === "death") {
        lines.push(`${indent}end the story;`);
      } else if (response.text) {
        lines.push(`${indent}end the story saying "${response.text}";`);
      } else {
        lines.push(`${indent}end the story;`);
      }
      break;

    case "custom":
      lines.push(`${indent}${response.inform7}`);
      break;

    case "sequence":
      for (const step of response.steps) {
        lines.push(...compileActionResponse(step, project, indent));
      }
      break;
  }

  return lines;
}

export function emitActionRules(project: GoshenProject, ctx: CompilationContext): void {
  const rules = Object.values(project.actionRules);
  if (rules.length === 0) return;

  ctx.addComment("Action Rules");
  ctx.addBlankLine();

  for (const rule of rules) {
    const startLine = ctx.currentLine();

    // Build the rule header
    let header = `${rule.rulebook} ${rule.trigger.action}`;

    if (rule.trigger.noun) {
      const nounEntity = project.things[rule.trigger.noun];
      if (nounEntity) {
        header += ` ${nounEntity.name}`;
      }
    }

    if (rule.trigger.secondNoun) {
      const secondEntity = project.things[rule.trigger.secondNoun];
      if (secondEntity) {
        header += ` with ${secondEntity.name}`;
      }
    }

    if (rule.condition) {
      const condText = compileRuleExpression(rule.condition, project);
      header += ` when ${condText}`;
    }

    ctx.addLine(`${header} (this is the ${rule.name} rule):`);

    // Emit the response body
    const bodyLines = compileActionResponse(rule.response, project, "\t");
    for (const line of bodyLines) {
      ctx.addLine(line);
    }

    ctx.addSourceMapEntry({
      entityId: rule.id,
      entityType: "actionRule",
      startLine,
      endLine: ctx.currentLine() - 1,
      section: "actionRules",
    });

    ctx.addBlankLine();
  }
}
