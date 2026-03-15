import type { GoshenProject } from "@/domain";
import { GoshenProjectSchema } from "@/domain";
import { migrateProject } from "./migration";

export type DeserializeResult =
  | { ok: true; project: GoshenProject }
  | { ok: false; error: string };

/**
 * Deserializes a JSON string into a validated GoshenProject.
 * Runs migration if the version is older, then validates with Zod.
 */
export function deserializeProject(json: string): DeserializeResult {
  let raw: unknown;
  try {
    raw = JSON.parse(json);
  } catch {
    return { ok: false, error: "Invalid JSON" };
  }

  if (typeof raw !== "object" || raw === null) {
    return { ok: false, error: "Project file must be a JSON object" };
  }

  // Run migration chain if needed
  const rawObj = raw as Record<string, unknown>;
  const version = typeof rawObj["version"] === "string" ? rawObj["version"] : "1.0.0";
  const migrated = migrateProject(raw, version);

  // Validate with Zod
  const result = GoshenProjectSchema.safeParse(migrated);
  if (!result.success) {
    const issues = result.error.issues
      .map((i) => `${i.path.join(".")}: ${i.message}`)
      .join("; ");
    return { ok: false, error: `Validation failed: ${issues}` };
  }

  return { ok: true, project: result.data as GoshenProject };
}
