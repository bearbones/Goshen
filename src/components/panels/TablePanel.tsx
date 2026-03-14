import { useProjectStore } from "@/store";

export function TablePanel() {
  const thingCount = useProjectStore((s) => Object.keys(s.things).length);
  const sceneCount = useProjectStore((s) => Object.keys(s.scenes).length);
  const ruleCount = useProjectStore((s) => Object.keys(s.actionRules).length);

  return (
    <div style={panelStyle}>
      <h3 style={headerStyle}>Table View</h3>
      <p style={infoStyle}>
        {thingCount} thing{thingCount !== 1 ? "s" : ""}, {sceneCount} scene{sceneCount !== 1 ? "s" : ""}, {ruleCount} rule{ruleCount !== 1 ? "s" : ""}
      </p>
      <p style={placeholderStyle}>TanStack Table editor will be mounted here.</p>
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
