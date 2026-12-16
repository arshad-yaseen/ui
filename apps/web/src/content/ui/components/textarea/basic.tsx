import { Field } from "@arshad/ui/components/field";
import { Textarea } from "@arshad/ui/components/textarea";

export function Basic() {
  return (
    <Field.Root className="max-w-xs">
      <Field.Label>Feedback</Field.Label>
      <Textarea rows={3} placeholder="What could we do better?" />
    </Field.Root>
  );
}
