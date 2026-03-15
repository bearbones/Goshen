import { useProjectStore, useUIStore } from "@/store";

export function ThingsPage() {
  const things = useProjectStore((s) => s.things);
  const rooms = useProjectStore((s) => s.rooms);
  const selectEntity = useUIStore((s) => s.selectEntity);
  const selectedIds = useUIStore((s) => s.selectedEntityIds);

  const thingList = Object.values(things);

  return (
    <div style={pageStyle}>
      {thingList.length === 0 ? (
        <div style={emptyStyle}>
          <p style={{ fontSize: "16px", marginBottom: "8px" }}>No things yet</p>
          <p style={{ fontSize: "13px", opacity: 0.6 }}>
            Add items, containers, people, and other objects to your world.
          </p>
        </div>
      ) : (
        <div style={contentStyle}>
          <div style={statsStyle}>
            {thingList.length} thing{thingList.length !== 1 ? "s" : ""}
          </div>
          <table style={tableStyle}>
            <thead>
              <tr>
                <th style={thStyle}>Name</th>
                <th style={thStyle}>Kind</th>
                <th style={thStyle}>Location</th>
                <th style={thStyle}>Description</th>
              </tr>
            </thead>
            <tbody>
              {thingList.map((thing) => {
                const loc = rooms[thing.location]?.name ?? things[thing.location]?.name ?? "?";
                const isSelected = selectedIds.includes(thing.id);
                return (
                  <tr
                    key={thing.id}
                    onClick={() => selectEntity(thing.id)}
                    style={{
                      ...rowStyle,
                      ...(isSelected ? selectedRowStyle : {}),
                    }}
                  >
                    <td style={tdStyle}>{thing.name}</td>
                    <td style={tdStyle}>
                      <span style={kindBadge}>{thing.kind}</span>
                    </td>
                    <td style={tdStyle}>{loc}</td>
                    <td style={{ ...tdStyle, ...descStyle }}>
                      {thing.description
                        ? thing.description.length > 50
                          ? thing.description.slice(0, 50) + "..."
                          : thing.description
                        : "—"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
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

const tableStyle: React.CSSProperties = {
  width: "100%",
  borderCollapse: "collapse",
  fontSize: "13px",
};

const thStyle: React.CSSProperties = {
  textAlign: "left",
  padding: "8px 12px",
  borderBottom: "1px solid var(--border)",
  color: "var(--text-secondary)",
  fontSize: "11px",
  fontWeight: 600,
  textTransform: "uppercase",
  letterSpacing: "0.04em",
};

const rowStyle: React.CSSProperties = {
  cursor: "pointer",
  transition: "background 0.1s",
};

const selectedRowStyle: React.CSSProperties = {
  background: "var(--bg-surface)",
};

const tdStyle: React.CSSProperties = {
  padding: "8px 12px",
  borderBottom: "1px solid var(--border)",
  color: "var(--text-primary)",
};

const descStyle: React.CSSProperties = {
  color: "var(--text-secondary)",
  maxWidth: "300px",
};

const kindBadge: React.CSSProperties = {
  fontSize: "10px",
  padding: "2px 6px",
  borderRadius: "3px",
  background: "var(--bg-surface)",
  color: "var(--accent)",
  fontWeight: 600,
  textTransform: "uppercase",
};
