import { Text } from "@radix-ui/themes";

/** A row of buttons where exactly one option is selected. */
export default function OptionButtons({ title, options, selected, onChange }) {
  return (
    <div>
      <Text size="2" weight="medium" className="mb-2 block">
        {title}
      </Text>
      <div className="flex flex-wrap gap-2">
        {options.map(({ value, label, color }) => (
          <button
            key={value}
            onClick={() => onChange(value)}
            aria-pressed={selected === value}
            className={`rounded px-3 py-1.5 text-xs font-semibold ring-1 transition-all duration-100 ${
              selected === value
                ? `text-white ${color}`
                : "bg-[#1e1e1e] text-[#777] ring-[#333] hover:text-white"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
