import { Field } from "@arshad/ui/components/field";
import { Radio } from "@arshad/ui/components/radio";

const sizes = [
  { label: "Small", value: "small" },
  { label: "Medium", value: "medium" },
  { label: "Large", value: "large" },
];

export function Invalid() {
  return (
    <Field.Root invalid className="w-auto">
      <Field.Label>Shirt size</Field.Label>
      <Radio.Group>
        {sizes.map((size) => (
          <Field.Item key={size.value}>
            <Radio.Root value={size.value}>
              <Radio.Indicator />
            </Radio.Root>
            <Field.Label className="font-normal">{size.label}</Field.Label>
          </Field.Item>
        ))}
      </Radio.Group>
      <Field.Error match>Choose a size to continue.</Field.Error>
    </Field.Root>
  );
}
