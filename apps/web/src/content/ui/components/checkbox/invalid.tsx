import { Checkbox } from "@arshad/ui/components/checkbox";
import { Field } from "@arshad/ui/components/field";

export function Invalid() {
  return (
    <Field.Root invalid className="w-auto">
      <Field.Item>
        <Checkbox.Root>
          <Checkbox.Indicator />
        </Checkbox.Root>
        <Field.Label>I have read the terms</Field.Label>
      </Field.Item>
      <Field.Error match>Tick the box to create your account.</Field.Error>
    </Field.Root>
  );
}
