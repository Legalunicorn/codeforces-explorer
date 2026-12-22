import { Button, Dialog, Flex, Text } from "@radix-ui/themes";
import { Cross2Icon, MixerHorizontalIcon } from "@radix-ui/react-icons";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setFilters } from "../../context/problemset/problemsetSlice";
import { useViewerProblems } from "../../hooks/useViewerProblems";
import {
  countActiveFilters,
  defaultFilters,
  orderRanges,
  RATING_MAX,
  RATING_MIN,
} from "../../utils/problemFilters";
import DivisionPicker from "./DivisionPicker";
import NumberRange from "./NumberRange";
import RatingInput from "./RatingInput";
import TagPicker from "./TagPicker";
import ToggleButton from "./ToggleButton";

const SOLVE_OPTIONS = [
  { value: "all", label: "All", color: "bg-[#1e3a5c] ring-[#2d5c8a]" },
  { value: "solved", label: "Solved", color: "bg-[#1a5c35] ring-[#2d8a52]" },
  {
    value: "attempted",
    label: "Attempted",
    color: "bg-[#5c451a] ring-[#8a6a2d]",
  },
  {
    value: "unsolved",
    label: "Unsolved",
    color: "bg-[#5c1a1a] ring-[#8a2d2d]",
  },
];

export default function FilterModal({ filteredCount, totalCount }) {
  const dispatch = useDispatch();
  const { filters, allTags } = useSelector((store) => store.problemset);
  const { viewerHandle } = useViewerProblems();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(filters);

  function handleOpen() {
    setDraft(filters);
    setOpen(true);
  }

  function updateDraft(changes) {
    setDraft((prev) => ({ ...prev, ...changes }));
  }

  function applyFilters() {
    dispatch(setFilters(orderRanges(draft)));
    setOpen(false);
  }

  function handleReset() {
    setDraft(defaultFilters);
  }

  const activeFilterCount = countActiveFilters(filters);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger>
        <Button
          size="1"
          variant={activeFilterCount > 0 ? "solid" : "soft"}
          color={activeFilterCount > 0 ? "indigo" : "gray"}
          onClick={handleOpen}
        >
          <MixerHorizontalIcon />
          Filter
          {activeFilterCount > 0 && (
            <span className="ml-1 rounded-full bg-white px-1.5 py-0.5 text-[10px] font-bold text-indigo-600">
              {activeFilterCount}
            </span>
          )}
        </Button>
      </Dialog.Trigger>

      <Dialog.Content
        style={{ maxWidth: 560, maxHeight: "85vh", overflowY: "auto" }}
      >
        <div className="flex items-center justify-between">
          <Dialog.Title mb="0">Filter Problems</Dialog.Title>
          <Button
            size="1"
            variant="ghost"
            color="gray"
            onClick={() => setOpen(false)}
          >
            <Cross2Icon />
          </Button>
        </div>

        <div className="mt-4 flex flex-col gap-5">
          {/* ── Solve status (viewer only) ── */}
          {viewerHandle && (
            <div>
              <Text size="2" weight="medium" className="mb-2 block">
                Solve Status
              </Text>
              <div className="flex flex-wrap gap-2">
                {SOLVE_OPTIONS.map(({ value, label, color }) => (
                  <button
                    key={value}
                    onClick={() => updateDraft({ solveStatus: value })}
                    className={`rounded px-3 py-1.5 text-xs font-semibold ring-1 transition-all duration-100 ${
                      draft.solveStatus === value
                        ? `text-white ${color}`
                        : "bg-[#1e1e1e] text-[#777] ring-[#333] hover:text-white"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div>
            <ToggleButton
              isOn={draft.starredOnly}
              onToggle={() => updateDraft({ starredOnly: !draft.starredOnly })}
            >
              ★ Starred only
            </ToggleButton>
          </div>

          {/* ── Rating range ── */}
          <div>
            <Text size="2" weight="medium" className="mb-2 block">
              Rating Range
            </Text>
            <div className="flex flex-wrap items-center gap-3">
              <RatingInput
                label="Min"
                value={draft.minRating}
                onChange={(v) =>
                  updateDraft({
                    minRating: v,
                    maxRating: Math.max(draft.maxRating, v),
                  })
                }
                clampMin={RATING_MIN}
                clampMax={RATING_MAX}
              />
              <Text size="1" color="gray">
                —
              </Text>
              <RatingInput
                label="Max"
                value={draft.maxRating}
                onChange={(v) =>
                  updateDraft({
                    maxRating: v,
                    minRating: Math.min(draft.minRating, v),
                  })
                }
                clampMin={RATING_MIN}
                clampMax={RATING_MAX}
              />
              <Text size="1" color="gray" className="ml-1 tabular-nums">
                {draft.minRating} – {draft.maxRating}
              </Text>
            </div>

            <div className="mt-3">
              <ToggleButton
                isOn={draft.hideUnrated}
                onToggle={() =>
                  updateDraft({ hideUnrated: !draft.hideUnrated })
                }
              >
                Hide problems without rating
              </ToggleButton>
            </div>
          </div>

          <DivisionPicker
            selected={draft.divisions}
            onChange={(divisions) => updateDraft({ divisions })}
          />

          <NumberRange
            title="Solve Count"
            min={draft.minSolved}
            max={draft.maxSolved}
            onMinChange={(minSolved) => updateDraft({ minSolved })}
            onMaxChange={(maxSolved) => updateDraft({ maxSolved })}
          />

          <NumberRange
            title="Contest Year"
            minLabel="From"
            maxLabel="To"
            min={draft.minYear}
            max={draft.maxYear}
            onMinChange={(minYear) => updateDraft({ minYear })}
            onMaxChange={(maxYear) => updateDraft({ maxYear })}
            maxDigits={4}
          />

          {/* ── Tags: a tag can be included or excluded, never both ── */}
          <div>
            <Text size="2" weight="medium" className="mb-2 block">
              Tags
            </Text>
            <div className="flex flex-col gap-2">
              <TagPicker
                label="Include"
                color="green"
                options={allTags.filter((t) => !draft.excludeTags.includes(t))}
                selected={draft.includeTags}
                onChange={(includeTags) => updateDraft({ includeTags })}
              />
              <TagPicker
                label="Exclude"
                color="red"
                options={allTags.filter((t) => !draft.includeTags.includes(t))}
                selected={draft.excludeTags}
                onChange={(excludeTags) => updateDraft({ excludeTags })}
              />
            </div>
          </div>
        </div>

        {/* ── Footer ── */}
        <Flex gap="3" mt="5" justify="between" align="center">
          <Text size="1" color="gray">
            {filteredCount.toLocaleString()} / {totalCount.toLocaleString()}{" "}
            problems
          </Text>
          <Flex gap="2">
            <Button size="2" variant="soft" color="gray" onClick={handleReset}>
              Reset
            </Button>
            <Button
              size="2"
              variant="solid"
              color="indigo"
              onClick={applyFilters}
            >
              Apply
            </Button>
          </Flex>
        </Flex>
      </Dialog.Content>
    </Dialog.Root>
  );
}
