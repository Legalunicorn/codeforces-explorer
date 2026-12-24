import {
  QuestionMarkCircledIcon,
  StarFilledIcon,
  StarIcon,
} from "@radix-ui/react-icons";
import { Tooltip } from "@radix-ui/themes";
import { FLAG, STAR, STUCK } from "../hooks/useMarkedProblems";
import { timeAgo } from "../utils/timeAgo";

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

const MARK_BUTTONS = [
  {
    type: STAR,
    label: "Star",
    markedLabel: "Starred",
    icon: <StarIcon />,
    markedIcon: <StarFilledIcon />,
    markedColor: "text-amber-600 dark:text-amber-400",
    hoverColor: "hover:text-amber-300",
  },
  {
    type: FLAG,
    label: "Flag",
    markedLabel: "Flagged",
    icon: <FlagIcon />,
    markedIcon: <FlagIcon filled />,
    markedColor: "text-red-500",
    hoverColor: "hover:text-red-400",
  },
  {
    type: STUCK,
    label: "Mark as stuck",
    markedLabel: "Marked as stuck",
    icon: <QuestionMarkCircledIcon />,
    markedIcon: (
      <QuestionMarkCircledIcon className="rounded-full bg-blue-500 text-white" />
    ),
    markedColor: "text-blue-500",
    hoverColor: "hover:text-blue-400",
  },
];

// Rendered only while the tooltip is open, so the time is always current.
function MarkedTime({ label, markedAt }) {
  return `${label} ${timeAgo(markedAt)}`;
}

export default function ProblemMarks({ problemKey, mark, onToggle }) {
  return (
    <span className="inline-flex">
      {MARK_BUTTONS.map((button) => {
        const isOn = mark?.type === button.type;

        return (
          <Tooltip
            key={button.type}
            disableHoverableContent
            content={
              isOn ? (
                <MarkedTime
                  label={button.markedLabel}
                  markedAt={mark.markedAt}
                />
              ) : (
                button.label
              )
            }
          >
            <button
              type="button"
              aria-label={button.label}
              aria-pressed={isOn}
              onClick={() => onToggle(problemKey, button.type)}
              className={`inline-flex h-6 w-6 items-center justify-center rounded transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 ${
                isOn ? button.markedColor : "text-gray-9"
              } ${button.hoverColor}`}
            >
              {isOn ? button.markedIcon : button.icon}
            </button>
          </Tooltip>
        );
      })}
    </span>
  );
}
