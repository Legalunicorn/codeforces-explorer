import { FLAG, STAR, STUCK } from "../hooks/useMarkedProblems";

// The light theme needs a stronger tint than the dark one to stand out.
const MARK_BACKGROUNDS = {
  [STAR]: "light-dark(var(--amber-4), rgba(251, 191, 36, 0.08))",
  [FLAG]: "light-dark(var(--red-4), rgba(239, 68, 68, 0.1))",
  [STUCK]: "light-dark(var(--blue-4), rgba(59, 130, 246, 0.1))",
};

export const SOLVED_ROW_CLASS = "opacity-85 dark:opacity-55";

export function rowBackground(isDone, mark) {
  if (isDone) return "light-dark(var(--green-4), rgba(34, 197, 94, 0.07))";
  return MARK_BACKGROUNDS[mark?.type] ?? "transparent";
}
