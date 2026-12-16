import { Field } from "@arshad/ui/components/field";
import { Input } from "@arshad/ui/components/input";

export function Invalid() {
  return (
    <Field.Root invalid className="max-w-xs">
      <Field.Label>Website</Field.Label>
      <Input type="url" defaultValue="example" autoComplete="url" spellCheck={false} />
      <Field.Error match>Enter a full address, like https://example.com.</Field.Error>
    </Field.Root>
  );
}
