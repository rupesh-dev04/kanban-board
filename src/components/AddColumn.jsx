// ─────────────────────────────────────────────────────────────────────────────
// AddColumn.jsx — Inline panel to create a new board column
//
// Toggles between:
//   • A dashed "+ Add column" trigger button
//   • A small inline form (text input + Add/Cancel)
//
// Props:
//   onAdd {function}  Called with the new column title string
// ─────────────────────────────────────────────────────────────────────────────

import { useState, useEffect, useRef } from "react";
import { PlusIcon } from "./Icons";
import { styles } from "../styles";

export function AddColumn({ onAdd }) {
  const [open,  setOpen]  = useState(false);
  const [title, setTitle] = useState("");
  const inputRef = useRef(null);

  // Auto-focus input when the form opens
  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const handleSubmit = () => {
    const trimmed = title.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setTitle("");
    setOpen(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter")  handleSubmit();
    if (e.key === "Escape") { setOpen(false); setTitle(""); }
  };

  // ── Trigger button ────────────────────────────────────────────────────────
  if (!open) {
    return (
      <div style={{ minWidth: 240 }}>
        <button
          style={styles.addColBtn}
          onClick={() => setOpen(true)}
        >
          <PlusIcon /> Add column
        </button>
      </div>
    );
  }

  // ── Inline form ───────────────────────────────────────────────────────────
  return (
    <div style={{ minWidth: 240 }}>
      <div style={styles.addColForm}>
        <input
          ref={inputRef}
          style={styles.input}
          placeholder="Column name…"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
          <button style={styles.btnPrimary} onClick={handleSubmit}>
            Add
          </button>
          <button
            style={styles.btnGhost}
            onClick={() => { setOpen(false); setTitle(""); }}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}