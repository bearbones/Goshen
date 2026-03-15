import { useProjectStore, useUIStore } from "@/store";

export function ScenesPage() {
  const scenes = useProjectStore((s) => s.scenes);
  const selectEntity = useUIStore((s) => s.selectEntity);
  const selectedIds = useUIStore((s) => s.selectedEntityIds);

  const sceneList = Object.values(scenes);

  return (
    <div style={pageStyle}>
      {sceneList.length === 0 ? (
        <div style={emptyStyle}>
          <p style={{ fontSize: "16px", marginBottom: "8px" }}>No scenes yet</p>
          <p style={{ fontSize: "13px", opacity: 0.6 }}>
            Create scenes to control the narrative flow of your story.
          </p>
        </div>
      ) : (
        <div style={contentStyle}>
          <div style={statsStyle}>
            {sceneList.length} scene{sceneList.length !== 1 ? "s" : ""}
          </div>
          <div style={gridStyle}>
            {sceneList.map((scene) => (
              <button
                key={scene.id}
                onClick={() => selectEntity(scene.id)}
                style={{
                  ...cardStyle,
                  ...(selectedIds.includes(scene.id) ? selectedStyle : {}),
                }}
              >
                <strong>{scene.name}</strong>
                <span style={metaStyle}>
                  {scene.isRecurring ? "Recurring" : "One-time"}
                </span>
              </button>
            ))}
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

const gridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
  gap: "8px",
};

const cardStyle: React.CSSProperties = {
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

const selectedStyle: React.CSSProperties = {
  borderColor: "var(--accent)",
};

const metaStyle: React.CSSProperties = {
  fontSize: "11px",
  color: "var(--text-secondary)",
};
