import { Field } from "@arshad/ui/components/field";
import { Radio } from "@arshad/ui/components/radio";

const plans = [
  {
    label: "Hobby",
    value: "hobby",
    description: "One project, for trying things out.",
  },
  {
    label: "Pro",
    value: "pro",
    description: "Unlimited projects, and previews for every branch.",
  },
  {
    label: "Team",
    value: "team",
    description: "Everything in Pro, with shared billing and roles.",
  },
];

export function Descriptions() {
  return (
    <Field.Root className="max-w-sm">
      <Field.Label className="sr-only">Plan</Field.Label>
      <Radio.Group defaultValue="pro" className="gap-4">
        {plans.map((plan) => (
          <Field.Item key={plan.value}>
            <Radio.Root value={plan.value}>
              <Radio.Indicator />
            </Radio.Root>
            <Field.Content>
              <Field.Label>{plan.label}</Field.Label>
              <Field.Description>{plan.description}</Field.Description>
            </Field.Content>
          </Field.Item>
        ))}
      </Radio.Group>
    </Field.Root>
  );
}
