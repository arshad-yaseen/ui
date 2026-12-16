import { Field } from "@arshad/ui/components/field";
import { Select } from "@arshad/ui/components/select";

const countries = [
  { label: "India", value: "in" },
  { label: "Norway", value: "no" },
  { label: "Portugal", value: "pt" },
];

export function Invalid() {
  return (
    <Field.Root invalid className="max-w-3xs">
      <Select.Root items={countries}>
        <Select.Label>Country</Select.Label>
        <Select.Trigger>
          <Select.Value placeholder="Select a country" />
          <Select.Icon />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup>
              <Select.List>
                {countries.map((country) => (
                  <Select.Item key={country.value} value={country.value}>
                    <Select.ItemIndicator />
                    <Select.ItemText>{country.label}</Select.ItemText>
                  </Select.Item>
                ))}
              </Select.List>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
      <Field.Error match>Choose a country to see delivery costs.</Field.Error>
    </Field.Root>
  );
}
