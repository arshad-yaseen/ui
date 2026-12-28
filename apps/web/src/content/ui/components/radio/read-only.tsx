import { Field } from "@arshad/ui/components/field";
import { Radio } from "@arshad/ui/components/radio";

const cycles = [
  { label: "Monthly", value: "monthly" },
  { label: "Yearly", value: "yearly" },
];

export function ReadOnly() {
  return (
    <Field.Root className="w-auto">
      <Field.Label>Billing cycle</Field.Label>
      <Radio.Group readOnly defaultValue="yearly">
        {cycles.map((cycle) => (
          <Field.Item key={cycle.value}>
            <Radio.Root value={cycle.value}>
              <Radio.Indicator />
            </Radio.Root>
            <Field.Label className="font-normal">{cycle.label}</Field.Label>
          </Field.Item>
        ))}
      </Radio.Group>
    </Field.Root>
  );
}
