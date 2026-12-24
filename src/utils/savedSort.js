const STORAGE_KEY = "cfe-problemset-sort";

// orderDir is the order of the whole list, used when no column is sorted.
const DEFAULT_SORT = { sortField: null, sortDir: "default", orderDir: "asc" };

export function loadSort() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return { ...DEFAULT_SORT, ...saved };
  } catch {
    return DEFAULT_SORT;
  }
}

export function saveSort(sort) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sort));
  } catch {}
}
