import { Field } from "@arshad/ui/components/field";
import { Radio } from "@arshad/ui/components/radio";

const methods = [
  { label: "Standard", value: "standard", description: "Arrives in 4 to 6 days", price: "Free" },
  { label: "Express", value: "express", description: "Arrives in 2 days", price: "$9" },
  { label: "Next day", value: "next-day", description: "Order before 2 PM", price: "$19" },
];

export function Descriptions() {
  return (
    <Field.Root className="max-w-xs">
      <Field.Label>Delivery</Field.Label>
      <Radio.Group defaultValue="express" className="gap-4">
        {methods.map((method) => (
          <Field.Item key={method.value}>
            <Radio.Root value={method.value}>
              <Radio.Indicator />
            </Radio.Root>
            <Field.Content className="flex-1">
              <Field.Label className="flex justify-between gap-4 font-normal">
                {method.label}
                <span className="tabular-nums">{method.price}</span>
              </Field.Label>
              <Field.Description>{method.description}</Field.Description>
            </Field.Content>
          </Field.Item>
        ))}
      </Radio.Group>
    </Field.Root>
  );
}
