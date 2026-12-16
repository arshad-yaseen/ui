import { Field } from "@arshad/ui/components/field";
import { Select } from "@arshad/ui/components/select";

const fonts = [
  { label: "Inter", value: "inter" },
  { label: "JetBrains Mono", value: "jetbrains-mono" },
  { label: "Libre Baskerville", value: "libre-baskerville" },
];

export function Basic() {
  return (
    <Field.Root className="max-w-3xs">
      <Select.Root items={fonts}>
        <Select.Label>Font</Select.Label>
        <Select.Trigger>
          <Select.Value placeholder="Select a font" />
          <Select.Icon />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup>
              <Select.List>
                {fonts.map((font) => (
                  <Select.Item key={font.value} value={font.value}>
                    <Select.ItemIndicator />
                    <Select.ItemText>{font.label}</Select.ItemText>
                  </Select.Item>
                ))}
              </Select.List>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    </Field.Root>
  );
}
