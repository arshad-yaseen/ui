import { Field } from "@arshad/ui/components/field";
import { Switch } from "@arshad/ui/components/switch";

export function Invalid() {
  return (
    <Field.Root invalid className="w-auto">
      <Field.Item>
        <Switch.Root>
          <Switch.Thumb />
        </Switch.Root>
        <Field.Label>Two-step sign-in</Field.Label>
      </Field.Item>
      <Field.Error match>Turn this on to join the workspace.</Field.Error>
    </Field.Root>
  );
}
