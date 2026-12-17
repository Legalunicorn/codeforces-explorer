const MIN_QUERY_LENGTH = 2;
const MAX_RESULTS = 8;

// Lower is better: exact name, then names starting with the query, then rest.
function matchRank(name, query) {
  if (name === query) return 0;
  return name.startsWith(query) ? 1 : 2;
}

/** Finds problems by name, keeping the given order within each rank. */
export function searchProblems(problems, text) {
  const query = text.trim().toLowerCase();
  // A slash means a problem id or URL, which the search bar handles itself.
  if (query.length < MIN_QUERY_LENGTH || query.includes("/")) return [];

  return problems
    .map((problem) => ({ problem, name: problem.name.toLowerCase() }))
    .filter(({ name }) => name.includes(query))
    .sort((a, b) => matchRank(a.name, query) - matchRank(b.name, query))
    .slice(0, MAX_RESULTS)
    .map(({ problem }) => problem);
}
