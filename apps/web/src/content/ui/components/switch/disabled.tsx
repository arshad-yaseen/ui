import { Field } from "@arshad/ui/components/field";
import { Switch } from "@arshad/ui/components/switch";

export function Disabled() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <Field.Root disabled orientation="horizontal">
        <Field.Content>
          <Field.Label>Automatic updates</Field.Label>
          <Field.Description>Managed by your organization.</Field.Description>
        </Field.Content>
        <Switch.Root defaultChecked>
          <Switch.Thumb />
        </Switch.Root>
      </Field.Root>
      <Field.Root disabled orientation="horizontal">
        <Field.Content>
          <Field.Label>Custom domain</Field.Label>
          <Field.Description>Available on the Pro plan.</Field.Description>
        </Field.Content>
        <Switch.Root>
          <Switch.Thumb />
        </Switch.Root>
      </Field.Root>
    </div>
  );
}
