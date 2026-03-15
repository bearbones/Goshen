import { useProjectStore, useUIStore } from "@/store";

export function WorldMapPage() {
  const rooms = useProjectStore((s) => s.rooms);
  const connections = useProjectStore((s) => s.connections);
  const selectEntity = useUIStore((s) => s.selectEntity);
  const selectedIds = useUIStore((s) => s.selectedEntityIds);

  const roomList = Object.values(rooms);
  const connList = Object.values(connections);

  return (
    <div style={pageStyle}>
      {roomList.length === 0 ? (
        <div style={emptyStyle}>
          <p style={{ fontSize: "16px", marginBottom: "8px" }}>No rooms yet</p>
          <p style={{ fontSize: "13px", opacity: 0.6 }}>
            Create rooms to start building your world map.
          </p>
        </div>
      ) : (
        <div style={contentStyle}>
          <div style={statsStyle}>
            {roomList.length} room{roomList.length !== 1 ? "s" : ""},{" "}
            {connList.length} connection{connList.length !== 1 ? "s" : ""}
          </div>

          {/* Placeholder: React Flow graph will go here */}
          <div style={graphPlaceholderStyle}>
            <p style={{ marginBottom: "16px", opacity: 0.5 }}>
              React Flow graph editor will be mounted here.
            </p>
            {/* Clickable room list as interim navigation */}
            <div style={roomGridStyle}>
              {roomList.map((room) => (
                <button
                  key={room.id}
                  onClick={() => selectEntity(room.id)}
                  style={{
                    ...roomCardStyle,
                    ...(selectedIds.includes(room.id) ? selectedCardStyle : {}),
                  }}
                >
                  <strong>{room.name}</strong>
                  {room.description && (
                    <span style={descPreviewStyle}>
                      {room.description.length > 60
                        ? room.description.slice(0, 60) + "..."
                        : room.description}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const pageStyle: React.CSSProperties = {
  height: "100%",
  overflow: "auto",
  background: "var(--bg-primary)",
};

const emptyStyle: React.CSSProperties = {
  height: "100%",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  color: "var(--text-secondary)",
};

const contentStyle: React.CSSProperties = {
  padding: "16px",
};

const statsStyle: React.CSSProperties = {
  fontSize: "12px",
  color: "var(--text-secondary)",
  marginBottom: "12px",
};

const graphPlaceholderStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  color: "var(--text-secondary)",
  fontSize: "13px",
  paddingTop: "24px",
};

const roomGridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
  gap: "8px",
  width: "100%",
  maxWidth: "800px",
};

const roomCardStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "4px",
  padding: "12px",
  background: "var(--bg-surface)",
  border: "1px solid var(--border)",
  borderRadius: "6px",
  cursor: "pointer",
  textAlign: "left",
  color: "var(--text-primary)",
  fontSize: "13px",
  transition: "border-color 0.15s",
};

const selectedCardStyle: React.CSSProperties = {
  borderColor: "var(--accent)",
};

const descPreviewStyle: React.CSSProperties = {
  fontSize: "11px",
  color: "var(--text-secondary)",
  lineHeight: 1.4,
};
