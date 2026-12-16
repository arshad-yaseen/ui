"use client";

import { Field } from "@arshad/ui/components/field";
import { Select } from "@arshad/ui/components/select";

const languages = [
  { label: "English", value: "en" },
  { label: "French", value: "fr" },
  { label: "German", value: "de" },
  { label: "Japanese", value: "ja" },
  { label: "Portuguese", value: "pt" },
];

function renderValue(value: string[]) {
  if (value.length === 0) {
    return "Select languages";
  }
  if (value.length === 1) {
    return languages.find((language) => language.value === value[0])?.label;
  }
  return `${value.length} languages`;
}

export function Multiple() {
  return (
    <Field.Root className="max-w-3xs">
      <Select.Root items={languages} multiple defaultValue={["en", "pt"]}>
        <Select.Label>Languages you speak</Select.Label>
        <Select.Trigger>
          <Select.Value>{renderValue}</Select.Value>
          <Select.Icon />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner alignItemWithTrigger={false}>
            <Select.Popup>
              <Select.List>
                {languages.map((language) => (
                  <Select.Item key={language.value} value={language.value}>
                    <Select.ItemIndicator />
                    <Select.ItemText>{language.label}</Select.ItemText>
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
