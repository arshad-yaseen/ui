import { Field } from "@arshad/ui/components/field";
import { Textarea } from "@arshad/ui/components/textarea";

export function Invalid() {
  return (
    <Field.Root invalid className="max-w-xs">
      <Field.Label>What went wrong?</Field.Label>
      <Textarea rows={3} defaultValue="It broke." />
      <Field.Error match>Add some detail, at least 20 characters.</Field.Error>
    </Field.Root>
  );
}
