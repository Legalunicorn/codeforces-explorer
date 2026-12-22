import { ALL_DIVISIONS } from "./divisions";

export const RATING_MIN = 800;
export const RATING_MAX = 3500;

export const defaultFilters = {
  minRating: RATING_MIN,
  maxRating: RATING_MAX,
  minSolved: null, // null = no limit
  maxSolved: null,
  minYear: null,
  maxYear: null,
  divisions: ALL_DIVISIONS,
  includeTags: [], // empty = any tag
  excludeTags: [],
  solveStatus: "all",
  hideUnrated: false,
  markFilter: "all", // applied by useMarkFilter
};

/** Fills in missing fields and converts ones saved by older versions. */
export function restoreFilters(saved) {
  const { tags, starredOnly, ...rest } = saved ?? {};
  return {
    ...defaultFilters,
    includeTags: tags ?? [],
    markFilter: starredOnly ? "starred" : "all",
    ...rest,
  };
}

function isReversed(min, max) {
  return min !== null && max !== null && min > max;
}

/** Swaps solve count or year limits entered the wrong way round. */
export function orderRanges(filters) {
  const { minSolved, maxSolved, minYear, maxYear } = filters;
  return {
    ...filters,
    ...(isReversed(minSolved, maxSolved) && {
      minSolved: maxSolved,
      maxSolved: minSolved,
    }),
    ...(isReversed(minYear, maxYear) && {
      minYear: maxYear,
      maxYear: minYear,
    }),
  };
}

export function countActiveFilters(filters) {
  return [
    filters.minRating !== RATING_MIN || filters.maxRating !== RATING_MAX,
    filters.minSolved !== null || filters.maxSolved !== null,
    filters.minYear !== null || filters.maxYear !== null,
    filters.divisions.length < ALL_DIVISIONS.length,
    filters.includeTags.length > 0,
    filters.excludeTags.length > 0,
    filters.solveStatus !== "all",
    filters.hideUnrated,
    filters.markFilter !== "all",
  ].filter(Boolean).length;
}

function matchesRating({ rating }, { minRating, maxRating, hideUnrated }) {
  if (!rating) return !hideUnrated;
  return rating >= minRating && rating <= maxRating;
}

// null means no limit. An unknown (undefined) value fails any limit that is set.
function isWithin(value, min, max) {
  return (min === null || value >= min) && (max === null || value <= max);
}

function matchesDivision(problem, { divisions }) {
  return problem.divisions.some((division) => divisions.includes(division));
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
    isWithin(problem.solvedCount, filters.minSolved, filters.maxSolved) &&
    isWithin(problem.contestYear, filters.minYear, filters.maxYear) &&
    matchesDivision(problem, filters) &&
    matchesTags(problem, filters) &&
    matchesSolveStatus(problem, filters, getSolveStatus)
  );
}
