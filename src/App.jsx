// ─────────────────────────────────────────────────────────────────────────────
// App.jsx — Root component
//
// Responsibilities:
//   1. Own the Kanban store (all columns + tasks)
//   2. Own filter/search state (search text, label, priority)
//   3. Render the sticky header with controls
//   4. Pass filtered data + callbacks into <Board>
//   5. Show the task create/edit modal when needed
// ─────────────────────────────────────────────────────────────────────────────

import { useState }      from "react";
import { useKanbanStore } from "./store/kanbanStore";
import { Board }          from "./components/Board";
import { TaskModal }      from "./components/TaskModal";
import { PlusIcon, ResetIcon } from "./components/Icons";
import { LABELS, PRIORITIES, PRIORITY_META } from "./constants";
import { styles } from "./styles";

export default function App() {
  const store = useKanbanStore();

  // ── UI state ──────────────────────────────────────────────────────────────
  const [editingTask,    setEditingTask]    = useState(null);   // null = modal closed
  const [search,         setSearch]         = useState("");
  const [filterLabel,    setFilterLabel]    = useState("All");
  const [filterPriority, setFilterPriority] = useState("All");

  // ── Derived: apply all active filters ────────────────────────────────────
  const filteredTasks = store.tasks.filter((t) => {
    const matchSearch   = t.title.toLowerCase().includes(search.toLowerCase());
    const matchLabel    = filterLabel    === "All" || t.label    === filterLabel;
    const matchPriority = filterPriority === "All" || t.priority === filterPriority;
    return matchSearch && matchLabel && matchPriority;
  });

  /** Returns filtered tasks for a given column id */
  const getColTasks = (colId) => filteredTasks.filter((t) => t.colId === colId);

  // ── Task save handler (shared by header + modal) ─────────────────────────
  const handleSaveTask = (form) => {
    if (editingTask?.id) {
      // Editing existing task
      store.updateTask(editingTask.id, form);
    } else {
      // Creating new task
      store.addTask(form.colId, form);
    }
  };

  // ── Open modal for a brand-new task ──────────────────────────────────────
  const handleNewTask = () => {
    setEditingTask({ colId: store.columns[0]?.id });
  };

  return (
    <div style={styles.app}>

      {/* ────────────────────────────────────────────────────────────────────
          HEADER — sticky, zIndex 10
      ──────────────────────────────────────────────────────────────────── */}
      <header style={styles.header}>

        {/* Left: logo + stats */}
        <div style={styles.headerLeft}>
          <div style={styles.logo}>
            <span style={styles.logoIcon}>⬡</span>
            <span style={styles.logoText}>Kanban</span>
          </div>
          <span style={styles.headerSub}>
            {store.tasks.length} tasks · {store.columns.length} columns
          </span>
        </div>

        {/* Right: search + filters + actions */}
        <div style={styles.headerRight}>

          {/* Search */}
          <input
            style={styles.searchInput}
            placeholder="Search tasks…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search tasks"
          />

          {/* Label filter */}
          <select
            style={styles.filterSelect}
            value={filterLabel}
            onChange={(e) => setFilterLabel(e.target.value)}
            aria-label="Filter by label"
          >
            <option value="All">All labels</option>
            {LABELS.map((l) => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>

          {/* Priority filter */}
          <select
            style={styles.filterSelect}
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
            aria-label="Filter by priority"
          >
            <option value="All">All priorities</option>
            {PRIORITIES.map((p) => (
              <option key={p} value={p}>{PRIORITY_META[p].label}</option>
            ))}
          </select>

          {/* Reset board */}
          <button
            style={styles.btnGhost}
            title="Reset board to default"
            onClick={store.reset}
          >
            <ResetIcon />
          </button>

          {/* New task */}
          <button style={styles.btnPrimary} onClick={handleNewTask}>
            <PlusIcon /> New Task
          </button>
        </div>
      </header>

      {/* ────────────────────────────────────────────────────────────────────
          BOARD — scrollable column layout
      ──────────────────────────────────────────────────────────────────── */}
      <Board
        columns={store.columns}
        getColTasks={getColTasks}
        onAddTask={store.addTask}
        onEditTask={(task) => setEditingTask(task)}
        onDeleteTask={store.deleteTask}
        onMoveTask={store.moveTask}
        onDeleteColumn={store.deleteColumn}
        onAddColumn={store.addColumn}
      />

      {/* ────────────────────────────────────────────────────────────────────
          MODAL — create or edit task
      ──────────────────────────────────────────────────────────────────── */}
      {editingTask !== null && (
        <TaskModal
          task={editingTask}
          columns={store.columns}
          onSave={handleSaveTask}
          onClose={() => setEditingTask(null)}
        />
      )}

    </div>
  );
}
