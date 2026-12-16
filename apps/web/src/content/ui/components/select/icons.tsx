import { Icon } from "@arshad/ui/components/icon";
import { Field } from "@arshad/ui/components/field";
import { Select } from "@arshad/ui/components/select";

const appearances = [
  {
    value: "system",
    label: (
      <>
        <Icon name="Monitor" />
        System
      </>
    ),
  },
  {
    value: "light",
    label: (
      <>
        <Icon name="Sun" />
        Light
      </>
    ),
  },
  {
    value: "dark",
    label: (
      <>
        <Icon name="Moon" />
        Dark
      </>
    ),
  },
];

export function Icons() {
  return (
    <Field.Root className="max-w-3xs">
      <Select.Root items={appearances} defaultValue="system">
        <Select.Label>Theme</Select.Label>
        <Select.Trigger>
          <Select.Value />
          <Select.Icon />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup>
              <Select.List>
                {appearances.map((appearance) => (
                  <Select.Item key={appearance.value} value={appearance.value}>
                    <Select.ItemIndicator />
                    <Select.ItemText>{appearance.label}</Select.ItemText>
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
