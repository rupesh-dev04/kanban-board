// ─────────────────────────────────────────────────────────────────────────────
// TaskCard.jsx — Individual draggable task card
//
// Props:
//   task        {object}   Task data (id, title, desc, label, priority, date)
//   onEdit      {function} Called with task object when Edit is clicked
//   onDelete    {function} Called with taskId when Delete is clicked
//   isDragging  {boolean}  True while this card is being dragged (fades it out)
//   onDragStart {function} Notify parent drag has started
//   onDragEnd   {function} Notify parent drag has ended
// ─────────────────────────────────────────────────────────────────────────────

import { useState, useEffect, useRef } from "react";
import { DotsIcon, EditIcon, TrashIcon, CalIcon } from "./Icons";
import { LABEL_COLORS, PRIORITY_META } from "../constants";
import { styles } from "../styles";

export function TaskCard({ task, onEdit, onDelete, isDragging, onDragStart, onDragEnd }) {
  const labelStyle   = LABEL_COLORS[task.label]    ?? { bg: "#f3f4f6", text: "#374151" };
  const priorityMeta = PRIORITY_META[task.priority] ?? PRIORITY_META.medium;

  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  // ── Close context menu when clicking outside ──────────────────────────────
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // ── Format due date ───────────────────────────────────────────────────────
  const formattedDate = task.date
    ? new Date(`${task.date}T00:00:00`).toLocaleDateString("en-US", {
        month: "short",
        day:   "numeric",
      })
    : null;

  // ── Drag handlers ─────────────────────────────────────────────────────────
  const handleDragStart = (e) => {
    e.dataTransfer.setData("taskId", task.id);
    e.dataTransfer.effectAllowed = "move";
    onDragStart?.();
  };

  return (
    <div
      className="task-card"
      draggable
      onDragStart={handleDragStart}
      onDragEnd={onDragEnd}
      style={{
        ...styles.card,
        opacity: isDragging ? 0.35 : 1,
      }}
    >
      {/* ── Top row: label badge + priority dot + context menu ── */}
      <div style={styles.cardTop}>
        <span
          style={{
            ...styles.labelBadge,
            background: labelStyle.bg,
            color:      labelStyle.text,
          }}
        >
          {task.label}
        </span>

        <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
          {/* Priority dot */}
          <span
            title={priorityMeta.label}
            style={{ ...styles.priorityDot, background: priorityMeta.color }}
          />

          {/* Three-dot menu */}
          <div style={{ position: "relative" }} ref={menuRef}>
            <button
              style={styles.menuBtn}
              aria-label="Task options"
              onClick={() => setMenuOpen((v) => !v)}
            >
              <DotsIcon />
            </button>

            {menuOpen && (
              <div style={styles.menu}>
                <button
                  style={styles.menuItem}
                  onClick={() => { onEdit(task); setMenuOpen(false); }}
                >
                  <EditIcon /> Edit
                </button>
                <button
                  style={{ ...styles.menuItem, color: "#ef4444" }}
                  onClick={() => { onDelete(task.id); setMenuOpen(false); }}
                >
                  <TrashIcon /> Delete
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── Title ── */}
      <p style={styles.cardTitle}>{task.title}</p>

      {/* ── Description (optional) ── */}
      {task.desc && (
        <p style={styles.cardDesc}>{task.desc}</p>
      )}

      {/* ── Due date (optional) ── */}
      {formattedDate && (
        <div style={styles.cardDate}>
          <CalIcon />
          <span>{formattedDate}</span>
        </div>
      )}
    </div>
  );
}