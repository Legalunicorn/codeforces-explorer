import { DropdownMenu, Text } from "@radix-ui/themes";
import { Cross2Icon, PlusIcon } from "@radix-ui/react-icons";

const CHIP_COLORS = {
  green: "bg-[#1a5c35] ring-[#2d8a52]",
  red: "bg-[#5c1a1a] ring-[#8a2d2d]",
};

// Shows only the selected tags; the rest are behind the "Add" menu.
export default function TagPicker({
  label,
  color,
  options,
  selected,
  onChange,
}) {
  function toggle(tag) {
    onChange(
      selected.includes(tag)
        ? selected.filter((t) => t !== tag)
        : [...selected, tag],
    );
  }

  return (
    <div className="flex items-start gap-2">
      <Text size="1" color="gray" className="w-12 shrink-0 py-1">
        {label}
      </Text>
      <div className="flex flex-wrap gap-1.5">
        {/* Comes first so the open menu stays put as tags are added. */}
        <DropdownMenu.Root>
          <DropdownMenu.Trigger>
            <button
              aria-label={`${label} tags`}
              className="flex items-center gap-1 rounded bg-gray-3 px-2 py-1 text-xs font-medium text-gray-11 ring-1 ring-gray-6 transition-colors hover:text-gray-12"
            >
              <PlusIcon width={10} height={10} />
              Add
            </button>
          </DropdownMenu.Trigger>
          <DropdownMenu.Content size="1" style={{ maxHeight: 280 }}>
            {options.map((tag) => (
              <DropdownMenu.CheckboxItem
                key={tag}
                checked={selected.includes(tag)}
                onCheckedChange={() => toggle(tag)}
                // Keep the menu open so several tags can be picked in one go.
                onSelect={(event) => event.preventDefault()}
              >
                {tag}
              </DropdownMenu.CheckboxItem>
            ))}
          </DropdownMenu.Content>
        </DropdownMenu.Root>

        {selected.map((tag) => (
          <button
            key={tag}
            onClick={() => toggle(tag)}
            aria-label={`Remove ${tag}`}
            className={`flex items-center gap-1 rounded px-2 py-1 text-xs font-medium text-white ring-1 transition-opacity hover:opacity-75 ${CHIP_COLORS[color]}`}
          >
            {tag}
            <Cross2Icon width={10} height={10} />
          </button>
        ))}
      </div>
    </div>
  );
}
