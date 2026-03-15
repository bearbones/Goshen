import { useUIStore } from "@/store";

export function SourcePanel() {
  const compiledSource = useUIStore((s) => s.compiledSource);

  return (
    <div style={panelStyle}>
      <h3 style={headerStyle}>Inform 7 Source</h3>
      {compiledSource ? (
        <pre style={sourceStyle}>{compiledSource}</pre>
      ) : (
        <p style={placeholderStyle}>
          Click "Compile" to generate Inform 7 source.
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

const sourceStyle: React.CSSProperties = {
  flex: 1,
  overflow: "auto",
  padding: "12px",
  margin: 0,
  fontSize: "13px",
  lineHeight: "1.5",
  fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
  color: "var(--text-primary)",
  whiteSpace: "pre-wrap",
  wordBreak: "break-word",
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
