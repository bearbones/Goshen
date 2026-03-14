import type { GoshenProject, RuleExpression } from "@/domain";

/**
 * Compiles a RuleExpression AST node into an Inform 7 condition string.
 */
export function compileRuleExpression(
  expr: RuleExpression,
  project: GoshenProject,
): string {
  switch (expr.type) {
    case "and":
      return expr.children
        .map((c) => compileRuleExpression(c, project))
        .join(" and ");

    case "or":
      return expr.children
        .map((c) => compileRuleExpression(c, project))
        .join(" or ");

    case "not":
      return `not (${compileRuleExpression(expr.child, project)})`;

    case "playerIn": {
      const room = project.rooms[expr.room];
      return room ? `the player is in ${room.name}` : `the player is in (unknown room)`;
    }

    case "playerCarries": {
      const thing = project.things[expr.thing];
      return thing ? `the player carries ${thing.name}` : `the player carries (unknown thing)`;
    }

    case "propertyCheck": {
      const entity =
        project.rooms[expr.entity] ??
        project.things[expr.entity];
      const entityName = entity ? ("name" in entity ? entity.name : "(unknown)") : "(unknown)";
      const def = project.propertyDefinitions.find((d) => d.key === expr.property);

      if (expr.value.type === "boolean" && def?.inform7Adjective) {
        return expr.value.value
          ? `${entityName} is ${def.inform7Adjective}`
          : `${entityName} is not ${def.inform7Adjective}`;
      }

      return `${entityName}'s ${expr.property} is ${String(expr.value.value)}`;
    }

    case "sceneActive": {
      const scene = project.scenes[expr.scene];
      return scene ? `${scene.name} is happening` : `(unknown scene) is happening`;
    }

    case "custom":
      return expr.inform7;

    case "plugin":
      // Plugin expressions are compiled by the plugin; fall back to placeholder
      return `[plugin:${expr.pluginId}:${expr.expressionType}]`;
  }
}
