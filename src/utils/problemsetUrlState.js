import { ALL_DIVISIONS } from "./divisions";
import {
  defaultFilters,
  orderRanges,
  RATING_MAX,
  RATING_MIN,
} from "./problemFilters";

const DEFAULT_PAGE_SIZE = 100;
const UNPAGINATED_PAGE_SIZE = 100000;
const SORT_FIELDS = new Set(["rating", "solvedCount"]);
const SORT_DIRECTIONS = new Set(["asc", "desc"]);
const SOLVE_STATUSES = new Set(["all", "solved", "attempted", "unsolved"]);
const MARK_FILTERS = new Set([
  "all",
  "starred",
  "flagged",
  "stuck",
  "unflagged",
]);
const FILTER_PARAMETERS = [
  "filters",
  "min",
  "max",
  "minsolved",
  "maxsolved",
  "minyear",
  "maxyear",
  "div",
  "tag",
  "exclude",
  "status",
  "unrated",
  "mark",
  "starred", // links from before flags existed
];

function parsePositiveInteger(value, fallback) {
  const number = Number.parseInt(value, 10);
  return Number.isSafeInteger(number) && number > 0 ? number : fallback;
}

function normalizeRating(value, fallback) {
  const rating = parsePositiveInteger(value, fallback);
  return Math.max(RATING_MIN, Math.min(RATING_MAX, rating));
}

function parseLimit(value) {
  const limit = Number.parseInt(value, 10);
  return Number.isSafeInteger(limit) && limit >= 0 ? limit : null;
}

// Values are joined with "-". An empty value means no division is selected.
function parseDivisions(value) {
  if (value === null) return defaultFilters.divisions;
  const selected = value.split("-");
  return ALL_DIVISIONS.filter((division) => selected.includes(division));
}

function parseMarkFilter(searchParams) {
  if (searchParams.get("starred") === "1") return "starred";
  const markFilter = searchParams.get("mark");
  return MARK_FILTERS.has(markFilter) ? markFilter : defaultFilters.markFilter;
}

function parseSort(searchParams) {
  const sortField = searchParams.get("sort");
  const sortDir = searchParams.get("dir");
  const isSorted = SORT_FIELDS.has(sortField) && SORT_DIRECTIONS.has(sortDir);
  return {
    sortField: isSorted ? sortField : null,
    sortDir: isSorted ? sortDir : "default",
    orderDir: searchParams.get("order") === "desc" ? "desc" : "asc",
  };
}

function hasFilterParameters(searchParams) {
  return FILTER_PARAMETERS.some((parameter) => searchParams.has(parameter));
}

/** sort and filters are null when the URL does not set them. */
export function readProblemsetUrlState(searchParams) {
  const hasFilters = hasFilterParameters(searchParams);
  const hasSort =
    hasFilters || searchParams.has("sort") || searchParams.has("order");
  const solveStatus = searchParams.get("status");

  const minRating = normalizeRating(
    searchParams.get("min"),
    defaultFilters.minRating,
  );
  const maxRating = normalizeRating(
    searchParams.get("max"),
    defaultFilters.maxRating,
  );

  return {
    pageNo: parsePositiveInteger(searchParams.get("page"), 1) - 1,
    pageSize: parsePositiveInteger(searchParams.get("size"), DEFAULT_PAGE_SIZE),
    sort: hasSort ? parseSort(searchParams) : null,
    filters: hasFilters
      ? orderRanges({
          minRating: Math.min(minRating, maxRating),
          maxRating: Math.max(minRating, maxRating),
          minSolved: parseLimit(searchParams.get("minsolved")),
          maxSolved: parseLimit(searchParams.get("maxsolved")),
          minYear: parseLimit(searchParams.get("minyear")),
          maxYear: parseLimit(searchParams.get("maxyear")),
          divisions: parseDivisions(searchParams.get("div")),
          includeTags: searchParams.getAll("tag").filter(Boolean),
          excludeTags: searchParams.getAll("exclude").filter(Boolean),
          solveStatus: SOLVE_STATUSES.has(solveStatus)
            ? solveStatus
            : defaultFilters.solveStatus,
          hideUnrated: searchParams.get("unrated") === "1",
          markFilter: parseMarkFilter(searchParams),
        })
      : null,
  };
}

export function createProblemsetSearchParams({
  pageNo,
  pageSize,
  sortField,
  sortDir,
  orderDir,
  filters,
}) {
  const searchParams = new URLSearchParams();

  // Marks even the default filter set as URL-owned, preventing a recipient's
  // local-storage filters from changing the view behind a shared link.
  searchParams.set("filters", "1");
  if (pageNo > 0) searchParams.set("page", String(pageNo + 1));
  if (pageSize !== DEFAULT_PAGE_SIZE)
    searchParams.set("size", String(pageSize));
  if (sortField && sortDir !== "default") {
    searchParams.set("sort", sortField);
    searchParams.set("dir", sortDir);
  } else if (orderDir === "desc") {
    searchParams.set("order", "desc");
  }

  if (filters.minRating !== defaultFilters.minRating)
    searchParams.set("min", String(filters.minRating));
  if (filters.maxRating !== defaultFilters.maxRating)
    searchParams.set("max", String(filters.maxRating));
  if (filters.minSolved !== null)
    searchParams.set("minsolved", String(filters.minSolved));
  if (filters.maxSolved !== null)
    searchParams.set("maxsolved", String(filters.maxSolved));
  if (filters.minYear !== null)
    searchParams.set("minyear", String(filters.minYear));
  if (filters.maxYear !== null)
    searchParams.set("maxyear", String(filters.maxYear));
  if (filters.divisions.length < ALL_DIVISIONS.length)
    searchParams.set("div", filters.divisions.join("-"));
  filters.includeTags.forEach((tag) => searchParams.append("tag", tag));
  filters.excludeTags.forEach((tag) => searchParams.append("exclude", tag));
  if (filters.solveStatus !== defaultFilters.solveStatus)
    searchParams.set("status", filters.solveStatus);
  if (filters.hideUnrated) searchParams.set("unrated", "1");
  if (filters.markFilter !== defaultFilters.markFilter)
    searchParams.set("mark", filters.markFilter);

  return searchParams;
}

export function clampPageNo(pageNo, itemCount, pageSize) {
  const lastPageNo = Math.max(0, Math.ceil(itemCount / pageSize) - 1);
  return Math.min(pageNo, lastPageNo);
}

export { DEFAULT_PAGE_SIZE, UNPAGINATED_PAGE_SIZE };
