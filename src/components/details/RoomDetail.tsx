import type { Room } from "@/domain";
import { useProjectStore } from "@/store";
import { DetailField } from "./DetailField";

export function RoomDetail({ room }: { room: Room }) {
  const things = useProjectStore((s) => s.things);
  const connections = useProjectStore((s) => s.connections);
  const rooms = useProjectStore((s) => s.rooms);
  const updateRoom = useProjectStore((s) => s.updateRoom);

  const thingsInRoom = Object.values(things).filter((t) => t.location === room.id);
  const roomConnections = Object.values(connections).filter(
    (c) => c.fromRoom === room.id || c.toRoom === room.id,
  );

  return (
    <div style={{ fontSize: "13px", color: "var(--text-primary)" }}>
      <div style={sectionStyle}>
        <span style={labelStyle}>Room</span>
        <h3 style={{ margin: "4px 0 12px" }}>{room.name}</h3>
      </div>

      <DetailField
        label="Name"
        value={room.name}
        onSave={(value) => updateRoom(room.id, { name: value })}
      />

      <DetailField
        label="Description"
        value={room.description}
        multiline
        onSave={(value) => updateRoom(room.id, { description: value })}
      />

      {/* Things in this room */}
      <div style={sectionStyle}>
        <span style={subheaderStyle}>Things ({thingsInRoom.length})</span>
        {thingsInRoom.length === 0 ? (
          <p style={emptyStyle}>No things in this room.</p>
        ) : (
          <ul style={listStyle}>
            {thingsInRoom.map((t) => (
              <li key={t.id} style={listItemStyle}>
                <span style={kindBadgeStyle}>{t.kind}</span>
                {t.name}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Connections */}
      <div style={sectionStyle}>
        <span style={subheaderStyle}>Connections ({roomConnections.length})</span>
        {roomConnections.length === 0 ? (
          <p style={emptyStyle}>No connections.</p>
        ) : (
          <ul style={listStyle}>
            {roomConnections.map((c) => {
              const isFrom = c.fromRoom === room.id;
              const otherRoom = rooms[isFrom ? c.toRoom : c.fromRoom];
              const dir = isFrom ? c.direction : (c.reverseDirection ?? "?");
              return (
                <li key={c.id} style={listItemStyle}>
                  <span style={dirBadgeStyle}>{dir}</span>
                  {otherRoom?.name ?? "(unknown)"}
                  {c.isOneWay && <span style={tagStyle}>one-way</span>}
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Properties */}
      {Object.keys(room.properties).length > 0 && (
        <div style={sectionStyle}>
          <span style={subheaderStyle}>Properties</span>
          <ul style={listStyle}>
            {Object.entries(room.properties).map(([key, val]) => (
              <li key={key} style={listItemStyle}>
                <strong>{key}:</strong> {String(val.value)}
              </li>
            ))}
          </ul>
        </div>
      )}

      {room.tags.length > 0 && (
        <div style={sectionStyle}>
          <span style={subheaderStyle}>Tags</span>
          <div style={{ display: "flex", gap: "4px", flexWrap: "wrap" }}>
            {room.tags.map((tag) => (
              <span key={tag} style={tagStyle}>{tag}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

const sectionStyle: React.CSSProperties = {
  marginBottom: "16px",
};

const labelStyle: React.CSSProperties = {
  fontSize: "11px",
  textTransform: "uppercase",
  letterSpacing: "0.05em",
  color: "var(--text-secondary)",
};

const subheaderStyle: React.CSSProperties = {
  display: "block",
  fontSize: "12px",
  fontWeight: 600,
  color: "var(--text-secondary)",
  marginBottom: "6px",
  textTransform: "uppercase",
  letterSpacing: "0.04em",
};

const emptyStyle: React.CSSProperties = {
  color: "var(--text-secondary)",
  fontSize: "12px",
  opacity: 0.6,
  fontStyle: "italic",
};

const listStyle: React.CSSProperties = {
  listStyle: "none",
  padding: 0,
  margin: 0,
};

const listItemStyle: React.CSSProperties = {
  padding: "4px 0",
  display: "flex",
  alignItems: "center",
  gap: "6px",
  fontSize: "13px",
};

const kindBadgeStyle: React.CSSProperties = {
  fontSize: "10px",
  padding: "1px 6px",
  borderRadius: "3px",
  background: "var(--bg-surface)",
  color: "var(--accent)",
  fontWeight: 600,
  textTransform: "uppercase",
};

const dirBadgeStyle: React.CSSProperties = {
  fontSize: "10px",
  padding: "1px 6px",
  borderRadius: "3px",
  background: "var(--bg-surface)",
  color: "var(--text-primary)",
  fontFamily: "monospace",
  minWidth: "60px",
  textAlign: "center",
};

const tagStyle: React.CSSProperties = {
  fontSize: "10px",
  padding: "1px 6px",
  borderRadius: "3px",
  background: "var(--bg-surface)",
  color: "var(--text-secondary)",
};
