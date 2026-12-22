import { DIV_TABS } from "./contests";

export const DIVISIONS = DIV_TABS.filter(({ value }) => value);
export const ALL_DIVISIONS = DIVISIONS.map(({ value }) => value);

const SHARED_LETTERS = "ABC";

// Most Educational rounds also say "Div. 2" in their name. The more specific
// divisions come last in the list, so the last match wins.
function contestDivision(name) {
  return DIVISIONS.findLast(({ match }) => match(name)).value;
}

/**
 * Returns a function listing the divisions a problem belongs to.
 *
 * When Div. 1 and Div. 2 are held together, Codeforces lists the problems they
 * share under Div. 1 only. It does not say which ones are shared, but these
 * are normally Div. 1 A to C, so those count as both divisions.
 */
export function createDivisionLookup(contestNames, contestStartTimes) {
  const divisionOf = (contestId) =>
    contestDivision(contestNames[contestId] ?? "");

  const div2StartTimes = new Set(
    Object.keys(contestNames)
      .filter((contestId) => divisionOf(contestId) === "div2")
      .map((contestId) => contestStartTimes[contestId]),
  );

  return ({ contestId, index }) => {
    const division = divisionOf(contestId);
    const isShared =
      division === "div1" &&
      SHARED_LETTERS.includes(index[0]) &&
      div2StartTimes.has(contestStartTimes[contestId]);
    return isShared ? ["div1", "div2"] : [division];
  };
}
