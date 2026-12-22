import { Text } from "@radix-ui/themes";
import { ALL_DIVISIONS, DIVISIONS } from "../../utils/divisions";
import ToggleButton from "./ToggleButton";

export default function DivisionPicker({ selected, onChange }) {
  function toggle(value) {
    onChange(
      ALL_DIVISIONS.filter(
        (division) => selected.includes(division) !== (division === value),
      ),
    );
  }

  return (
    <div>
      <Text size="2" weight="medium" className="mb-2 block">
        Division
      </Text>
      <div className="flex flex-wrap gap-2">
        {DIVISIONS.map(({ value, label }) => (
          <ToggleButton
            key={value}
            isOn={selected.includes(value)}
            onToggle={() => toggle(value)}
          >
            {label}
          </ToggleButton>
        ))}
      </div>
    </div>
  );
}
