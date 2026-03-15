import type { GoshenPlugin } from "./plugin-types";
import type { GoshenProject, PropertyDefinition, ThingKind } from "@/domain";
import type { PluginCompilerHook } from "@/compiler";

export class PluginRegistry {
  private plugins = new Map<string, GoshenPlugin>();

  async register(plugin: GoshenPlugin): Promise<void> {
    if (this.plugins.has(plugin.id)) {
      throw new Error(`Plugin "${plugin.id}" is already registered.`);
    }
    this.plugins.set(plugin.id, plugin);
    if (plugin.activate) {
      await plugin.activate();
    }
  }

  async unregister(pluginId: string): Promise<void> {
    const plugin = this.plugins.get(pluginId);
    if (!plugin) {
      throw new Error(`Plugin "${pluginId}" is not registered.`);
    }
    if (plugin.deactivate) {
      await plugin.deactivate();
    }
    this.plugins.delete(pluginId);
  }

  getPlugin(pluginId: string): GoshenPlugin | undefined {
    return this.plugins.get(pluginId);
  }

  getAllPlugins(): GoshenPlugin[] {
    return Array.from(this.plugins.values());
  }

  // --- Aggregated contributions ---

  getAllPropertyDefinitions(): PropertyDefinition[] {
    const defs: PropertyDefinition[] = [];
    for (const plugin of this.plugins.values()) {
      if (plugin.propertyDefinitions) {
        defs.push(...plugin.propertyDefinitions);
      }
    }
    return defs;
  }

  getAllThingKinds(): ThingKind[] {
    const kinds: ThingKind[] = [];
    for (const plugin of this.plugins.values()) {
      if (plugin.thingKinds) {
        kinds.push(...plugin.thingKinds);
      }
    }
    return kinds;
  }

  getAllNodeTypes(): Record<string, unknown> {
    const nodeTypes: Record<string, unknown> = {};
    for (const plugin of this.plugins.values()) {
      if (plugin.nodeTypes) {
        Object.assign(nodeTypes, plugin.nodeTypes);
      }
    }
    return nodeTypes;
  }

  getAllEdgeTypes(): Record<string, unknown> {
    const edgeTypes: Record<string, unknown> = {};
    for (const plugin of this.plugins.values()) {
      if (plugin.edgeTypes) {
        Object.assign(edgeTypes, plugin.edgeTypes);
      }
    }
    return edgeTypes;
  }

  // --- Compilation integration ---

  getCompilerHooks(): PluginCompilerHook[] {
    return this.getAllPlugins().map((plugin) => ({
      preamble: plugin.preamble,
      compile: plugin.compile,
      validate: plugin.validate,
    }));
  }

  compileRuleExpression(
    pluginId: string,
    expressionType: string,
    data: unknown,
    project: GoshenProject,
  ): string | undefined {
    const plugin = this.plugins.get(pluginId);
    if (!plugin?.ruleExpressionCompilers) return undefined;
    const compiler = plugin.ruleExpressionCompilers[expressionType];
    if (!compiler) return undefined;
    return compiler(data, project);
  }
}
