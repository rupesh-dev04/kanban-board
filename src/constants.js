// ─────────────────────────────────────────────────────────────────────────────
// constants.js — App-wide static data, lookup maps, and seed board content
// ─────────────────────────────────────────────────────────────────────────────

// ── Label options shown in TaskModal dropdown ─────────────────────────────────
export const LABELS = ["Design", "UX", "Frontend", "Backend", "Infra", "QA"];

// ── Priority options ──────────────────────────────────────────────────────────
export const PRIORITIES = ["low", "medium", "high"];

// ── Label → badge background & text color ────────────────────────────────────
export const LABEL_COLORS = {
  Design:   { bg: "#ede9fe", text: "#5b21b6" },
  UX:       { bg: "#fce7f3", text: "#9d174d" },
  Frontend: { bg: "#dbeafe", text: "#1e40af" },
  Backend:  { bg: "#d1fae5", text: "#065f46" },
  Infra:    { bg: "#fef3c7", text: "#92400e" },
  QA:       { bg: "#fee2e2", text: "#991b1b" },
};

// ── Priority → indicator dot color + display label ───────────────────────────
export const PRIORITY_META = {
  low:    { color: "#6b7280", label: "Low"    },
  medium: { color: "#f59e0b", label: "Medium" },
  high:   { color: "#ef4444", label: "High"   },
};

// ── Cycle of colors assigned to new columns ───────────────────────────────────
export const COLUMN_COLORS = [
  "#6366f1", "#f59e0b", "#8b5cf6",
  "#10b981", "#ec4899", "#06b6d4",
];

// ── Default board loaded on first visit (or after reset) ─────────────────────
export const INITIAL_DATA = {
  columns: [
    { id: "col-1", title: "To Do",       color: "#6366f1" },
    { id: "col-2", title: "In Progress", color: "#f59e0b" },
    { id: "col-3", title: "Review",      color: "#8b5cf6" },
    { id: "col-4", title: "Done",        color: "#10b981" },
  ],
  tasks: [
    {
      id: "t1", colId: "col-1",
      title: "Design system tokens",
      desc:  "Set up color, spacing, and typography tokens",
      label: "Design", priority: "high", date: "2025-06-12",
    },
    {
      id: "t2", colId: "col-1",
      title: "Auth flow wireframes",
      desc:  "Create login, signup, and password reset flows",
      label: "UX", priority: "medium", date: "2025-06-15",
    },
    {
      id: "t3", colId: "col-2",
      title: "Build Board component",
      desc:  "Implement drag-and-drop board layout",
      label: "Frontend", priority: "high", date: "2025-06-10",
    },
    {
      id: "t4", colId: "col-2",
      title: "Zustand state setup",
      desc:  "Configure global state management",
      label: "Frontend", priority: "medium", date: "2025-06-11",
    },
    {
      id: "t5", colId: "col-3",
      title: "API integration",
      desc:  "Connect REST endpoints to UI components",
      label: "Backend", priority: "high", date: "2025-06-09",
    },
    {
      id: "t6", colId: "col-4",
      title: "Project scaffolding",
      desc:  "Vite + React + Tailwind setup complete",
      label: "Infra", priority: "low", date: "2025-06-01",
    },
  ],
};