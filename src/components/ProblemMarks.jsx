import { StarFilledIcon, StarIcon } from "@radix-ui/react-icons";
import { FLAG, STAR } from "../hooks/useMarkedProblems";

function FlagIcon({ filled }) {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden>
      <path
        d="M3.5 13.5V2H12L9.8 5.25L12 8.5H3.5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill={filled ? "currentColor" : "none"}
      />
    </svg>
  );
}

function MarkButton({ label, isOn, onToggle, onColor, hoverColor, children }) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={isOn}
      title={label}
      onClick={onToggle}
      className={`inline-flex h-6 w-6 items-center justify-center rounded transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 ${
        isOn ? onColor : "text-[#555]"
      } ${hoverColor}`}
    >
      {children}
    </button>
  );
}

export default function ProblemMarks({ problemKey, mark, onToggle }) {
  const isStarred = mark?.type === STAR;
  const isFlagged = mark?.type === FLAG;

  return (
    <span className="inline-flex">
      <MarkButton
        label={isStarred ? "Unstar problem" : "Star problem"}
        isOn={isStarred}
        onToggle={() => onToggle(problemKey, STAR)}
        onColor="text-amber-400"
        hoverColor="hover:text-amber-300"
      >
        {isStarred ? <StarFilledIcon /> : <StarIcon />}
      </MarkButton>
      <MarkButton
        label={isFlagged ? "Unflag problem" : "Flag problem"}
        isOn={isFlagged}
        onToggle={() => onToggle(problemKey, FLAG)}
        onColor="text-red-500"
        hoverColor="hover:text-red-400"
      >
        <FlagIcon filled={isFlagged} />
      </MarkButton>
    </span>
  );
}
