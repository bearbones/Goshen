import { useCompile } from "@/hooks/useCompile";
import { useProjectStore } from "@/store";

export function Toolbar() {
  const doCompile = useCompile();
  const undo = useProjectStore.temporal.getState().undo;
  const redo = useProjectStore.temporal.getState().redo;

  return (
    <div
      style={{
        display: "flex",
        gap: "8px",
        padding: "8px 16px",
        background: "var(--bg-secondary)",
        borderBottom: "1px solid var(--border)",
        alignItems: "center",
      }}
    >
      <span style={{ fontWeight: "bold", marginRight: "auto" }}>
        Goshen
      </span>
      <button onClick={doCompile} style={buttonStyle}>
        Compile
      </button>
      <button onClick={() => undo()} style={buttonStyle}>
        Undo
      </button>
      <button onClick={() => redo()} style={buttonStyle}>
        Redo
      </button>
    </div>
  );
}

const buttonStyle: React.CSSProperties = {
  padding: "4px 12px",
  background: "var(--bg-surface)",
  color: "var(--text-primary)",
  border: "1px solid var(--border)",
  borderRadius: "4px",
  cursor: "pointer",
  fontSize: "13px",
};
