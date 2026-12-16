import { Field } from "@arshad/ui/components/field";
import { Select } from "@arshad/ui/components/select";

const regions = [
  { label: "Frankfurt", value: "frankfurt" },
  { label: "Singapore", value: "singapore" },
  { label: "Virginia", value: "virginia" },
];

export function Disabled() {
  return (
    <Field.Root disabled className="max-w-3xs">
      <Select.Root items={regions} defaultValue="frankfurt">
        <Select.Label>Region</Select.Label>
        <Select.Trigger>
          <Select.Value />
          <Select.Icon />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup>
              <Select.List>
                {regions.map((region) => (
                  <Select.Item key={region.value} value={region.value}>
                    <Select.ItemIndicator />
                    <Select.ItemText>{region.label}</Select.ItemText>
                  </Select.Item>
                ))}
              </Select.List>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
      <Field.Description>Set when the project was created.</Field.Description>
    </Field.Root>
  );
}
