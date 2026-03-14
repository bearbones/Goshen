import type { GoshenProject } from "@/domain";
import type { CompilationContext } from "../core-compiler";
import { compileRuleExpression } from "./rule-expression-compiler";

export function emitScenes(project: GoshenProject, ctx: CompilationContext): void {
  const scenes = Object.values(project.scenes);
  if (scenes.length === 0) return;

  ctx.addComment("Scenes");
  ctx.addBlankLine();

  for (const scene of scenes) {
    const startLine = ctx.currentLine();

    ctx.addLine(`${scene.name} is a scene.`);

    if (scene.isRecurring) {
      ctx.addLine(`${scene.name} is recurring.`);
    }

    const beginsCondition = compileRuleExpression(scene.beginsWhen, project);
    ctx.addLine(`${scene.name} begins when ${beginsCondition}.`);

    if (scene.endsWhen) {
      const endsCondition = compileRuleExpression(scene.endsWhen, project);
      ctx.addLine(`${scene.name} ends when ${endsCondition}.`);
    }

    ctx.addSourceMapEntry({
      entityId: scene.id,
      entityType: "scene",
      startLine,
      endLine: ctx.currentLine() - 1,
      section: "scenes",
    });

    ctx.addBlankLine();
  }
}
