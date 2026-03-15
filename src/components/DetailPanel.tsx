import { useUIStore, useProjectStore } from "@/store";
import type { Room, Thing, Scene, ActionRule, Connection } from "@/domain";
import { RoomDetail } from "./details/RoomDetail";
import { ThingDetail } from "./details/ThingDetail";
import { SceneDetail } from "./details/SceneDetail";
import { ActionRuleDetail } from "./details/ActionRuleDetail";
import { ConnectionDetail } from "./details/ConnectionDetail";

type SelectedEntity =
  | { kind: "room"; entity: Room }
  | { kind: "thing"; entity: Thing }
  | { kind: "scene"; entity: Scene }
  | { kind: "actionRule"; entity: ActionRule }
  | { kind: "connection"; entity: Connection };

export function DetailPanel() {
  const selectedIds = useUIStore((s) => s.selectedEntityIds);
  const setDetailPanelOpen = useUIStore((s) => s.setDetailPanelOpen);
  const rooms = useProjectStore((s) => s.rooms);
  const things = useProjectStore((s) => s.things);
  const scenes = useProjectStore((s) => s.scenes);
  const actionRules = useProjectStore((s) => s.actionRules);
  const connections = useProjectStore((s) => s.connections);

  function resolve(id: string): SelectedEntity | null {
    if (rooms[id]) return { kind: "room", entity: rooms[id] };
    if (things[id]) return { kind: "thing", entity: things[id] };
    if (scenes[id]) return { kind: "scene", entity: scenes[id] };
    if (actionRules[id]) return { kind: "actionRule", entity: actionRules[id] };
    if (connections[id]) return { kind: "connection", entity: connections[id] };
    return null;
  }

  const selected = selectedIds.length === 1 ? resolve(selectedIds[0]!) : null;

  return (
    <div style={panelStyle}>
      <div style={headerStyle}>
        <span style={{ fontWeight: 600 }}>Details</span>
        <button
          onClick={() => setDetailPanelOpen(false)}
          style={closeBtnStyle}
          title="Close panel"
        >
          ×
        </button>
      </div>
      <div style={contentStyle}>
        {selected === null ? (
          <p style={placeholderStyle}>
            {selectedIds.length === 0
              ? "Select an item to see its details."
              : `${selectedIds.length} items selected.`}
          </p>
        ) : selected.kind === "room" ? (
          <RoomDetail room={selected.entity} />
        ) : selected.kind === "thing" ? (
          <ThingDetail thing={selected.entity} />
        ) : selected.kind === "scene" ? (
          <SceneDetail scene={selected.entity} />
        ) : selected.kind === "actionRule" ? (
          <ActionRuleDetail rule={selected.entity} />
        ) : selected.kind === "connection" ? (
          <ConnectionDetail connection={selected.entity} />
        ) : null}
      </div>
    </div>
  );
}

const panelStyle: React.CSSProperties = {
  height: "100%",
  display: "flex",
  flexDirection: "column",
  background: "var(--bg-primary)",
  borderLeft: "1px solid var(--border)",
  overflow: "hidden",
};

const headerStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "8px 12px",
  borderBottom: "1px solid var(--border)",
  background: "var(--bg-secondary)",
  flexShrink: 0,
  fontSize: "13px",
  color: "var(--text-primary)",
};

const closeBtnStyle: React.CSSProperties = {
  background: "none",
  border: "none",
  color: "var(--text-secondary)",
  cursor: "pointer",
  fontSize: "18px",
  lineHeight: 1,
  padding: "0 4px",
};

const contentStyle: React.CSSProperties = {
  flex: 1,
  overflow: "auto",
  padding: "12px",
};

const placeholderStyle: React.CSSProperties = {
  color: "var(--text-secondary)",
  fontSize: "13px",
  opacity: 0.6,
  textAlign: "center",
  marginTop: "24px",
};
