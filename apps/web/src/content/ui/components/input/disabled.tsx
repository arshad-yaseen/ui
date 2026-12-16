import { Field } from "@arshad/ui/components/field";
import { Input } from "@arshad/ui/components/input";

export function Disabled() {
  return (
    <Field.Root disabled className="max-w-xs">
      <Field.Label>Email</Field.Label>
      <Input type="email" defaultValue="jane@example.com" />
      <Field.Description>Managed by your organization.</Field.Description>
    </Field.Root>
  );
}
