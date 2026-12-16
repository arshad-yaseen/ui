import { Checkbox } from "@arshad/ui/components/checkbox";
import { Field } from "@arshad/ui/components/field";

export function Description() {
  return (
    <Field.Root className="max-w-xs">
      <Field.Item>
        <Checkbox.Root defaultChecked>
          <Checkbox.Indicator />
        </Checkbox.Root>
        <Field.Content>
          <Field.Label>Share usage data</Field.Label>
          <Field.Description>
            Anonymous counts only. We never see your files or messages.
          </Field.Description>
        </Field.Content>
      </Field.Item>
    </Field.Root>
  );
}
