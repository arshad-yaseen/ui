import { Field } from "@arshad/ui/components/field";
import { Radio } from "@arshad/ui/components/radio";

const regions = [
  { label: "Frankfurt", value: "frankfurt" },
  { label: "Singapore, at capacity", value: "singapore", isFull: true },
  { label: "Virginia", value: "virginia" },
];

export function Disabled() {
  return (
    <Field.Root className="w-auto">
      <Field.Label>Region</Field.Label>
      <Radio.Group defaultValue="frankfurt">
        {regions.map((region) => (
          <Field.Item key={region.value} disabled={region.isFull}>
            <Radio.Root value={region.value}>
              <Radio.Indicator />
            </Radio.Root>
            <Field.Label className="font-normal">{region.label}</Field.Label>
          </Field.Item>
        ))}
      </Radio.Group>
    </Field.Root>
  );
}
