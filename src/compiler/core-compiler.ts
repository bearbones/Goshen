import type { GoshenProject } from "@/domain";
import { SourceMap } from "./source-map";
import type { SourceMapEntry } from "./source-map";
import { emitPropertyDefinitions } from "./emitters/property-emitter";
import { emitRooms } from "./emitters/room-emitter";
import { emitConnections } from "./emitters/connection-emitter";
import { emitThings } from "./emitters/thing-emitter";
import { emitScenes } from "./emitters/scene-emitter";
import { emitActionRules } from "./emitters/action-rule-emitter";

// --- Compilation Diagnostics ---

export interface CompilationDiagnostic {
  entityId?: string;
  severity: "error" | "warning" | "info";
  message: string;
}

// --- Compilation Context ---

export class CompilationContext {
  private lines: string[] = [];
  private sourceMap = new SourceMap();
  readonly diagnostics: CompilationDiagnostic[] = [];

  currentLine(): number {
    return this.lines.length + 1;
  }

  addLine(text: string): void {
    this.lines.push(text);
  }

  addBlankLine(): void {
    this.lines.push("");
  }

  addComment(text: string): void {
    this.lines.push(`[${text}]`);
  }

  addSourceMapEntry(entry: SourceMapEntry): void {
    this.sourceMap.add(entry);
  }

  addDiagnostic(diagnostic: CompilationDiagnostic): void {
    this.diagnostics.push(diagnostic);
  }

  getLines(): string[] {
    return [...this.lines];
  }

  getSourceMap(): SourceMap {
    return this.sourceMap;
  }
}

// --- Plugin compiler hook interface ---

export interface PluginCompilerHook {
  preamble?: (project: GoshenProject) => string;
  compile?: (project: GoshenProject, ctx: CompilationContext) => void;
  validate?: (project: GoshenProject) => CompilationDiagnostic[];
}

// --- Compilation Result ---

export interface CompilationResult {
  source: string;
  sourceMap: SourceMap;
  diagnostics: CompilationDiagnostic[];
}

// --- Compiler Options ---

export interface CompilerOptions {
  plugins?: PluginCompilerHook[];
}

// --- Main Compilation Function ---

export function compile(
  project: GoshenProject,
  options: CompilerOptions = {},
): CompilationResult {
  const ctx = new CompilationContext();
  const plugins = options.plugins ?? [];

  // --- Preamble ---
  ctx.addLine(`"${project.meta.title}" by ${project.meta.author}`);
  ctx.addBlankLine();

  if (project.meta.headline) {
    ctx.addLine(`The story headline is "${project.meta.headline}".`);
    ctx.addBlankLine();
  }

  // Plugin preambles
  for (const plugin of plugins) {
    if (plugin.preamble) {
      const preambleText = plugin.preamble(project);
      if (preambleText) {
        ctx.addLine(preambleText);
        ctx.addBlankLine();
      }
    }
  }

  // --- Generated Source ---
  ctx.addLine("[---- BEGIN GENERATED SOURCE (do not edit) ----]");
  ctx.addBlankLine();

  // 1. Custom property definitions
  emitPropertyDefinitions(project, ctx);

  // 2. Rooms
  emitRooms(project, ctx);

  // 3. Connections
  emitConnections(project, ctx);

  // 4. Things
  emitThings(project, ctx);

  // 5. Scenes
  emitScenes(project, ctx);

  // 6. Action rules
  emitActionRules(project, ctx);

  // 7. Plugin-generated sections
  for (const plugin of plugins) {
    if (plugin.compile) {
      plugin.compile(project, ctx);
    }
  }

  ctx.addLine("[---- END GENERATED SOURCE ----]");
  ctx.addBlankLine();

  // --- User Source (passthrough) ---
  if (project.userSource.trim()) {
    ctx.addLine("[User Source]");
    ctx.addBlankLine();
    ctx.addLine(project.userSource);
    ctx.addBlankLine();
  }

  // --- Plugin validation ---
  for (const plugin of plugins) {
    if (plugin.validate) {
      const pluginDiags = plugin.validate(project);
      ctx.diagnostics.push(...pluginDiags);
    }
  }

  return {
    source: ctx.getLines().join("\n"),
    sourceMap: ctx.getSourceMap(),
    diagnostics: ctx.diagnostics,
  };
}
