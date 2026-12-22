import { useCallback, useEffect, useMemo, useState } from "react";
import { problemKey } from "../utils/problemLookup";

const STORAGE_KEY = "cfe-marked-problems";
const CHANGE_EVENT = "cfe-marked-problems-change";

export const STAR = "star";
export const FLAG = "flag";

function load() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}

function save(marks) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(marks));
    window.dispatchEvent(new Event(CHANGE_EVENT));
  } catch {}
}

// Stars saved before flags existed are stored as true.
function readMark(value) {
  return value === true ? STAR : value;
}

/**
 * Returns [getMark, toggleMark]. A problem has one mark at most, so starring a
 * flagged problem removes its flag and the other way round.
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

  const getMark = useCallback((key) => readMark(marks[key]), [marks]);

  const toggleMark = useCallback((key, mark) => {
    const next = load();
    if (readMark(next[key]) === mark) delete next[key];
    else next[key] = mark;
    save(next);
    setMarks(next);
  }, []);

  return [getMark, toggleMark];
}

/**
 * Narrows problems to the starred ones when starredOnly is set. Otherwise it
 * returns the same array, so starring a row does not rebuild the table.
 */
export function useStarredFilter(problems, starredOnly, getMark) {
  return useMemo(
    () =>
      starredOnly
        ? problems.filter((p) => getMark(problemKey(p)) === STAR)
        : problems,
    [problems, starredOnly, getMark],
  );
}
