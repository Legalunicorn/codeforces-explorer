// src/components/TabSubmissions.jsx
import { Box, Tabs, Text, Button } from "@radix-ui/themes";
import TableSubmissions from "./TableSubmissions";
import { useSelector } from "react-redux";
import Profile from "./Profile/Profile";
import { useHideRatings } from "../hooks/useHiddenColumns";
import { useViewerProblems } from "../hooks/useViewerProblems";
import { useCallback, useEffect, useMemo } from "react";
import { EyeNoneIcon, EyeOpenIcon } from "@radix-ui/react-icons";
import FilterModal from "./Filters/FilterModal";
import { useDispatch } from "react-redux";
import { fetchProblems } from "../context/problemset/problemsetSlice";
import { matchesFilters } from "../utils/problemFilters";

export default function TabSubmissions() {
  const dispatch = useDispatch();
  const { problemsSolved, correctSubmissions, skippedSubmissions } =
    useSelector((store) => store.user);
  const { filters, problems } = useSelector((store) => store.problemset);
  const { isSolved } = useViewerProblems();
  const [maskRating, toggleMaskRating] = useHideRatings();

  useEffect(() => { dispatch(fetchProblems()); }, [dispatch]);

  // Submissions carry no solve count, so look it up in the problemset.
  const solvedCounts = useMemo(
    () =>
      new Map(problems.map((p) => [`${p.contestId}-${p.index}`, p.solvedCount])),
    [problems],
  );

  const applyFilters = useCallback(
    (submissions) =>
      submissions.filter((it) => {
        const solvedCount = solvedCounts.get(`${it.contestId}-${it.index}`);
        return matchesFilters({ ...it, solvedCount }, filters, isSolved);
      }),
    [solvedCounts, filters, isSolved],
  );

  const filteredSolved = useMemo(
    () => applyFilters(problemsSolved),
    [applyFilters, problemsSolved],
  );
  const filteredCorrect = useMemo(
    () => applyFilters(correctSubmissions),
    [applyFilters, correctSubmissions],
  );
  const filteredSkipped = useMemo(
    () => applyFilters(skippedSubmissions),
    [applyFilters, skippedSubmissions],
  );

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
            <TableSubmissions data={filteredSolved}   isSolved={isSolved} maskRating={maskRating} />
          </Tabs.Content>
          <Tabs.Content value="correct">
            <TableSubmissions data={filteredCorrect}  isSolved={isSolved} maskRating={maskRating} />
          </Tabs.Content>
          <Tabs.Content value="skipped">
            <Text size="2">
              <TableSubmissions data={filteredSkipped} isSolved={isSolved} maskRating={maskRating} />
            </Text>
          </Tabs.Content>
        </Box>
      </Tabs.Root>
    </div>
  );
}