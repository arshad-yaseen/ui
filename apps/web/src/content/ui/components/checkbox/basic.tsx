import { Checkbox } from "@arshad/ui/components/checkbox";
import { Field } from "@arshad/ui/components/field";

export function Basic() {
  return (
    <Field.Root className="w-auto">
      <Field.Item>
        <Checkbox.Root defaultChecked>
          <Checkbox.Indicator />
        </Checkbox.Root>
        <Field.Label>Email me about new features</Field.Label>
      </Field.Item>
    </Field.Root>
  );
}
