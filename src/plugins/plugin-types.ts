import type { GoshenProject, PropertyDefinition, ThingKind } from "@/domain";
import type { CompilationContext, CompilationDiagnostic } from "@/compiler";

/**
 * Interface that all Goshen plugins must implement.
 *
 * Plugins extend the IDE with support for Inform 7 community extensions.
 * They can contribute new property definitions, thing kinds, compilation hooks,
 * and (eventually) custom UI components.
 */
export interface GoshenPlugin {
  /** Unique plugin identifier, e.g. "epistemology" */
  id: string;

  /** Human-readable display name */
  name: string;

  /** Plugin version string */
  version: string;

  /** Optional description */
  description?: string;

  /** The Inform 7 extension this plugin provides visual support for */
  inform7Extension?: {
    name: string;
    version?: string;
  };

  // --- Domain contributions ---

  /** Additional property definitions contributed by this plugin */
  propertyDefinitions?: PropertyDefinition[];

  /** Additional thing kinds contributed by this plugin */
  thingKinds?: ThingKind[];

  /** Additional rule expression type handlers */
  ruleExpressionCompilers?: Record<
    string,
    (data: unknown, project: GoshenProject) => string
  >;

  // --- Compilation hooks ---

  /** Emit preamble text (include directives, use statements) */
  preamble?: (project: GoshenProject) => string;

  /** Emit generated source for plugin-specific entities */
  compile?: (project: GoshenProject, ctx: CompilationContext) => void;

  /** Validate the project model for plugin-specific constraints */
  validate?: (project: GoshenProject) => CompilationDiagnostic[];

  // --- UI contributions (typed now, implemented later) ---

  /** Custom node type components for React Flow (keyed by node type string) */
  nodeTypes?: Record<string, unknown>;

  /** Custom edge type components for React Flow (keyed by edge type string) */
  edgeTypes?: Record<string, unknown>;

  /** Custom table view definitions */
  tableViews?: TableViewDefinition[];

  /** Custom graph layer definitions */
  graphLayers?: GraphLayerDefinition[];

  /** Extra sections to add to entity detail panels */
  detailPanelSections?: DetailPanelContribution[];

  // --- Lifecycle ---

  /** Called when the plugin is activated */
  activate?: () => void | Promise<void>;

  /** Called when the plugin is deactivated */
  deactivate?: () => void | Promise<void>;
}

// --- Supporting types for future UI contributions ---

export interface TableViewDefinition {
  id: string;
  label: string;
  entityType: string;
  columns: TableColumnDefinition[];
}

export interface TableColumnDefinition {
  key: string;
  label: string;
  type: "text" | "boolean" | "enum" | "entityRef" | "readonly";
}

export interface GraphLayerDefinition {
  id: string;
  label: string;
  nodeTypes: string[];
  edgeTypes: string[];
}

export interface DetailPanelContribution {
  id: string;
  label: string;
  entityTypes: string[];
}
