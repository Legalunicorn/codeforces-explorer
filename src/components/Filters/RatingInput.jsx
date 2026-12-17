import { Text } from "@radix-ui/themes";
import { ChevronDownIcon, ChevronUpIcon } from "@radix-ui/react-icons";
import { useEffect, useState } from "react";

const RATING_STEP = 100;

// Text field with up / down buttons, rounded to the nearest valid rating.
export default function RatingInput({
  label,
  value,
  onChange,
  clampMin,
  clampMax,
}) {
  const [raw, setRaw] = useState(String(value));

  useEffect(() => setRaw(String(value)), [value]);

  function commit(str) {
    const num = parseInt(str, 10);
    if (isNaN(num)) {
      setRaw(String(value));
      return;
    }
    const rounded = Math.round(num / RATING_STEP) * RATING_STEP;
    const clamped = Math.max(clampMin, Math.min(clampMax, rounded));
    setRaw(String(clamped));
    onChange(clamped);
  }

  function step(delta) {
    const next = Math.max(clampMin, Math.min(clampMax, value + delta));
    setRaw(String(next));
    onChange(next);
  }

  return (
    <div className="flex items-center gap-1.5">
      <Text size="1" color="gray" className="w-6 shrink-0">
        {label}
      </Text>
      <div className="flex items-center rounded border border-[#43484e] bg-[#1a1a1a] transition-colors focus-within:border-indigo-500">
        <input
          className="w-14 bg-transparent px-2 py-1 text-center text-sm text-white outline-none"
          value={raw}
          onChange={(e) => setRaw(e.target.value)}
          onBlur={() => commit(raw)}
          onKeyDown={(e) => {
            if (e.key === "Enter") commit(raw);
            if (e.key === "ArrowUp") {
              e.preventDefault();
              step(+RATING_STEP);
            }
            if (e.key === "ArrowDown") {
              e.preventDefault();
              step(-RATING_STEP);
            }
          }}
        />
        <div className="flex flex-col border-l border-[#43484e]">
          <button
            onClick={() => step(+RATING_STEP)}
            className="flex items-center justify-center px-1 py-0.5 text-[#888] transition hover:bg-[#2a2a2a] hover:text-white"
            tabIndex={-1}
          >
            <ChevronUpIcon width={12} height={12} />
          </button>
          <button
            onClick={() => step(-RATING_STEP)}
            className="flex items-center justify-center border-t border-[#43484e] px-1 py-0.5 text-[#888] transition hover:bg-[#2a2a2a] hover:text-white"
            tabIndex={-1}
          >
            <ChevronDownIcon width={12} height={12} />
          </button>
        </div>
      </div>
    </div>
  );
}
