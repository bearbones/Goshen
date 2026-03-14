import { Panel, PanelGroup, PanelResizeHandle } from "react-resizable-panels";
import { Toolbar } from "./toolbar/Toolbar";
import { GraphPanel } from "./panels/GraphPanel";
import { TablePanel } from "./panels/TablePanel";
import { SourcePanel } from "./panels/SourcePanel";
import { PropertiesPanel } from "./panels/PropertiesPanel";

export function Shell() {
  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <Toolbar />
      <div style={{ flex: 1, overflow: "hidden" }}>
        <PanelGroup direction="horizontal">
          {/* Left: Graph + Table stacked */}
          <Panel defaultSize={40} minSize={20}>
            <PanelGroup direction="vertical">
              <Panel defaultSize={60} minSize={20}>
                <GraphPanel />
              </Panel>
              <PanelResizeHandle style={handleStyleH} />
              <Panel defaultSize={40} minSize={15}>
                <TablePanel />
              </Panel>
            </PanelGroup>
          </Panel>

          <PanelResizeHandle style={handleStyleV} />

          {/* Center: Source */}
          <Panel defaultSize={40} minSize={20}>
            <SourcePanel />
          </Panel>

          <PanelResizeHandle style={handleStyleV} />

          {/* Right: Properties */}
          <Panel defaultSize={20} minSize={15}>
            <PropertiesPanel />
          </Panel>
        </PanelGroup>
      </div>
      <div style={statusBarStyle}>
        Goshen v0.1.0 — Inform 7 IDE
      </div>
    </div>
  );
}

const handleStyleV: React.CSSProperties = {
  width: "4px",
  background: "var(--border)",
  cursor: "col-resize",
};

const handleStyleH: React.CSSProperties = {
  height: "4px",
  background: "var(--border)",
  cursor: "row-resize",
};

const statusBarStyle: React.CSSProperties = {
  padding: "4px 16px",
  fontSize: "11px",
  color: "var(--text-secondary)",
  background: "var(--bg-secondary)",
  borderTop: "1px solid var(--border)",
};
