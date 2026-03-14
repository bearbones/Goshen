import { CURRENT_VERSION } from "./file-format";

type Migration = (data: unknown) => unknown;

/**
 * Registry of migrations, keyed by the version they migrate FROM.
 * Each migration transforms data from version N to version N+1.
 */
const MIGRATIONS: Record<string, Migration> = {
  // Example for future use:
  // "1.0.0": (data) => {
  //   const d = data as Record<string, unknown>;
  //   // ... transform ...
  //   return { ...d, version: "1.1.0" };
  // },
};

const VERSION_ORDER = [CURRENT_VERSION];

/**
 * Runs the migration chain from the given version to the current version.
 * If no migration is needed, returns the data as-is.
 */
export function migrateProject(data: unknown, fromVersion: string): unknown {
  let current = data;
  let currentVersion = fromVersion;

  const startIdx = VERSION_ORDER.indexOf(currentVersion);
  if (startIdx === -1) {
    // Unknown version - return as-is and let validation catch issues
    return current;
  }

  for (let i = startIdx; i < VERSION_ORDER.length - 1; i++) {
    const version = VERSION_ORDER[i]!;
    const migration = MIGRATIONS[version];
    if (migration) {
      current = migration(current);
      currentVersion = VERSION_ORDER[i + 1]!;
    }
  }

  return current;
}
