import { MagnifyingGlassIcon } from "@radix-ui/react-icons";
import { Code, TextField } from "@radix-ui/themes";
import { useEffect, useMemo, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import { useNavigate, useParams } from "react-router-dom";
import { fetchProblems } from "../context/problemset/problemsetSlice";
import { searchProblems } from "../utils/problemSearch";
import { problemUrl } from "../utils/problemUrl";
import ProblemSuggestions from "./ProblemSuggestions";

export default function SearchBar() {
  function extractIdAndIndex(url) {
    const regex = /(\d+|[A-Za-z]\d+).*\/([A-Za-z]\d*)$/;
    const match = url.match(regex);
    if (match) {
      return { number: match[1], index: match[2].toUpperCase() };
    }
    return null;
  }

  const x = useParams();
  const [searchText, setSearchText] = useState("");
  const inputRef = useRef(null);
  const navigate = useNavigate();

  const dispatch = useDispatch();
  const problems = useSelector((store) => store.problemset.problems);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const suggestions = useMemo(
    () => (isOpen ? searchProblems(problems, searchText) : []),
    [isOpen, problems, searchText],
  );

  // Sync the search bar text with the current route params.
  // Only runs when the route actually changes, never triggers navigation.
  useEffect(() => {
    if (x.id) setSearchText(x.id);
    else if (x.contest && x.index) setSearchText(`${x.contest}/${x.index}`);
    else setSearchText("");
  }, [x.contest, x.id, x.index]);

  const handleSearchChange = (event) => {
    const text = event.target.value;
    setSearchText(text);
    setIsOpen(true);
    // Handles have no spaces, so text with one can only be a problem name.
    setActiveIndex(/\s/.test(text.trim()) ? 0 : -1);
  };

  function moveActive(step) {
    const last = suggestions.length - 1;
    setActiveIndex((index) => Math.max(-1, Math.min(last, index + step)));
  }

  function handleKeyDown(event) {
    if (event.key === "Enter") {
      const problem = suggestions[activeIndex];
      setIsOpen(false);
      if (problem) window.open(problemUrl(problem), "_blank", "noreferrer");
      else handleSearchText(searchText);
    } else if (event.key === "Escape") {
      setIsOpen(false);
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      if (suggestions.length === 0) return;
      event.preventDefault();
      moveActive(event.key === "ArrowDown" ? 1 : -1);
    }
  }

  function handleSearchText(text) {
    const trimmed = text.trim();
    if (trimmed === "") {
      toast.error("Invalid search query", {
        icon: <MagnifyingGlassIcon height="16" width="16" color="#ffffff" />,
        description: "Please enter a valid search query",
      });
      return;
    }

    if (trimmed.indexOf("/") === -1) {
      // Username search
      // If we're already on this user's page, force a refresh; otherwise navigate.
      const onSamePage = window.location.pathname === `/user/${trimmed}`;
      if (onSamePage) {
        navigate(0);
      } else {
        navigate(`/user/${trimmed}`);
      }
    } else {
      // Problem search
      const problem = extractIdAndIndex(trimmed);
      if (problem === null) {
        toast.error("Invalid search query", {
          icon: <MagnifyingGlassIcon height="16" width="16" color="#ffffff" />,
          description: "Please enter a valid search query",
        });
        return;
      }

      const target = `/problem/${problem.number}/${problem.index}`;
      const onSamePage = window.location.pathname === target;
      if (onSamePage) {
        navigate(0);
      } else {
        navigate(target);
      }
    }
  }

  useEffect(() => {
    const handleKeyPress = (event) => {
      if (event.ctrlKey && event.key === "k") {
        event.preventDefault();
        inputRef.current.select();
        inputRef.current.focus();
      }
    };

    document.addEventListener("keydown", handleKeyPress);

    return () => {
      document.removeEventListener("keydown", handleKeyPress);
    };
  }, []);

  return (
    <div className="relative">
      <TextField.Root
        placeholder={"Search for a user / problem"}
        onInput={handleSearchChange}
        onKeyDown={handleKeyDown}
        onFocus={() => dispatch(fetchProblems())}
        onBlur={() => setIsOpen(false)}
        ref={inputRef}
        type="text"
        value={searchText}
      >
        <TextField.Slot>
          <MagnifyingGlassIcon height="16" width="16" />
        </TextField.Slot>
        <TextField.Slot
          className="transition-all duration-100 ease-in-out hover:cursor-pointer hover:bg-[#5a5e6750]"
          onClick={() => handleSearchText(searchText)}
        >
          <Code size={"1"} color="gray" variant="outline">
            ctrl
          </Code>
          <Code size={"1"} color="gray" variant="outline">
            k
          </Code>
        </TextField.Slot>
      </TextField.Root>
      <ProblemSuggestions
        problems={suggestions}
        activeIndex={activeIndex}
        onSelect={() => setIsOpen(false)}
      />
    </div>
  );
}
