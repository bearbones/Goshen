import type { ActionRule } from "@/domain";
import { useProjectStore } from "@/store";

export function ActionRuleDetail({ rule }: { rule: ActionRule }) {
  const things = useProjectStore((s) => s.things);

  const nounName = rule.trigger.noun ? (things[rule.trigger.noun]?.name ?? rule.trigger.noun) : null;

  return (
    <div style={{ fontSize: "13px", color: "var(--text-primary)" }}>
      <div style={sectionStyle}>
        <span style={labelStyle}>Action Rule</span>
        <h3 style={{ margin: "4px 0 12px" }}>{rule.name}</h3>
      </div>

      <div style={sectionStyle}>
        <span style={sublabelStyle}>Rulebook</span>
        <p style={{ margin: "4px 0" }}>{rule.rulebook}</p>
      </div>

      <div style={sectionStyle}>
        <span style={sublabelStyle}>Trigger</span>
        <p style={codeStyle}>
          {rule.trigger.action}
          {nounName && ` ${nounName}`}
        </p>
      </div>

      {rule.condition && (
        <div style={sectionStyle}>
          <span style={sublabelStyle}>Condition</span>
          <p style={codeStyle}>{JSON.stringify(rule.condition, null, 2)}</p>
        </div>
      )}

      <div style={sectionStyle}>
        <span style={sublabelStyle}>Response</span>
        <pre style={codeStyle}>{JSON.stringify(rule.response, null, 2)}</pre>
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

const codeStyle: React.CSSProperties = {
  margin: "4px 0",
  padding: "6px 8px",
  background: "var(--bg-surface)",
  borderRadius: "4px",
  fontFamily: "monospace",
  fontSize: "12px",
  whiteSpace: "pre-wrap",
  wordBreak: "break-word",
};
