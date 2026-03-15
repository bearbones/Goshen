import { Panel, PanelGroup, PanelResizeHandle } from "react-resizable-panels";
import { Toolbar } from "./toolbar/Toolbar";
import { PageTabs } from "./PageTabs";
import { WorldMapPage } from "./pages/WorldMapPage";
import { ThingsPage } from "./pages/ThingsPage";
import { ScenesPage } from "./pages/ScenesPage";
import { RulesPage } from "./pages/RulesPage";
import { SourcePage } from "./pages/SourcePage";
import { DetailPanel } from "./DetailPanel";
import { useUIStore } from "@/store";

const PAGE_COMPONENTS = {
  worldMap: WorldMapPage,
  things: ThingsPage,
  scenes: ScenesPage,
  rules: RulesPage,
  source: SourcePage,
} as const;

export function Shell() {
  const activePage = useUIStore((s) => s.activePage);
  const detailPanelOpen = useUIStore((s) => s.detailPanelOpen);
  const ActivePage = PAGE_COMPONENTS[activePage];

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <Toolbar />
      <PageTabs />
      <div style={{ flex: 1, overflow: "hidden" }}>
        {detailPanelOpen ? (
          <PanelGroup direction="horizontal">
            <Panel defaultSize={70} minSize={40}>
              <ActivePage />
            </Panel>
            <PanelResizeHandle style={handleStyle} />
            <Panel defaultSize={30} minSize={20}>
              <DetailPanel />
            </Panel>
          </PanelGroup>
        ) : (
          <ActivePage />
        )}
      </div>
      <div style={statusBarStyle}>
        Goshen v0.1.0 — Inform 7 IDE
      </div>
    </div>
  );
}

const handleStyle: React.CSSProperties = {
  width: "4px",
  background: "var(--border)",
  cursor: "col-resize",
};

const statusBarStyle: React.CSSProperties = {
  padding: "4px 16px",
  fontSize: "11px",
  color: "var(--text-secondary)",
  background: "var(--bg-secondary)",
  borderTop: "1px solid var(--border)",
};
