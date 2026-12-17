export function problemKey({ contestId, index }) {
  return `${contestId}-${index}`;
}

// Div. 1 and Div. 2 rounds held together share problems under different ids,
// e.g. 445E and 444C. The copies have the same name, contest start time and
// subtask number (the 1 in D1), which tells apart subtasks sharing a name.
function sharedKey({ contestId, index, name }, contestStartTimes) {
  const startTime = contestStartTimes[contestId];
  return startTime ? `${startTime}|${name}|${index.slice(1)}` : null;
}

/**
 * Returns a function telling whether a problem is in the given list, either
 * directly or as the other division's copy of a shared problem.
 */
export function createProblemLookup(problems, contestStartTimes) {
  const keys = new Set(problems.map(problemKey));
  const contestIdBySharedKey = new Map(
    problems.map((p) => [sharedKey(p, contestStartTimes), p.contestId]),
  );
  contestIdBySharedKey.delete(null);

  return (problem) => {
    if (keys.has(problemKey(problem))) return true;
    const contestId = contestIdBySharedKey.get(
      sharedKey(problem, contestStartTimes),
    );
    // Same-named problems within one contest are different problems.
    return contestId !== undefined && contestId !== problem.contestId;
  };
}
