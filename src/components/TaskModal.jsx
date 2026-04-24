// ─────────────────────────────────────────────────────────────────────────────
// TaskModal.jsx — Create / Edit task dialog
//
// Props:
//   task     {object}   Existing task (pass {} or { colId } for new task)
//   columns  {array}    All columns (for the "Column" dropdown)
//   onSave   {function} Called with form data on submit
//   onClose  {function} Called when modal should close
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from "react";
import { XIcon } from "./Icons";
import { LABELS, PRIORITIES, PRIORITY_META } from "../constants";
import { styles } from "../styles";

export function TaskModal({ task, columns, onSave, onClose }) {
  const isNew = !task.id;

  // ── Form state (pre-fill when editing) ───────────────────────────────────
  const [form, setForm] = useState({
    title:    task.title    ?? "",
    desc:     task.desc     ?? "",
    label:    task.label    ?? "Frontend",
    priority: task.priority ?? "medium",
    date:     task.date     ?? new Date().toISOString().split("T")[0],
    colId:    task.colId    ?? columns[0]?.id,
  });

  const setField = (key, value) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  // ── Submit ────────────────────────────────────────────────────────────────
  const handleSave = () => {
    if (!form.title.trim()) return;
    onSave(form);
    onClose();
  };

  // ── Close on backdrop click ───────────────────────────────────────────────
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div style={styles.overlay} onClick={handleBackdropClick}>
      <div style={styles.modal}>

        {/* ── Header ── */}
        <div style={styles.modalHeader}>
          <h2 style={styles.modalTitle}>
            {isNew ? "New Task" : "Edit Task"}
          </h2>
          <button style={styles.iconBtn} aria-label="Close" onClick={onClose}>
            <XIcon />
          </button>
        </div>

        {/* ── Title ── */}
        <div style={styles.field}>
          <label style={styles.label} htmlFor="task-title">Title</label>
          <input
            id="task-title"
            autoFocus
            style={styles.input}
            placeholder="Task title…"
            value={form.title}
            onChange={(e) => setField("title", e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSave()}
          />
        </div>

        {/* ── Description ── */}
        <div style={styles.field}>
          <label style={styles.label} htmlFor="task-desc">Description</label>
          <textarea
            id="task-desc"
            style={{ ...styles.input, minHeight: 68, resize: "vertical" }}
            placeholder="Optional description…"
            value={form.desc}
            onChange={(e) => setField("desc", e.target.value)}
          />
        </div>

        {/* ── Column + Priority ── */}
        <div style={styles.row}>
          <div style={{ ...styles.field, flex: 1 }}>
            <label style={styles.label} htmlFor="task-col">Column</label>
            <select
              id="task-col"
              style={styles.input}
              value={form.colId}
              onChange={(e) => setField("colId", e.target.value)}
            >
              {columns.map((c) => (
                <option key={c.id} value={c.id}>{c.title}</option>
              ))}
            </select>
          </div>

          <div style={{ ...styles.field, flex: 1 }}>
            <label style={styles.label} htmlFor="task-priority">Priority</label>
            <select
              id="task-priority"
              style={styles.input}
              value={form.priority}
              onChange={(e) => setField("priority", e.target.value)}
            >
              {PRIORITIES.map((p) => (
                <option key={p} value={p}>{PRIORITY_META[p].label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* ── Label + Due Date ── */}
        <div style={styles.row}>
          <div style={{ ...styles.field, flex: 1 }}>
            <label style={styles.label} htmlFor="task-label">Label</label>
            <select
              id="task-label"
              style={styles.input}
              value={form.label}
              onChange={(e) => setField("label", e.target.value)}
            >
              {LABELS.map((l) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
          </div>

          <div style={{ ...styles.field, flex: 1 }}>
            <label style={styles.label} htmlFor="task-date">Due Date</label>
            <input
              id="task-date"
              type="date"
              style={styles.input}
              value={form.date}
              onChange={(e) => setField("date", e.target.value)}
            />
          </div>
        </div>

        {/* ── Footer ── */}
        <div style={styles.modalFooter}>
          <button style={styles.btnGhost} onClick={onClose}>
            Cancel
          </button>
          <button
            style={{
              ...styles.btnPrimary,
              opacity: form.title.trim() ? 1 : 0.5,
              cursor:  form.title.trim() ? "pointer" : "not-allowed",
            }}
            disabled={!form.title.trim()}
            onClick={handleSave}
          >
            {isNew ? "Add Task" : "Save Changes"}
          </button>
        </div>

      </div>
    </div>
  );
}