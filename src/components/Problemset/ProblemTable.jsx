import { useMarkedProblems } from "../../hooks/useMarkedProblems";
import ProblemRow from "./ProblemRow";
import SortMenu from "./SortMenu";

// Fixed column widths, so toggling tags or ratings never shifts the layout.
const COLUMN_WIDTHS = {
  star: 36,
  number: 36,
  check: 32,
  problem: 340,
  id: 90,
  rating: 80,
  solved: 80,
  tags: 420,
};

const TABLE_MIN_WIDTH = Object.values(COLUMN_WIDTHS).reduce((a, b) => a + b, 0);

function HeaderCell({ children, title, padding = "6px 8px", color }) {
  return (
    <th
      title={title}
      style={{
        padding,
        color,
        textAlign: "left",
        fontWeight: 600,
        fontSize: ".8rem",
      }}
    >
      {children}
    </th>
  );
}

export default function ProblemTable({
  problems,
  firstRowNumber,
  isSolved,
  sortField,
  sortDir,
  onSort,
  onOrder,
  maskRating,
  maskTags,
}) {
  const [, toggleMarked, isMarked] = useMarkedProblems();
  const activeDir = (field) => (sortField === field ? sortDir : "default");

  return (
    <div className="overflow-x-auto">
      <table
        style={{
          borderCollapse: "collapse",
          tableLayout: "fixed",
          width: "100%",
          minWidth: TABLE_MIN_WIDTH,
        }}
      >
        <colgroup>
          {Object.entries(COLUMN_WIDTHS).map(([column, width]) => (
            <col key={column} style={{ width }} />
          ))}
        </colgroup>

        <thead>
          <tr style={{ color: "#cccccc", borderBottom: "1px solid #363a3f" }}>
            <HeaderCell title="Starred problems" padding="6px 4px">
              ★
            </HeaderCell>
            <HeaderCell>No.</HeaderCell>
            <HeaderCell title="Already solved by you" padding="6px 4px">
              ✓
            </HeaderCell>
            <HeaderCell>Problem</HeaderCell>
            <HeaderCell padding="6px 4px">
              <SortMenu
                label="ID"
                onSelect={(dir) => onOrder(dir === "desc" ? "desc" : "asc")}
              />
            </HeaderCell>
            <HeaderCell padding="6px 4px">
              <SortMenu
                label="Rating"
                activeDir={activeDir("rating")}
                onSelect={(dir) => onSort("rating", dir)}
              />
            </HeaderCell>
            <HeaderCell padding="6px 4px">
              <SortMenu
                label="Solved"
                activeDir={activeDir("solvedCount")}
                onSelect={(dir) => onSort("solvedCount", dir)}
              />
            </HeaderCell>
            <HeaderCell color={maskTags ? "#444" : "#cccccc"}>Tags</HeaderCell>
          </tr>
        </thead>

        <tbody>
          {problems.map((problem, index) => {
            const key = `${problem.contestId}-${problem.index}`;
            return (
              <ProblemRow
                key={key}
                problem={problem}
                rowNumber={firstRowNumber + index}
                isDone={isSolved(problem.contestId, problem.index)}
                isStarred={isMarked(key)}
                onToggleStar={toggleMarked}
                maskRating={maskRating}
                maskTags={maskTags}
              />
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
