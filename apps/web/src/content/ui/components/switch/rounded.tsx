import { Field } from "@arshad/ui/components/field";
import { Switch } from "@arshad/ui/components/switch";

export function Rounded() {
  return (
    <Field.Root className="w-auto">
      <Field.Item>
        <Switch.Root defaultChecked className="rounded-full">
          <Switch.Thumb />
        </Switch.Root>
        <Field.Label>Sync over Wi-Fi only</Field.Label>
      </Field.Item>
    </Field.Root>
  );
}
