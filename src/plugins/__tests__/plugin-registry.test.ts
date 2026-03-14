import { describe, it, expect } from "vitest";
import { PluginRegistry } from "../plugin-registry";
import type { GoshenPlugin } from "../plugin-types";

function createTestPlugin(overrides: Partial<GoshenPlugin> = {}): GoshenPlugin {
  return {
    id: "test-plugin",
    name: "Test Plugin",
    version: "1.0.0",
    ...overrides,
  };
}

describe("PluginRegistry", () => {
  it("registers and retrieves a plugin", async () => {
    const registry = new PluginRegistry();
    const plugin = createTestPlugin();

    await registry.register(plugin);

    expect(registry.getPlugin("test-plugin")).toBe(plugin);
    expect(registry.getAllPlugins()).toHaveLength(1);
  });

  it("throws when registering a duplicate plugin id", async () => {
    const registry = new PluginRegistry();
    await registry.register(createTestPlugin());

    await expect(registry.register(createTestPlugin())).rejects.toThrow(
      'Plugin "test-plugin" is already registered.',
    );
  });

  it("unregisters a plugin", async () => {
    const registry = new PluginRegistry();
    await registry.register(createTestPlugin());
    await registry.unregister("test-plugin");

    expect(registry.getPlugin("test-plugin")).toBeUndefined();
    expect(registry.getAllPlugins()).toHaveLength(0);
  });

  it("throws when unregistering a non-existent plugin", async () => {
    const registry = new PluginRegistry();
    await expect(registry.unregister("nonexistent")).rejects.toThrow(
      'Plugin "nonexistent" is not registered.',
    );
  });

  it("calls activate on registration", async () => {
    const registry = new PluginRegistry();
    let activated = false;
    const plugin = createTestPlugin({
      activate: () => { activated = true; },
    });

    await registry.register(plugin);
    expect(activated).toBe(true);
  });

  it("calls deactivate on unregistration", async () => {
    const registry = new PluginRegistry();
    let deactivated = false;
    const plugin = createTestPlugin({
      deactivate: () => { deactivated = true; },
    });

    await registry.register(plugin);
    await registry.unregister("test-plugin");
    expect(deactivated).toBe(true);
  });

  it("aggregates property definitions from multiple plugins", async () => {
    const registry = new PluginRegistry();

    await registry.register(createTestPlugin({
      id: "plugin-a",
      propertyDefinitions: [
        {
          key: "magical",
          label: "Magical",
          type: "boolean",
          defaultValue: { type: "boolean", value: false },
          builtIn: false,
          appliesToKinds: ["thing"],
        },
      ],
    }));

    await registry.register(createTestPlugin({
      id: "plugin-b",
      propertyDefinitions: [
        {
          key: "fragile",
          label: "Fragile",
          type: "boolean",
          defaultValue: { type: "boolean", value: false },
          builtIn: false,
          appliesToKinds: ["thing", "container"],
        },
      ],
    }));

    const allDefs = registry.getAllPropertyDefinitions();
    expect(allDefs).toHaveLength(2);
    expect(allDefs.map((d) => d.key)).toEqual(["magical", "fragile"]);
  });

  it("returns compiler hooks for registered plugins", async () => {
    const registry = new PluginRegistry();
    await registry.register(createTestPlugin({
      preamble: () => "Include Test Extension by Test Author.",
      compile: (_project, ctx) => {
        ctx.addLine("Test output.");
      },
    }));

    const hooks = registry.getCompilerHooks();
    expect(hooks).toHaveLength(1);
    expect(hooks[0]!.preamble).toBeDefined();
    expect(hooks[0]!.compile).toBeDefined();
  });
});
