export const RATING_MIN = 800;
export const RATING_MAX = 3500;

export const defaultFilters = {
  minRating: RATING_MIN,
  maxRating: RATING_MAX,
  minSolved: null, // null = no limit
  maxSolved: null,
  includeTags: [], // empty = any tag
  excludeTags: [],
  solveStatus: "all",
  hideUnrated: false,
  starredOnly: false, // applied by useStarredFilter
};

/** Fills in missing fields, including filters saved before tags were split. */
export function restoreFilters(saved) {
  const { tags, ...rest } = saved ?? {};
  return { ...defaultFilters, includeTags: tags ?? [], ...rest };
}

/** Swaps the solve count limits if they were entered the wrong way round. */
export function orderSolvedRange(filters) {
  const { minSolved, maxSolved } = filters;
  if (minSolved === null || maxSolved === null || minSolved <= maxSolved)
    return filters;
  return { ...filters, minSolved: maxSolved, maxSolved: minSolved };
}

export function countActiveFilters(filters) {
  return [
    filters.minRating !== RATING_MIN || filters.maxRating !== RATING_MAX,
    filters.minSolved !== null || filters.maxSolved !== null,
    filters.includeTags.length > 0,
    filters.excludeTags.length > 0,
    filters.solveStatus !== "all",
    filters.hideUnrated,
    filters.starredOnly,
  ].filter(Boolean).length;
}

function matchesRating({ rating }, { minRating, maxRating, hideUnrated }) {
  if (!rating) return !hideUnrated;
  return rating >= minRating && rating <= maxRating;
}

// A problem with an unknown solve count fails any limit that is set.
function matchesSolvedCount({ solvedCount }, { minSolved, maxSolved }) {
  return (
    (minSolved === null || solvedCount >= minSolved) &&
    (maxSolved === null || solvedCount <= maxSolved)
  );
}

// Needs at least one included tag, and excluded tags always win.
function matchesTags({ tags }, { includeTags, excludeTags }) {
  if (tags.some((tag) => excludeTags.includes(tag))) return false;
  return (
    includeTags.length === 0 || tags.some((tag) => includeTags.includes(tag))
  );
}

// "unsolved" covers every problem without an accepted submission, so it
// includes the attempted ones.
function matchesSolveStatus(problem, { solveStatus }, getSolveStatus) {
  if (solveStatus === "all") return true;
  const status = getSolveStatus(problem);
  return solveStatus === "unsolved"
    ? status !== "solved"
    : status === solveStatus;
}

export function matchesFilters(problem, filters, getSolveStatus) {
  return (
    matchesRating(problem, filters) &&
    matchesSolvedCount(problem, filters) &&
    matchesTags(problem, filters) &&
    matchesSolveStatus(problem, filters, getSolveStatus)
  );
}
