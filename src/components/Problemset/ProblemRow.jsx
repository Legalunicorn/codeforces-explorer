import { Code, Link } from "@radix-ui/themes";
import { problemUrl } from "../../utils/problemUrl";
import { ratingColor } from "../../utils/ratingColor";
import { rowBackground, SOLVED_ROW_CLASS } from "../../utils/rowBackground";
import CensoredTag from "../CensoredTag";
import ProblemMarks from "../ProblemMarks";

const CELL_STYLE = {
  padding: "5px 8px",
  verticalAlign: "middle",
  overflow: "hidden",
};

function CensoredRating() {
  return (
    <span
      style={{
        display: "inline-block",
        width: "2.5rem",
        height: "0.85em",
        backgroundColor: "var(--gray-5)",
        borderRadius: "3px",
        verticalAlign: "middle",
      }}
    />
  );
}

function Tag({ name }) {
  return (
    <Code
      color="gray"
      variant="ghost"
      className="mx-1 border-[0.3px] border-gray-6"
      style={{ padding: "1px 4px", whiteSpace: "nowrap" }}
    >
      {name}
    </Code>
  );
}

export default function ProblemRow({
  problem,
  rowNumber,
  isDone,
  mark,
  onToggleMark,
  maskRating,
  maskTags,
}) {
  const href = problemUrl(problem);

  return (
    <tr
      className={isDone ? SOLVED_ROW_CLASS : ""}
      style={{
        color: "var(--gray-11)",
        backgroundColor: rowBackground(isDone, mark),
        transition: "opacity 0.15s ease, background-color 0.15s ease",
        borderBottom: "1px solid var(--gray-4)",
      }}
    >
      <td style={{ ...CELL_STYLE, padding: "5px 4px" }}>
        <ProblemMarks
          problemKey={`${problem.contestId}-${problem.index}`}
          mark={mark}
          onToggle={onToggleMark}
        />
      </td>
      <td style={{ ...CELL_STYLE, fontSize: ".8rem" }}>{rowNumber}</td>
      <td style={{ ...CELL_STYLE, padding: "5px 4px" }}>
        {isDone && (
          <span
            style={{ color: "var(--green-11)", fontSize: 13, fontWeight: 700 }}
          >
            ✓
          </span>
        )}
      </td>
      <td
        style={{
          ...CELL_STYLE,
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
        }}
      >
        <Link href={href} target="_blank" style={{ whiteSpace: "nowrap" }}>
          {problem.name}
        </Link>
      </td>
      <td style={{ ...CELL_STYLE, whiteSpace: "nowrap" }}>
        <Link href={href} target="_blank" style={{ color: "var(--gray-11)" }}>
          {problem.contestId}
          {problem.index}
        </Link>
      </td>
      <td
        style={{
          ...CELL_STYLE,
          color: maskRating ? "transparent" : ratingColor(problem.rating ?? 0),
        }}
      >
        {maskRating ? <CensoredRating /> : (problem.rating ?? "—")}
      </td>
      <td style={CELL_STYLE}>{problem.solvedCount.toLocaleString()}</td>
      <td style={{ ...CELL_STYLE, whiteSpace: "nowrap" }}>
        {problem.tags.map((tag) =>
          maskTags ? <CensoredTag key={tag} /> : <Tag key={tag} name={tag} />,
        )}
      </td>
    </tr>
  );
}
