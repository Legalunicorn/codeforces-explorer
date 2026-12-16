// src/pages/Problemset.jsx
import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchProblems,
  setFilters,
} from "../context/problemset/problemsetSlice";
import { useViewerProblems } from "../hooks/useViewerProblems";
import CenteredLoader from "../ui/CenteredLoader";
import ErrorPage from "./ErrorPage";
import Pagination from "../components/Pagination";
import FilterModal from "../components/FilterModal";
import ProblemTable from "../components/Problemset/ProblemTable";
import { Button } from "@radix-ui/themes";
import {
  clampPageNo,
  createProblemsetSearchParams,
  DEFAULT_PAGE_SIZE,
  readProblemsetUrlState,
} from "../utils/problemsetUrlState";
import { EyeNoneIcon, EyeOpenIcon } from "@radix-ui/react-icons";

export default function Problemset() {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.toString();
  const urlState = useMemo(
    () => readProblemsetUrlState(new URLSearchParams(search)),
    [search],
  );
  const skipUrlSync = useRef(false);
  const hasAppliedUrlState = useRef(false);
  const [isUrlHydrated, setIsUrlHydrated] = useState(false);
  const { problems, isLoading, errorMsg, filters } = useSelector(
    (store) => store.problemset,
  );
  const { isSolved } = useViewerProblems();
  const [maskRating, setMaskRating] = useState(false);
  const [maskTags, setMaskTags] = useState(true);

  useEffect(() => {
    dispatch(fetchProblems());
  }, [dispatch]);

  const [sortField, setSortField] = useState(urlState.sortField);
  const [sortDir, setSortDir] = useState(urlState.sortDir);
  const [orderDir, setOrderDir] = useState(urlState.orderDir);

  function setSort(field, dir) {
    setSortField(field);
    setSortDir(dir);
  }

  function setOrder(dir) {
    setOrderDir(dir);
    setSortField(null);
    setSortDir("default");
  }

  const filtered = useMemo(() => {
    return problems.filter((p) => {
      if (filters.hideUnrated && !p.rating) return false;
      if (p.rating) {
        if (p.rating < filters.minRating || p.rating > filters.maxRating)
          return false;
      }
      if (filters.tags !== null) {
        if (!p.tags.some((t) => filters.tags.includes(t))) return false;
      }
      if (filters.solveStatus === "solved" && !isSolved(p.contestId, p.index))
        return false;
      if (filters.solveStatus === "unsolved" && isSolved(p.contestId, p.index))
        return false;
      return true;
    });
  }, [problems, filters, isSolved]);

  const sorted = useMemo(() => {
    let list = [...filtered];
    if (sortField && sortDir !== "default") {
      list.sort((a, b) => {
        const av = a[sortField] ?? 0;
        const bv = b[sortField] ?? 0;
        return sortDir === "asc" ? av - bv : bv - av;
      });
    } else {
      if (orderDir === "desc") list.reverse();
    }
    return list;
  }, [filtered, sortField, sortDir, orderDir]);

  const [pageSize, setPageSize] = useState(
    urlState.pageSize || DEFAULT_PAGE_SIZE,
  );
  const [pageNo, setPageNo] = useState(urlState.pageNo);
  const page = useMemo(
    () => sorted.slice(pageNo * pageSize, pageNo * pageSize + pageSize),
    [sorted, pageNo, pageSize],
  );

  // Query parameters override local storage, so a copied URL always restores
  // the same shared view. When no filter parameters exist, the saved filters
  // remain the backwards-compatible fallback.
  useEffect(() => {
    if (hasAppliedUrlState.current) skipUrlSync.current = true;
    setSortField(urlState.sortField);
    setSortDir(urlState.sortDir);
    setOrderDir(urlState.orderDir);
    setPageSize(urlState.pageSize);
    setPageNo(urlState.pageNo);
    if (urlState.filters) dispatch(setFilters(urlState.filters));
    hasAppliedUrlState.current = true;
    setIsUrlHydrated(true);
  }, [dispatch, urlState]);

  // A shared URL can become out of range as Codeforces data changes. Clamp it
  // after the data arrives instead of showing an empty, invalid page.
  useEffect(() => {
    if (problems.length === 0) return;
    setPageNo((currentPageNo) =>
      clampPageNo(currentPageNo, sorted.length, pageSize),
    );
  }, [problems.length, sorted.length, pageSize]);

  useEffect(() => {
    if (!isUrlHydrated) return;
    if (skipUrlSync.current) {
      skipUrlSync.current = false;
      return;
    }

    const nextSearchParams = createProblemsetSearchParams({
      pageNo,
      pageSize,
      sortField,
      sortDir,
      orderDir,
      filters,
    });
    if (nextSearchParams.toString() !== search) {
      setSearchParams(nextSearchParams, { replace: true });
    }
  }, [
    filters,
    isUrlHydrated,
    orderDir,
    pageNo,
    pageSize,
    search,
    setSearchParams,
    sortDir,
    sortField,
  ]);

  if (isLoading) return <CenteredLoader />;
  if (errorMsg) return <ErrorPage text={errorMsg} />;

  return (
    <div className="mt-6 sm:mx-4 lg:mx-14">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-3">
          <FilterModal
            filteredCount={filtered.length}
            totalCount={problems.length}
          />

          <Button
            size="1"
            variant={maskRating ? "solid" : "soft"}
            color={maskRating ? "amber" : "gray"}
            onClick={() => setMaskRating((v) => !v)}
          >
            {maskRating ? (
              <EyeNoneIcon width={13} height={13} />
            ) : (
              <EyeOpenIcon width={13} height={13} />
            )}
            {maskRating ? "Ratings hidden" : "Hide ratings"}
          </Button>

          <Button
            size="1"
            variant={maskTags ? "solid" : "soft"}
            color={maskTags ? "indigo" : "gray"}
            onClick={() => setMaskTags((v) => !v)}
          >
            {maskTags ? (
              <EyeNoneIcon width={13} height={13} />
            ) : (
              <EyeOpenIcon width={13} height={13} />
            )}
            {maskTags ? "Tags hidden" : "Hide tags"}
          </Button>

          <span className="text-xs text-[#666]">
            {filtered.length.toLocaleString()} problems
          </span>
        </div>
        <Pagination
          arraySize={sorted.length}
          pageSize={pageSize}
          setPageSize={setPageSize}
          pageNo={pageNo}
          setPageNo={setPageNo}
          position="relative"
        />
      </div>

      <ProblemTable
        problems={page}
        firstRowNumber={pageNo * pageSize + 1}
        isSolved={isSolved}
        sortField={sortField}
        sortDir={sortDir}
        onSort={setSort}
        onOrder={setOrder}
        maskRating={maskRating}
        maskTags={maskTags}
      />
    </div>
  );
}
