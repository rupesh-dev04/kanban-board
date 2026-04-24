// ─────────────────────────────────────────────────────────────────────────────
// useLocalStorage.js — useState that automatically syncs to localStorage
// ─────────────────────────────────────────────────────────────────────────────

import { useState, useEffect } from "react";

/**
 * Drop-in replacement for useState that persists to localStorage.
 *
 * @param {string} key          - localStorage key
 * @param {*}      initialValue - value to use if key doesn't exist yet
 * @returns {[value, setter]}   - same API as useState
 *
 * Usage:
 *   const [theme, setTheme] = useLocalStorage("theme", "light");
 */
export function useLocalStorage(key, initialValue) {
  // Initialise from storage (lazy, runs once)
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored !== null ? JSON.parse(stored) : initialValue;
    } catch (err) {
      console.warn(`useLocalStorage: failed to read key "${key}"`, err);
      return initialValue;
    }
  });

  // Write to storage on every change
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      console.warn(`useLocalStorage: failed to write key "${key}"`, err);
    }
  }, [key, value]);

  return [value, setValue];
}