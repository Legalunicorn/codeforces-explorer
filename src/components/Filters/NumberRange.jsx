import { Text } from "@radix-ui/themes";

// value is a number, or null when the limit is not set.
function NumberInput({ label, value, onChange, maxDigits }) {
  function handleChange(event) {
    const digits = event.target.value.replace(/\D/g, "").slice(0, maxDigits);
    onChange(digits === "" ? null : Number(digits));
  }

  return (
    <label className="flex items-center gap-1.5">
      <Text size="1" color="gray" className="min-w-6 shrink-0">
        {label}
      </Text>
      <input
        className="w-20 rounded border border-[#43484e] bg-[#1a1a1a] px-2 py-1 text-center text-sm text-white outline-none transition-colors placeholder:text-[#555] focus:border-indigo-500"
        inputMode="numeric"
        placeholder="Any"
        value={value ?? ""}
        onChange={handleChange}
      />
    </label>
  );
}

// A titled pair of optional limits. Either end can be left empty.
export default function NumberRange({
  title,
  minLabel = "Min",
  maxLabel = "Max",
  min,
  max,
  onMinChange,
  onMaxChange,
  maxDigits = 9,
}) {
  return (
    <div>
      <Text size="2" weight="medium" className="mb-2 block">
        {title}
      </Text>
      <div className="flex flex-wrap items-center gap-3">
        <NumberInput
          label={minLabel}
          value={min}
          onChange={onMinChange}
          maxDigits={maxDigits}
        />
        <Text size="1" color="gray">
          —
        </Text>
        <NumberInput
          label={maxLabel}
          value={max}
          onChange={onMaxChange}
          maxDigits={maxDigits}
        />
      </div>
    </div>
  );
}
