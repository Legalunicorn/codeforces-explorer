import { Text } from "@radix-ui/themes";

// value is a number, or null when the limit is not set.
export default function SolvedInput({ label, value, onChange }) {
  function handleChange(event) {
    const digits = event.target.value.replace(/\D/g, "").slice(0, 9);
    onChange(digits === "" ? null : Number(digits));
  }

  return (
    <label className="flex items-center gap-1.5">
      <Text size="1" color="gray" className="w-6 shrink-0">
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
