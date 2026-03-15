import { useUIStore } from "@/store";
import type { Page } from "@/store";

const TABS: { page: Page; label: string }[] = [
  { page: "worldMap", label: "World Map" },
  { page: "things", label: "Things" },
  { page: "scenes", label: "Scenes" },
  { page: "rules", label: "Rules" },
  { page: "source", label: "Source" },
];

export function PageTabs() {
  const activePage = useUIStore((s) => s.activePage);
  const setActivePage = useUIStore((s) => s.setActivePage);

  return (
    <nav style={navStyle}>
      {TABS.map((tab) => (
        <button
          key={tab.page}
          onClick={() => setActivePage(tab.page)}
          style={{
            ...tabStyle,
            ...(activePage === tab.page ? activeTabStyle : {}),
          }}
        >
          {tab.label}
        </button>
      ))}
    </nav>
  );
}

const navStyle: React.CSSProperties = {
  display: "flex",
  gap: "0",
  background: "var(--bg-secondary)",
  borderBottom: "1px solid var(--border)",
  paddingLeft: "16px",
};

const tabStyle: React.CSSProperties = {
  padding: "8px 20px",
  background: "transparent",
  color: "var(--text-secondary)",
  border: "none",
  borderBottom: "2px solid transparent",
  cursor: "pointer",
  fontSize: "13px",
  fontWeight: 500,
  transition: "color 0.15s, border-color 0.15s",
};

const activeTabStyle: React.CSSProperties = {
  color: "var(--accent)",
  borderBottomColor: "var(--accent)",
};
