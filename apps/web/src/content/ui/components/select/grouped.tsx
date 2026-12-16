import { Fragment } from "react";
import { Field } from "@arshad/ui/components/field";
import { Select } from "@arshad/ui/components/select";

const regions = [
  {
    value: "Americas",
    items: [
      { label: "New York", value: "America/New_York" },
      { label: "São Paulo", value: "America/Sao_Paulo" },
      { label: "Vancouver", value: "America/Vancouver" },
    ],
  },
  {
    value: "Europe",
    items: [
      { label: "Lisbon", value: "Europe/Lisbon" },
      { label: "Berlin", value: "Europe/Berlin" },
    ],
  },
  {
    value: "Asia",
    items: [
      { label: "Kolkata", value: "Asia/Kolkata" },
      { label: "Tokyo", value: "Asia/Tokyo" },
    ],
  },
];

export function Grouped() {
  return (
    <Field.Root className="max-w-3xs">
      <Select.Root items={regions} defaultValue="Europe/Lisbon">
        <Select.Label>Time zone</Select.Label>
        <Select.Trigger>
          <Select.Value />
          <Select.Icon />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup>
              <Select.ScrollUpArrow />
              <Select.List>
                {regions.map((region, index) => (
                  <Fragment key={region.value}>
                    {index > 0 && <Select.Separator />}
                    <Select.Group>
                      <Select.GroupLabel>{region.value}</Select.GroupLabel>
                      {region.items.map((city) => (
                        <Select.Item key={city.value} value={city.value}>
                          <Select.ItemIndicator />
                          <Select.ItemText>{city.label}</Select.ItemText>
                        </Select.Item>
                      ))}
                    </Select.Group>
                  </Fragment>
                ))}
              </Select.List>
              <Select.ScrollDownArrow />
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    </Field.Root>
  );
}
