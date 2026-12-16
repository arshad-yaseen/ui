import { Field } from "@arshad/ui/components/field";
import { Checkbox } from "@arshad/ui/components/checkbox";

const sizes = [
  { label: "Small", value: "sm" },
  { label: "Medium", value: "md" },
  { label: "Large", value: "lg" },
] as const;

export function Sizes() {
  return (
    <div className="flex flex-wrap gap-x-7 gap-y-3">
      {sizes.map((size) => (
        <Field.Root key={size.value} className="w-auto">
          <Field.Item>
            <Checkbox.Root size={size.value} defaultChecked>
              <Checkbox.Indicator />
            </Checkbox.Root>
            <Field.Label className="font-normal">{size.label}</Field.Label>
          </Field.Item>
        </Field.Root>
      ))}
    </div>
  );
}
