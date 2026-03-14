import { useUIStore, useProjectStore } from "@/store";

export function PropertiesPanel() {
  const selectedIds = useUIStore((s) => s.selectedEntityIds);
  const rooms = useProjectStore((s) => s.rooms);
  const things = useProjectStore((s) => s.things);

  const selectedEntity = selectedIds.length === 1
    ? (rooms[selectedIds[0]!] ?? things[selectedIds[0]!])
    : null;

  return (
    <div style={panelStyle}>
      <h3 style={headerStyle}>Properties</h3>
      {selectedEntity ? (
        <div style={contentStyle}>
          <p><strong>Name:</strong> {selectedEntity.name}</p>
          <p><strong>Description:</strong> {selectedEntity.description || "(none)"}</p>
        </div>
      ) : (
        <p style={placeholderStyle}>
          {selectedIds.length === 0
            ? "Select an entity to view its properties."
            : `${selectedIds.length} entities selected.`}
        </p>
      )}
    </div>
  );
}

const panelStyle: React.CSSProperties = {
  height: "100%",
  display: "flex",
  flexDirection: "column",
  background: "var(--bg-primary)",
  overflow: "hidden",
};

const headerStyle: React.CSSProperties = {
  color: "var(--text-primary)",
  padding: "8px 12px",
  margin: 0,
  borderBottom: "1px solid var(--border)",
  flexShrink: 0,
};

const contentStyle: React.CSSProperties = {
  padding: "12px",
  fontSize: "13px",
  color: "var(--text-primary)",
};

const placeholderStyle: React.CSSProperties = {
  flex: 1,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "var(--text-secondary)",
  fontSize: "13px",
  opacity: 0.5,
};
