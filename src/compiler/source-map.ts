import type { EntityId } from "@/domain";

export interface SourceMapEntry {
  entityId: EntityId;
  entityType: "room" | "thing" | "connection" | "scene" | "actionRule" | "property";
  startLine: number;
  endLine: number;
  section: string;
}

export class SourceMap {
  private entries: SourceMapEntry[] = [];

  add(entry: SourceMapEntry): void {
    this.entries.push(entry);
  }

  getAll(): SourceMapEntry[] {
    return [...this.entries];
  }

  findByLine(line: number): SourceMapEntry | undefined {
    return this.entries.find((e) => line >= e.startLine && line <= e.endLine);
  }

  findByEntity(entityId: EntityId): SourceMapEntry[] {
    return this.entries.filter((e) => e.entityId === entityId);
  }
}
