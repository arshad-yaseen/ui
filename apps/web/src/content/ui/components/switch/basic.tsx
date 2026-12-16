import { Field } from "@arshad/ui/components/field";
import { Switch } from "@arshad/ui/components/switch";

export function Basic() {
  return (
    <Field.Root className="w-auto">
      <Field.Item>
        <Switch.Root defaultChecked>
          <Switch.Thumb />
        </Switch.Root>
        <Field.Label>Notifications</Field.Label>
      </Field.Item>
    </Field.Root>
  );
}
