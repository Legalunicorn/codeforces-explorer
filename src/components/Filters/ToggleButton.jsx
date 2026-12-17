export default function ToggleButton({ isOn, onToggle, children }) {
  return (
    <button
      onClick={onToggle}
      aria-pressed={isOn}
      className={`rounded px-3 py-1.5 text-xs font-semibold ring-1 transition-all duration-100 ${
        isOn
          ? "bg-[#1a5c35] text-white ring-[#2d8a52]"
          : "bg-[#1e1e1e] text-[#777] ring-[#333] hover:text-white"
      }`}
    >
      {children}
    </button>
  );
}
