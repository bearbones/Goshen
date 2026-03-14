import type { PluginRegistry } from "./plugin-registry";

/**
 * Loads all built-in (bundled) plugins into the registry.
 * Future: support dynamic loading from a plugins directory on disk.
 */
export async function loadBuiltinPlugins(_registry: PluginRegistry): Promise<void> {
  // No built-in plugins yet.
  // When plugins are created, import and register them here:
  //
  //   import { EpistemologyPlugin } from "./builtins/epistemology";
  //   await registry.register(EpistemologyPlugin);
}
