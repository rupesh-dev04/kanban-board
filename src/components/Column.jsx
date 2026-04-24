// ─────────────────────────────────────────────────────────────────────────────
// Column.jsx — A single board column; acts as the drag-and-drop drop target
//
// Props:
//   col             {object}    { id, title, color }
//   tasks           {array}     Filtered tasks belonging to this column
//   allColumns      {array}     All columns (forwarded to TaskModal)
//   onAddTask       {function}  (colId, form) => void
//   onEditTask      {function}  (task) => void
//   onDeleteTask    {function}  (taskId) => void
//   onMoveTask      {function}  (taskId, toColId, toIndex) => void
//   onDeleteColumn  {function}  (colId) => void
// ─────────────────────────────────────────────────────────────────────────────

import { useState, useEffect, useRef } from "react";
import { TaskCard }                     from "./TaskCard";
import { TaskModal }                    from "./TaskModal";
import { PlusIcon, DotsIcon, TrashIcon } from "./Icons";
import { styles } from "../styles";

export function Column({
  col,
  tasks,
  allColumns,
  onAddTask,
  onEditTask,
  onDeleteTask,
  onMoveTask,
  onDeleteColumn,
}) {
  const [dragOver,    setDragOver]    = useState(false);
  const [draggingId,  setDraggingId]  = useState(null);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [menuOpen,    setMenuOpen]    = useState(false);

  const menuRef = useRef(null);

  // ── Close column menu on outside click ───────────────────────────────────
  useEffect(() => {
    const handleClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  // ── Drag-and-drop handlers ────────────────────────────────────────────────
  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => setDragOver(false);

  const handleDrop = (e) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData("taskId");
    setDragOver(false);
    onMoveTask(taskId, col.id, tasks.length); // append to bottom
  };

  return (
    <div style={styles.column}>

      {/* ── Column header ── */}
      <div style={styles.colHeader}>
        <div style={styles.colTitleRow}>
          <span style={{ ...styles.colDot, background: col.color }} />
          <span style={styles.colTitle}>{col.title}</span>
          <span style={styles.colCount}>{tasks.length}</span>
        </div>

        {/* Column three-dot menu */}
        <div style={{ position: "relative" }} ref={menuRef}>
          <button
            style={styles.menuBtn}
            aria-label="Column options"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <DotsIcon />
          </button>

          {menuOpen && (
            <div style={styles.menu}>
              <button
                style={styles.menuItem}
                onClick={() => { setAddModalOpen(true); setMenuOpen(false); }}
              >
                <PlusIcon /> Add task
              </button>
              <button
                style={{ ...styles.menuItem, color: "#ef4444" }}
                onClick={() => { onDeleteColumn(col.id); setMenuOpen(false); }}
              >
                <TrashIcon /> Delete column
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ── Drop zone (task list) ── */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        style={{
          ...styles.dropZone,
          background:  dragOver ? "rgba(99,102,241,0.05)" : "transparent",
          borderColor: dragOver ? col.color              : "transparent",
        }}
      >
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            isDragging={draggingId === task.id}
            onDragStart={() => setDraggingId(task.id)}
            onDragEnd={() => setDraggingId(null)}
            onEdit={onEditTask}
            onDelete={onDeleteTask}
          />
        ))}

        {/* Empty state */}
        {tasks.length === 0 && !dragOver && (
          <div style={styles.emptyCol}>Drop tasks here</div>
        )}
      </div>

      {/* ── Add task button ── */}
      <button
        style={styles.addTaskBtn}
        onClick={() => setAddModalOpen(true)}
      >
        <PlusIcon /> Add task
      </button>

      {/* ── Add task modal ── */}
      {addModalOpen && (
        <TaskModal
          task={{ colId: col.id }}
          columns={allColumns}
          onSave={(form) => onAddTask(form.colId, form)}
          onClose={() => setAddModalOpen(false)}
        />
      )}
    </div>
  );
}