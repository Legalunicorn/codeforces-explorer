import { Button, DropdownMenu } from "@radix-ui/themes";
import {
  ArrowDownIcon,
  ArrowUpIcon,
  BarChartIcon,
} from "@radix-ui/react-icons";

// activeDir is "asc" / "desc" when this column is the one being sorted.
export default function SortMenu({ label, activeDir, onSelect }) {
  return (
    <DropdownMenu.Root modal={false}>
      <DropdownMenu.Trigger>
        <Button size="1" variant="soft" color="gray">
          {label}
          {activeDir === "asc" && <ArrowUpIcon className="ml-1 inline" />}
          {activeDir === "desc" && <ArrowDownIcon className="ml-1 inline" />}
          <DropdownMenu.TriggerIcon />
        </Button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content size="1">
        <DropdownMenu.Item
          shortcut={<BarChartIcon />}
          onClick={() => onSelect("default")}
        >
          Default
        </DropdownMenu.Item>
        <DropdownMenu.Item
          shortcut={<ArrowUpIcon />}
          onClick={() => onSelect("asc")}
        >
          Ascending
        </DropdownMenu.Item>
        <DropdownMenu.Item
          shortcut={<ArrowDownIcon />}
          onClick={() => onSelect("desc")}
        >
          Descending
        </DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
