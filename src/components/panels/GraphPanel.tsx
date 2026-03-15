import { useProjectStore } from "@/store";

export function GraphPanel() {
  const roomCount = useProjectStore((s) => Object.keys(s.rooms).length);
  const connectionCount = useProjectStore((s) => Object.keys(s.connections).length);

  return (
    <div style={panelStyle}>
      <h3 style={headerStyle}>World Map</h3>
      <p style={infoStyle}>
        {roomCount} room{roomCount !== 1 ? "s" : ""}, {connectionCount} connection{connectionCount !== 1 ? "s" : ""}
      </p>
      <p style={placeholderStyle}>React Flow graph editor will be mounted here.</p>
    </div>
  );
}

const panelStyle: React.CSSProperties = {
  height: "100%",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  background: "var(--bg-primary)",
  color: "var(--text-secondary)",
};

const headerStyle: React.CSSProperties = {
  color: "var(--text-primary)",
  marginBottom: "8px",
};

const infoStyle: React.CSSProperties = {
  fontSize: "14px",
  marginBottom: "16px",
  color: "var(--accent)",
};

const placeholderStyle: React.CSSProperties = {
  fontSize: "12px",
  opacity: 0.5,
};
