import { Checkbox } from "@arshad/ui/components/checkbox";
import { Field } from "@arshad/ui/components/field";

export function Invalid() {
  return (
    <Field.Root invalid className="w-auto">
      <Field.Item>
        <Checkbox.Root>
          <Checkbox.Indicator />
        </Checkbox.Root>
        <Field.Label>I agree to the terms of service</Field.Label>
      </Field.Item>
      <Field.Error match>Agree to the terms to create your account.</Field.Error>
    </Field.Root>
  );
}
