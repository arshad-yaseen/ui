import { Field } from "@arshad/ui/components/field";
import { Input } from "@arshad/ui/components/input";

export function Disabled() {
  return (
    <Field.Root disabled className="max-w-xs">
      <Field.Label>Workspace name</Field.Label>
      <Input defaultValue="Acme" />
      <Field.Description>Only an owner can rename it.</Field.Description>
    </Field.Root>
  );
}
