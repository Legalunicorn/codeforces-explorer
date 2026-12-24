import { useCallback, useEffect, useMemo, useState } from "react";
import { problemKey } from "../utils/problemLookup";

const STORAGE_KEY = "cfe-marked-problems";
const CHANGE_EVENT = "cfe-marked-problems-change";

export const STAR = "star";
export const FLAG = "flag";
export const STUCK = "stuck";

function write(marks) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(marks));
  } catch {}
}

function isOldMark(mark) {
  return mark === true || typeof mark === "string";
}

// Older versions saved only the mark, as "star", "flag" or true for a star.
// Those have no date, so they count as marked now.
function addMissingDates(marks) {
  const entries = Object.entries(marks);
  if (!entries.some(([, mark]) => isOldMark(mark))) return marks;

  const markedAt = Date.now();
  const dated = Object.fromEntries(
    entries.map(([key, mark]) => [
      key,
      isOldMark(mark) ? { type: mark === true ? STAR : mark, markedAt } : mark,
    ]),
  );
  write(dated);
  return dated;
}

function load() {
  try {
    return addMissingDates(
      JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"),
    );
  } catch {
    return {};
  }
}

function save(marks) {
  write(marks);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/**
 * Returns [getMark, toggleMark]. A mark is { type, markedAt }, with markedAt in
 * milliseconds. A problem has one mark at most, so a new mark replaces the old
 * one and its date.
 * problemKey convention: `${contestId}-${index}`, for example "1480-C".
 */
export function useMarkedProblems() {
  const [marks, setMarks] = useState(load);

  useEffect(() => {
    function syncMarks() {
      setMarks(load());
    }

    window.addEventListener("storage", syncMarks);
    window.addEventListener(CHANGE_EVENT, syncMarks);
    return () => {
      window.removeEventListener("storage", syncMarks);
      window.removeEventListener(CHANGE_EVENT, syncMarks);
    };
  }, []);

  const getMark = useCallback((key) => marks[key], [marks]);

  const toggleMark = useCallback((key, type) => {
    const next = load();
    if (next[key]?.type === type) delete next[key];
    else next[key] = { type, markedAt: Date.now() };
    save(next);
    setMarks(next);
  }, []);

  return [getMark, toggleMark];
}

const MARK_MATCHERS = {
  starred: (mark) => mark?.type === STAR,
  flagged: (mark) => mark?.type === FLAG,
  stuck: (mark) => mark?.type === STUCK,
  unflagged: (mark) => mark?.type !== FLAG,
};

/**
 * Applies the marks filter. Without one it returns the same array, so
 * marking a row does not rebuild the table.
 */
export function useMarkFilter(problems, markFilter, getMark) {
  return useMemo(() => {
    const matches = MARK_MATCHERS[markFilter];
    return matches
      ? problems.filter((p) => matches(getMark(problemKey(p))))
      : problems;
  }, [problems, markFilter, getMark]);
}
