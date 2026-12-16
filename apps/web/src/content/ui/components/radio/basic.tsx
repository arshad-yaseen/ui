import { Field } from "@arshad/ui/components/field";
import { Radio } from "@arshad/ui/components/radio";

const visibilities = [
  { label: "Everyone", value: "everyone" },
  { label: "Teammates", value: "teammates" },
  { label: "Only me", value: "me" },
];

export function Basic() {
  return (
    <Field.Root className="w-auto">
      <Field.Label>Who can see this</Field.Label>
      <Radio.Group defaultValue="teammates">
        {visibilities.map((visibility) => (
          <Field.Item key={visibility.value}>
            <Radio.Root value={visibility.value}>
              <Radio.Indicator />
            </Radio.Root>
            <Field.Label className="font-normal">{visibility.label}</Field.Label>
          </Field.Item>
        ))}
      </Radio.Group>
    </Field.Root>
  );
}
