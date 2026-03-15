import { useUIStore } from "@/store";
import { useCompile } from "@/hooks/useCompile";

export function SourcePage() {
  const compiledSource = useUIStore((s) => s.compiledSource);
  const doCompile = useCompile();

  return (
    <div style={pageStyle}>
      {compiledSource ? (
        <div style={sourceContainerStyle}>
          <div style={sourceHeaderStyle}>
            <span style={{ fontSize: "12px", color: "var(--text-secondary)" }}>
              Generated Inform 7 Source
            </span>
            <button onClick={doCompile} style={recompileBtn}>
              Recompile
            </button>
          </div>
          <pre style={sourceStyle}>{compiledSource}</pre>
        </div>
      ) : (
        <div style={emptyStyle}>
          <p style={{ fontSize: "16px", marginBottom: "12px" }}>No compiled source</p>
          <button onClick={doCompile} style={compileBtnStyle}>
            Compile Now
          </button>
        </div>
      )}
    </div>
  );
}

const pageStyle: React.CSSProperties = {
  height: "100%",
  display: "flex",
  flexDirection: "column",
  background: "var(--bg-primary)",
  overflow: "hidden",
};

const emptyStyle: React.CSSProperties = {
  height: "100%",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  color: "var(--text-secondary)",
};

const compileBtnStyle: React.CSSProperties = {
  padding: "8px 24px",
  background: "var(--accent)",
  color: "#1e1e2e",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontSize: "14px",
  fontWeight: 600,
};

const sourceContainerStyle: React.CSSProperties = {
  height: "100%",
  display: "flex",
  flexDirection: "column",
  overflow: "hidden",
};

const sourceHeaderStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "8px 16px",
  borderBottom: "1px solid var(--border)",
  flexShrink: 0,
};

const recompileBtn: React.CSSProperties = {
  padding: "4px 12px",
  background: "var(--bg-surface)",
  color: "var(--text-primary)",
  border: "1px solid var(--border)",
  borderRadius: "4px",
  cursor: "pointer",
  fontSize: "12px",
};

const sourceStyle: React.CSSProperties = {
  flex: 1,
  overflow: "auto",
  padding: "16px",
  margin: 0,
  fontSize: "13px",
  lineHeight: "1.6",
  fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
  color: "var(--text-primary)",
  whiteSpace: "pre-wrap",
  wordBreak: "break-word",
};
