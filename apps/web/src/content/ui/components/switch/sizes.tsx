import { Field } from "@arshad/ui/components/field";
import { Switch } from "@arshad/ui/components/switch";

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
            <Switch.Root size={size.value} defaultChecked>
              <Switch.Thumb />
            </Switch.Root>
            <Field.Label className="font-normal">{size.label}</Field.Label>
          </Field.Item>
        </Field.Root>
      ))}
    </div>
  );
}
