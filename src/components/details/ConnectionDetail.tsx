import type { Connection } from "@/domain";
import { useProjectStore } from "@/store";

export function ConnectionDetail({ connection }: { connection: Connection }) {
  const rooms = useProjectStore((s) => s.rooms);
  const fromRoom = rooms[connection.fromRoom];
  const toRoom = rooms[connection.toRoom];

  return (
    <div style={{ fontSize: "13px", color: "var(--text-primary)" }}>
      <div style={sectionStyle}>
        <span style={labelStyle}>Connection</span>
        <h3 style={{ margin: "4px 0 12px" }}>
          {fromRoom?.name ?? "?"} → {toRoom?.name ?? "?"}
        </h3>
      </div>

      <div style={sectionStyle}>
        <span style={sublabelStyle}>Direction</span>
        <p style={{ margin: "4px 0" }}>{connection.direction}</p>
      </div>

      {connection.reverseDirection && (
        <div style={sectionStyle}>
          <span style={sublabelStyle}>Reverse</span>
          <p style={{ margin: "4px 0" }}>{connection.reverseDirection}</p>
        </div>
      )}

      <div style={sectionStyle}>
        <span style={sublabelStyle}>One-way</span>
        <p style={{ margin: "4px 0" }}>{connection.isOneWay ? "Yes" : "No"}</p>
      </div>
    </div>
  );
}

const sectionStyle: React.CSSProperties = { marginBottom: "12px" };

const labelStyle: React.CSSProperties = {
  fontSize: "11px",
  textTransform: "uppercase",
  letterSpacing: "0.05em",
  color: "var(--accent)",
  fontWeight: 600,
};

const sublabelStyle: React.CSSProperties = {
  display: "block",
  fontSize: "11px",
  fontWeight: 600,
  color: "var(--text-secondary)",
  marginBottom: "2px",
  textTransform: "uppercase",
  letterSpacing: "0.04em",
};
