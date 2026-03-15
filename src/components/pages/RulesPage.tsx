import { useProjectStore, useUIStore } from "@/store";

export function RulesPage() {
  const actionRules = useProjectStore((s) => s.actionRules);
  const things = useProjectStore((s) => s.things);
  const selectEntity = useUIStore((s) => s.selectEntity);
  const selectedIds = useUIStore((s) => s.selectedEntityIds);

  const ruleList = Object.values(actionRules);

  return (
    <div style={pageStyle}>
      {ruleList.length === 0 ? (
        <div style={emptyStyle}>
          <p style={{ fontSize: "16px", marginBottom: "8px" }}>No rules yet</p>
          <p style={{ fontSize: "13px", opacity: 0.6 }}>
            Add action rules to define how the player interacts with your world.
          </p>
        </div>
      ) : (
        <div style={contentStyle}>
          <div style={statsStyle}>
            {ruleList.length} rule{ruleList.length !== 1 ? "s" : ""}
          </div>
          <table style={tableStyle}>
            <thead>
              <tr>
                <th style={thStyle}>Name</th>
                <th style={thStyle}>Rulebook</th>
                <th style={thStyle}>Action</th>
                <th style={thStyle}>Target</th>
              </tr>
            </thead>
            <tbody>
              {ruleList.map((rule) => {
                const nounName = rule.trigger.noun
                  ? (things[rule.trigger.noun]?.name ?? rule.trigger.noun)
                  : "—";
                const isSelected = selectedIds.includes(rule.id);
                return (
                  <tr
                    key={rule.id}
                    onClick={() => selectEntity(rule.id)}
                    style={{
                      ...rowStyle,
                      ...(isSelected ? selectedRowStyle : {}),
                    }}
                  >
                    <td style={tdStyle}>{rule.name}</td>
                    <td style={tdStyle}>
                      <span style={bookBadge}>{rule.rulebook}</span>
                    </td>
                    <td style={tdStyle}>{rule.trigger.action}</td>
                    <td style={tdStyle}>{nounName}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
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

const tableStyle: React.CSSProperties = {
  width: "100%",
  borderCollapse: "collapse",
  fontSize: "13px",
};

const thStyle: React.CSSProperties = {
  textAlign: "left",
  padding: "8px 12px",
  borderBottom: "1px solid var(--border)",
  color: "var(--text-secondary)",
  fontSize: "11px",
  fontWeight: 600,
  textTransform: "uppercase",
  letterSpacing: "0.04em",
};

const rowStyle: React.CSSProperties = {
  cursor: "pointer",
  transition: "background 0.1s",
};

const selectedRowStyle: React.CSSProperties = {
  background: "var(--bg-surface)",
};

const tdStyle: React.CSSProperties = {
  padding: "8px 12px",
  borderBottom: "1px solid var(--border)",
  color: "var(--text-primary)",
};

const bookBadge: React.CSSProperties = {
  fontSize: "10px",
  padding: "2px 6px",
  borderRadius: "3px",
  background: "var(--bg-surface)",
  color: "var(--accent)",
  fontWeight: 600,
  textTransform: "uppercase",
};
