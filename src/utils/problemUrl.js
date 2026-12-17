export function problemUrl({ contestId, index }) {
  const section = contestId > 10000 ? "gymProblem" : "problem";
  return `https://codeforces.com/problemset/${section}/${contestId}/${index}`;
}
