import { useState, useRef, useEffect } from "react";

interface DetailFieldProps {
  label: string;
  value: string;
  multiline?: boolean;
  onSave: (value: string) => void;
}

/**
 * An inline-editable field. Click to edit, blur or Enter to save.
 */
export function DetailField({ label, value, multiline, onSave }: DetailFieldProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);

  useEffect(() => {
    setDraft(value);
  }, [value]);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [editing]);

  function commit() {
    setEditing(false);
    if (draft !== value) {
      onSave(draft);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter" && !multiline) {
      commit();
    }
    if (e.key === "Escape") {
      setDraft(value);
      setEditing(false);
    }
  }

  return (
    <div style={fieldStyle}>
      <label style={labelStyle}>{label}</label>
      {editing ? (
        multiline ? (
          <textarea
            ref={inputRef as React.RefObject<HTMLTextAreaElement>}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={commit}
            onKeyDown={handleKeyDown}
            rows={3}
            style={inputStyle}
          />
        ) : (
          <input
            ref={inputRef as React.RefObject<HTMLInputElement>}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={commit}
            onKeyDown={handleKeyDown}
            style={inputStyle}
          />
        )
      ) : (
        <div
          onClick={() => setEditing(true)}
          style={displayStyle}
          title="Click to edit"
        >
          {value || <span style={{ opacity: 0.4, fontStyle: "italic" }}>empty</span>}
        </div>
      )}
    </div>
  );
}

const fieldStyle: React.CSSProperties = {
  marginBottom: "12px",
};

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: "11px",
  fontWeight: 600,
  color: "var(--text-secondary)",
  marginBottom: "4px",
  textTransform: "uppercase",
  letterSpacing: "0.04em",
};

const displayStyle: React.CSSProperties = {
  padding: "4px 8px",
  borderRadius: "4px",
  cursor: "pointer",
  fontSize: "13px",
  color: "var(--text-primary)",
  border: "1px solid transparent",
  minHeight: "28px",
  transition: "border-color 0.15s",
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "4px 8px",
  borderRadius: "4px",
  fontSize: "13px",
  color: "var(--text-primary)",
  background: "var(--bg-surface)",
  border: "1px solid var(--accent)",
  outline: "none",
  fontFamily: "inherit",
  resize: "vertical",
};
