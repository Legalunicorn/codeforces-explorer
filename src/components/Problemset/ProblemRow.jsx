import { Code, Link } from "@radix-ui/themes";
import { ratingColor } from "../../utils/ratingColor";
import CensoredTag from "../CensoredTag";
import ProblemStar from "../ProblemStar";

const CELL_STYLE = {
  padding: "5px 8px",
  verticalAlign: "middle",
  overflow: "hidden",
};

function problemUrl({ contestId, index }) {
  const section = contestId > 10000 ? "gymProblem" : "problem";
  return `https://codeforces.com/problemset/${section}/${contestId}/${index}`;
}

function rowBackground(isDone, isStarred) {
  if (isDone) return "rgba(34, 197, 94, 0.07)";
  if (isStarred) return "rgba(251, 191, 36, 0.08)";
  return "transparent";
}

function CensoredRating() {
  return (
    <span
      style={{
        display: "inline-block",
        width: "2.5rem",
        height: "0.85em",
        backgroundColor: "#333",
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
      className="mx-1 border-[0.3px] border-[#363a3f]"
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
  isStarred,
  onToggleStar,
  maskRating,
  maskTags,
}) {
  const href = problemUrl(problem);

  return (
    <tr
      style={{
        color: "#888888",
        opacity: isDone ? 0.55 : 1,
        backgroundColor: rowBackground(isDone, isStarred),
        transition: "opacity 0.15s ease, background-color 0.15s ease",
        borderBottom: "1px solid #1e2025",
      }}
    >
      <td style={{ ...CELL_STYLE, padding: "5px 4px" }}>
        <ProblemStar
          problemKey={`${problem.contestId}-${problem.index}`}
          isStarred={isStarred}
          onToggle={onToggleStar}
        />
      </td>
      <td style={{ ...CELL_STYLE, fontSize: ".8rem" }}>{rowNumber}</td>
      <td style={{ ...CELL_STYLE, padding: "5px 4px" }}>
        {isDone && (
          <span style={{ color: "#22c55e", fontSize: 13, fontWeight: 700 }}>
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
        <Link href={href} target="_blank" style={{ color: "#888888" }}>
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
