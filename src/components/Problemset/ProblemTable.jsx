import ProblemRow from "./ProblemRow";
import SortMenu from "./SortMenu";

// Fixed column widths, so toggling tags or ratings never shifts the layout.
const COLUMN_WIDTHS = {
  marks: 84,
  number: 40,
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
  getMark,
  onToggleMark,
  sortField,
  sortDir,
  onSort,
  onOrder,
  maskRating,
  maskTags,
}) {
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
          <tr
            style={{
              color: "var(--gray-12)",
              borderBottom: "1px solid var(--gray-6)",
            }}
          >
            <HeaderCell title="Your marks" padding="6px 4px">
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
            <HeaderCell color={maskTags ? "var(--gray-9)" : "var(--gray-12)"}>
              Tags
            </HeaderCell>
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
                isDone={isSolved(problem)}
                mark={getMark(key)}
                onToggleMark={onToggleMark}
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
