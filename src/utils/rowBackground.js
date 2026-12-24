import { FLAG, STAR, STUCK } from "../hooks/useMarkedProblems";

const MARK_BACKGROUNDS = {
  [STAR]: "rgba(251, 191, 36, 0.08)",
  [FLAG]: "rgba(239, 68, 68, 0.1)",
  [STUCK]: "rgba(59, 130, 246, 0.1)",
};

export function rowBackground(isDone, mark) {
  if (isDone) return "rgba(34, 197, 94, 0.07)";
  return MARK_BACKGROUNDS[mark?.type] ?? "transparent";
}
