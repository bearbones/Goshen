import type { GoshenProject } from "@/domain";

/**
 * Serializes a GoshenProject to a JSON string for saving to disk.
 */
export function serializeProject(project: GoshenProject): string {
  return JSON.stringify(project, null, 2);
}
