// src/components/TabSubmissions.jsx
import { Box, Tabs, Text, Button } from "@radix-ui/themes";
import TableSubmissions from "./TableSubmissions";
import { useSelector } from "react-redux";
import Profile from "./Profile/Profile";
import { useHideRatings } from "../hooks/useHiddenColumns";
import { useMarkedProblems, useStarredFilter } from "../hooks/useMarkedProblems";
import { useViewerProblems } from "../hooks/useViewerProblems";
import { useCallback, useEffect, useMemo } from "react";
import { EyeNoneIcon, EyeOpenIcon } from "@radix-ui/react-icons";
import FilterModal from "./Filters/FilterModal";
import { useDispatch } from "react-redux";
import { fetchProblems } from "../context/problemset/problemsetSlice";
import { contestYear } from "../utils/contests";
import { createDivisionLookup } from "../utils/divisions";
import { matchesFilters } from "../utils/problemFilters";
import { problemKey } from "../utils/problemLookup";

export default function TabSubmissions() {
  const dispatch = useDispatch();
  const { problemsSolved, correctSubmissions, skippedSubmissions } =
    useSelector((store) => store.user);
  const { filters, problems, contestNames, contestStartTimes } = useSelector(
    (store) => store.problemset,
  );
  const { isSolved, getSolveStatus } = useViewerProblems();
  const [, toggleMarked, isMarked] = useMarkedProblems();
  const [maskRating, toggleMaskRating] = useHideRatings();

  useEffect(() => { dispatch(fetchProblems()); }, [dispatch]);

  const solvedCounts = useMemo(
    () => new Map(problems.map((p) => [problemKey(p), p.solvedCount])),
    [problems],
  );

  const divisionsOf = useMemo(
    () => createDivisionLookup(contestNames, contestStartTimes),
    [contestNames, contestStartTimes],
  );

  // Submissions only carry part of the problem, so fill in what filters need.
  const applyFilters = useCallback(
    (submissions) =>
      submissions
        .map((it) => ({
          ...it,
          name: it.problem,
          solvedCount: solvedCounts.get(problemKey(it)),
          contestYear: contestYear(contestStartTimes[it.contestId]),
          divisions: divisionsOf(it),
        }))
        .filter((it) => matchesFilters(it, filters, getSolveStatus)),
    [solvedCounts, contestStartTimes, divisionsOf, filters, getSolveStatus],
  );

  const { starredOnly } = filters;
  const filteredSolved = useStarredFilter(
    useMemo(() => applyFilters(problemsSolved), [applyFilters, problemsSolved]),
    starredOnly,
    isMarked,
  );
  const filteredCorrect = useStarredFilter(
    useMemo(
      () => applyFilters(correctSubmissions),
      [applyFilters, correctSubmissions],
    ),
    starredOnly,
    isMarked,
  );
  const filteredSkipped = useStarredFilter(
    useMemo(
      () => applyFilters(skippedSubmissions),
      [applyFilters, skippedSubmissions],
    ),
    starredOnly,
    isMarked,
  );

  const tableProps = {
    isSolved,
    isMarked,
    onToggleMarked: toggleMarked,
    maskRating,
  };

  return (
    <div>
      <div className="mb-3 flex items-center gap-3 flex-wrap">
        <FilterModal filteredCount={filteredSolved.length} totalCount={problemsSolved.length} />
        <Button
          size="1"
          variant={maskRating ? "solid" : "soft"}
          color={maskRating ? "amber" : "gray"}
          onClick={toggleMaskRating}
        >
          {maskRating ? <EyeNoneIcon width={13} height={13} /> : <EyeOpenIcon width={13} height={13} />}
          {maskRating ? "Ratings hidden" : "Hide ratings"}
        </Button>
      </div>

      <Tabs.Root defaultValue="psolved">
        <Tabs.List>
          <Tabs.Trigger value="profile">Profile</Tabs.Trigger>
          <Tabs.Trigger value="psolved">Problems Solved</Tabs.Trigger>
          <Tabs.Trigger value="correct">Correct Submissions</Tabs.Trigger>
          <Tabs.Trigger value="skipped">Skipped Submissions</Tabs.Trigger>
        </Tabs.List>

        <Box pt="3">
          <Tabs.Content value="profile">
            <Profile />
          </Tabs.Content>
          <Tabs.Content value="psolved">
            <TableSubmissions data={filteredSolved} {...tableProps} />
          </Tabs.Content>
          <Tabs.Content value="correct">
            <TableSubmissions data={filteredCorrect} {...tableProps} />
          </Tabs.Content>
          <Tabs.Content value="skipped">
            <Text size="2">
              <TableSubmissions data={filteredSkipped} {...tableProps} />
            </Text>
          </Tabs.Content>
        </Box>
      </Tabs.Root>
    </div>
  );
}