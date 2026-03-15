import { useProjectStore } from "@/store";

export function Toolbar() {
  const undo = useProjectStore.temporal.getState().undo;
  const redo = useProjectStore.temporal.getState().redo;
  const title = useProjectStore((s) => s.meta.title);

  return (
    <div style={toolbarStyle}>
      <span style={brandStyle}>Goshen</span>
      <span style={titleStyle}>{title}</span>
      <div style={{ marginLeft: "auto", display: "flex", gap: "6px" }}>
        <button onClick={() => undo()} style={buttonStyle} title="Undo">
          Undo
        </button>
        <button onClick={() => redo()} style={buttonStyle} title="Redo">
          Redo
        </button>
      </div>
    </div>
  );
}

const toolbarStyle: React.CSSProperties = {
  display: "flex",
  gap: "12px",
  padding: "8px 16px",
  background: "var(--bg-secondary)",
  borderBottom: "1px solid var(--border)",
  alignItems: "center",
};

const brandStyle: React.CSSProperties = {
  fontWeight: "bold",
  fontSize: "14px",
  color: "var(--text-primary)",
};

const titleStyle: React.CSSProperties = {
  fontSize: "13px",
  color: "var(--text-secondary)",
};

const buttonStyle: React.CSSProperties = {
  padding: "4px 12px",
  background: "var(--bg-surface)",
  color: "var(--text-primary)",
  border: "1px solid var(--border)",
  borderRadius: "4px",
  cursor: "pointer",
  fontSize: "12px",
};
