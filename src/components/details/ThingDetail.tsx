import type { Thing } from "@/domain";
import { useProjectStore } from "@/store";
import { DetailField } from "./DetailField";

export function ThingDetail({ thing }: { thing: Thing }) {
  const rooms = useProjectStore((s) => s.rooms);
  const things = useProjectStore((s) => s.things);
  const updateThing = useProjectStore((s) => s.updateThing);

  const locationRoom = rooms[thing.location];
  const locationThing = things[thing.location];
  const locationName = locationRoom?.name ?? locationThing?.name ?? "(unknown)";

  return (
    <div style={{ fontSize: "13px", color: "var(--text-primary)" }}>
      <div style={sectionStyle}>
        <span style={labelStyle}>{thing.kind}</span>
        <h3 style={{ margin: "4px 0 12px" }}>{thing.name}</h3>
      </div>

      <DetailField
        label="Name"
        value={thing.name}
        onSave={(value) => updateThing(thing.id, { name: value })}
      />

      <DetailField
        label="Description"
        value={thing.description}
        multiline
        onSave={(value) => updateThing(thing.id, { description: value })}
      />

      <div style={sectionStyle}>
        <span style={sublabelStyle}>Location</span>
        <p style={{ margin: "4px 0" }}>{locationName}</p>
      </div>

      <div style={sectionStyle}>
        <span style={sublabelStyle}>Kind</span>
        <p style={{ margin: "4px 0" }}>{thing.kind}</p>
      </div>

      {thing.understandAs.length > 0 && (
        <div style={sectionStyle}>
          <span style={sublabelStyle}>Synonyms</span>
          <div style={{ display: "flex", gap: "4px", flexWrap: "wrap" }}>
            {thing.understandAs.map((s) => (
              <span key={s} style={tagStyle}>"{s}"</span>
            ))}
          </div>
        </div>
      )}

      {Object.keys(thing.properties).length > 0 && (
        <div style={sectionStyle}>
          <span style={sublabelStyle}>Properties</span>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {Object.entries(thing.properties).map(([key, val]) => (
              <li key={key} style={{ padding: "2px 0" }}>
                <strong>{key}:</strong> {String(val.value)}
              </li>
            ))}
          </ul>
        </div>
      )}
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

const tagStyle: React.CSSProperties = {
  fontSize: "12px",
  padding: "2px 8px",
  borderRadius: "3px",
  background: "var(--bg-surface)",
  color: "var(--text-secondary)",
};
