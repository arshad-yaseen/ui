import { Field } from "@arshad/ui/components/field";
import { Input } from "@arshad/ui/components/input";

export function Horizontal() {
  return (
    <Field.Root orientation="horizontal" className="max-w-md">
      <Field.Content>
        <Field.Label>Display name</Field.Label>
        <Field.Description>How teammates see you.</Field.Description>
      </Field.Content>
      <Input defaultValue="Jane Doe" autoComplete="name" className="flex-1 basis-52" />
    </Field.Root>
  );
}
