// ─────────────────────────────────────────────────────────────────────────────
// Board.jsx — Horizontal scroll container that renders all columns
//
// This is a pure layout component — it holds no state of its own.
// All data and callbacks are passed down from App.jsx.
//
// Props:
//   columns        {array}     All column objects
//   getColTasks    {function}  (colId) => task[]   filtered task list
//   onAddTask      {function}  (colId, form) => void
//   onEditTask     {function}  (task) => void
//   onDeleteTask   {function}  (taskId) => void
//   onMoveTask     {function}  (taskId, toColId, toIndex) => void
//   onDeleteColumn {function}  (colId) => void
//   onAddColumn    {function}  (title) => void
// ─────────────────────────────────────────────────────────────────────────────

import { Column }    from "./Column";
import { AddColumn } from "./AddColumn";
import { styles }    from "../styles";

export function Board({
  columns,
  getColTasks,
  onAddTask,
  onEditTask,
  onDeleteTask,
  onMoveTask,
  onDeleteColumn,
  onAddColumn,
}) {
  return (
    <main style={styles.board}>
      {columns.map((col) => (
        <Column
          key={col.id}
          col={col}
          tasks={getColTasks(col.id)}
          allColumns={columns}
          onAddTask={onAddTask}
          onEditTask={onEditTask}
          onDeleteTask={onDeleteTask}
          onMoveTask={onMoveTask}
          onDeleteColumn={onDeleteColumn}
        />
      ))}

      {/* Always last — new column creation */}
      <AddColumn onAdd={onAddColumn} />
    </main>
  );
}