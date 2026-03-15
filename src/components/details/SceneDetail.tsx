import type { Scene, RuleExpression } from "@/domain";
import { useProjectStore } from "@/store";

function describeCondition(expr: RuleExpression, project: { rooms: Record<string, { name: string }>; things: Record<string, { name: string }>; scenes: Record<string, { name: string }> }): string {
  switch (expr.type) {
    case "playerIn":
      return `player is in ${project.rooms[expr.room]?.name ?? "(unknown)"}`;
    case "playerCarries":
      return `player carries ${project.things[expr.thing]?.name ?? "(unknown)"}`;
    case "sceneActive":
      return `${project.scenes[expr.scene]?.name ?? "(unknown)"} is happening`;
    case "custom":
      return expr.inform7;
    case "and":
      return expr.children.map((c) => describeCondition(c, project)).join(" and ");
    case "or":
      return expr.children.map((c) => describeCondition(c, project)).join(" or ");
    case "not":
      return `not (${describeCondition(expr.child, project)})`;
    case "propertyCheck":
      return `${expr.property} of ${expr.entity} is ${String(expr.value.value)}`;
    case "plugin":
      return `[plugin: ${expr.pluginId}]`;
  }
}

export function SceneDetail({ scene }: { scene: Scene }) {
  const rooms = useProjectStore((s) => s.rooms);
  const things = useProjectStore((s) => s.things);
  const scenes = useProjectStore((s) => s.scenes);
  const project = { rooms, things, scenes };

  return (
    <div style={{ fontSize: "13px", color: "var(--text-primary)" }}>
      <div style={sectionStyle}>
        <span style={labelStyle}>Scene</span>
        <h3 style={{ margin: "4px 0 12px" }}>{scene.name}</h3>
      </div>

      <div style={sectionStyle}>
        <span style={sublabelStyle}>Begins when</span>
        <p style={conditionStyle}>{describeCondition(scene.beginsWhen, project)}</p>
      </div>

      {scene.endsWhen && (
        <div style={sectionStyle}>
          <span style={sublabelStyle}>Ends when</span>
          <p style={conditionStyle}>{describeCondition(scene.endsWhen, project)}</p>
        </div>
      )}

      <div style={sectionStyle}>
        <span style={sublabelStyle}>Recurring</span>
        <p style={{ margin: "4px 0" }}>{scene.isRecurring ? "Yes" : "No"}</p>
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

const conditionStyle: React.CSSProperties = {
  margin: "4px 0",
  padding: "6px 8px",
  background: "var(--bg-surface)",
  borderRadius: "4px",
  fontFamily: "monospace",
  fontSize: "12px",
};
