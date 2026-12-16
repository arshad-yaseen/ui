import { Field } from "@arshad/ui/components/field";
import { Input } from "@arshad/ui/components/input";

export function Basic() {
  return (
    <Field.Root className="max-w-xs">
      <Field.Label>Name</Field.Label>
      <Input placeholder="Jane Doe…" autoComplete="name" />
      <Field.Description>Visible on your profile.</Field.Description>
    </Field.Root>
  );
}
