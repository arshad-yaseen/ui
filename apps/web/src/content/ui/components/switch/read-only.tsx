import { Field } from "@arshad/ui/components/field";
import { Switch } from "@arshad/ui/components/switch";

export function ReadOnly() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <Field.Root orientation="horizontal">
        <Field.Content>
          <Field.Label>Two-step sign-in</Field.Label>
          <Field.Description>Required by your organization.</Field.Description>
        </Field.Content>
        <Switch.Root readOnly defaultChecked>
          <Switch.Thumb />
        </Switch.Root>
      </Field.Root>
      <Field.Root orientation="horizontal">
        <Field.Content>
          <Field.Label>Guest access</Field.Label>
          <Field.Description>Turned off by your organization.</Field.Description>
        </Field.Content>
        <Switch.Root readOnly>
          <Switch.Thumb />
        </Switch.Root>
      </Field.Root>
    </div>
  );
}
