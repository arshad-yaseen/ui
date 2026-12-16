import { Field } from "@arshad/ui/components/field";
import { Textarea } from "@arshad/ui/components/textarea";

export function Disabled() {
  return (
    <Field.Root disabled className="max-w-xs">
      <Field.Label>Release notes</Field.Label>
      <Textarea rows={3} defaultValue="Exports now include archived projects." />
      <Field.Description>Published notes can’t be edited.</Field.Description>
    </Field.Root>
  );
}
