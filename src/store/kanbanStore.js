// ─────────────────────────────────────────────────────────────────────────────
// kanbanStore.js — Central state hook (Zustand-style, no extra library)
//
// Exposes:
//   columns      – array of column objects
//   tasks        – array of task objects
//   addTask      – (colId, form) => void
//   updateTask   – (taskId, updates) => void
//   deleteTask   – (taskId) => void
//   moveTask     – (taskId, toColId, toIndex) => void
//   addColumn    – (title) => void
//   deleteColumn – (colId) => void
//   reset        – () => void   (restores INITIAL_DATA)
// ─────────────────────────────────────────────────────────────────────────────

import { useCallback } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { INITIAL_DATA, COLUMN_COLORS } from "../constants";

export function useKanbanStore() {
  const [data, setData] = useLocalStorage("kanban-data-v1", INITIAL_DATA);

  // ── Task actions ─────────────────────────────────────────────────────────

  /** Create a new task in the given column */
  const addTask = useCallback((colId, form) => {
    const newTask = {
      ...form,
      id:    `task-${Date.now()}`,
      colId,
    };
    setData(prev => ({ ...prev, tasks: [...prev.tasks, newTask] }));
  }, [setData]);

  /** Update specific fields of an existing task */
  const updateTask = useCallback((taskId, updates) => {
    setData(prev => ({
      ...prev,
      tasks: prev.tasks.map(t =>
        t.id === taskId ? { ...t, ...updates } : t
      ),
    }));
  }, [setData]);

  /** Remove a task by id */
  const deleteTask = useCallback((taskId) => {
    setData(prev => ({
      ...prev,
      tasks: prev.tasks.filter(t => t.id !== taskId),
    }));
  }, [setData]);

  /**
   * Move a task to a different column, inserting at toIndex.
   * Called by the drag-and-drop drop handler.
   */
  const moveTask = useCallback((taskId, toColId, toIndex) => {
    setData(prev => {
      const task = prev.tasks.find(t => t.id === taskId);
      if (!task) return prev;

      // Split into: the task being moved | sibling tasks in target col | everything else
      const withoutTask    = prev.tasks.filter(t => t.id !== taskId);
      const targetColTasks = withoutTask.filter(t => t.colId === toColId);
      const otherTasks     = withoutTask.filter(t => t.colId !== toColId);

      const movedTask = { ...task, colId: toColId };
      targetColTasks.splice(toIndex, 0, movedTask);  // insert at position

      return { ...prev, tasks: [...otherTasks, ...targetColTasks] };
    });
  }, [setData]);

  // ── Column actions ───────────────────────────────────────────────────────

  /** Add a new column with an auto-assigned color */
  const addColumn = useCallback((title) => {
    const color = COLUMN_COLORS[data.columns.length % COLUMN_COLORS.length];
    const newCol = { id: `col-${Date.now()}`, title, color };
    setData(prev => ({ ...prev, columns: [...prev.columns, newCol] }));
  }, [setData, data.columns.length]);

  /** Remove a column and all its tasks */
  const deleteColumn = useCallback((colId) => {
    setData(prev => ({
      columns: prev.columns.filter(c => c.id !== colId),
      tasks:   prev.tasks.filter(t => t.colId !== colId),
    }));
  }, [setData]);

  // ── Reset ────────────────────────────────────────────────────────────────

  /** Restore the board to the original seed data */
  const reset = useCallback(() => {
    setData(INITIAL_DATA);
  }, [setData]);

  // ── Public API ───────────────────────────────────────────────────────────

  return {
    columns: data.columns,
    tasks:   data.tasks,
    addTask,
    updateTask,
    deleteTask,
    moveTask,
    addColumn,
    deleteColumn,
    reset,
  };
}