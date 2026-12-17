import { useState } from "react";

function load(storageKey, defaultValue) {
  try {
    const saved = localStorage.getItem(storageKey);
    return saved === null ? defaultValue : saved === "true";
  } catch {
    return defaultValue;
  }
}

function save(storageKey, value) {
  try {
    localStorage.setItem(storageKey, String(value));
  } catch {}
}

/** An on/off setting that survives reloads. Returns [isOn, toggle]. */
function useSavedToggle(storageKey, defaultValue) {
  const [isOn, setIsOn] = useState(() => load(storageKey, defaultValue));

  function toggle() {
    setIsOn(!isOn);
    save(storageKey, !isOn);
  }

  return [isOn, toggle];
}

export function useHideRatings() {
  return useSavedToggle("cfe-hide-ratings", false);
}

export function useHideTags() {
  return useSavedToggle("cfe-hide-tags", true);
}
