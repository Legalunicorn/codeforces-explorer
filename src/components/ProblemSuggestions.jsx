import { problemKey } from "../utils/problemLookup";
import { problemUrl } from "../utils/problemUrl";

export default function ProblemSuggestions({
  problems,
  activeIndex,
  onSelect,
}) {
  if (problems.length === 0) return null;

  return (
    <div
      role="listbox"
      aria-label="Matching problems"
      // Keeps focus in the search bar, which would otherwise close the list.
      onMouseDown={(event) => event.preventDefault()}
      className="absolute left-0 top-full z-50 mt-1 w-full min-w-64 overflow-hidden rounded bg-gray-2 py-1 text-xs shadow-lg ring-1 ring-gray-6"
    >
      {problems.map((problem, index) => (
        <a
          key={problemKey(problem)}
          role="option"
          aria-selected={index === activeIndex}
          href={problemUrl(problem)}
          target="_blank"
          rel="noreferrer"
          tabIndex={-1}
          onClick={onSelect}
          className={`flex justify-between gap-3 px-3 py-1.5 text-gray-12 hover:bg-gray-4 ${
            index === activeIndex ? "bg-indigo-4" : ""
          }`}
        >
          <span className="truncate">{problem.name}</span>
          <span className="shrink-0 text-gray-11">
            {problem.contestId}
            {problem.index}
          </span>
        </a>
      ))}
    </div>
  );
}
