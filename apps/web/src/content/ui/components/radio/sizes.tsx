import { Field } from "@arshad/ui/components/field";
import { Radio } from "@arshad/ui/components/radio";

const sizes = [
  { label: "Small", value: "sm" },
  { label: "Medium", value: "md" },
  { label: "Large", value: "lg" },
] as const;

export function Sizes() {
  return (
    <Field.Root className="w-auto">
      <Radio.Group defaultValue="md" aria-label="Size" className="flex-row flex-wrap gap-x-7">
        {sizes.map((size) => (
          <Field.Item key={size.value}>
            <Radio.Root size={size.value} value={size.value}>
              <Radio.Indicator />
            </Radio.Root>
            <Field.Label className="font-normal">{size.label}</Field.Label>
          </Field.Item>
        ))}
      </Radio.Group>
    </Field.Root>
  );
}
