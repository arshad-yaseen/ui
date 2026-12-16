import { Field } from "@arshad/ui/components/field";
import { Switch } from "@arshad/ui/components/switch";

export function Disabled() {
  return (
    <div className="flex flex-col gap-3">
      <Field.Root disabled>
        <Field.Item>
          <Switch.Root>
            <Switch.Thumb />
          </Switch.Root>
          <Field.Label>Beta features</Field.Label>
        </Field.Item>
      </Field.Root>
      <Field.Root disabled>
        <Field.Item>
          <Switch.Root defaultChecked>
            <Switch.Thumb />
          </Switch.Root>
          <Field.Label>Automatic updates</Field.Label>
        </Field.Item>
      </Field.Root>
    </div>
  );
}
