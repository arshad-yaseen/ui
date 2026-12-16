import { Field } from "@arshad/ui/components/field";
import { Input } from "@arshad/ui/components/input";

export function Invalid() {
  return (
    <Field.Root invalid className="max-w-xs">
      <Field.Label>Billing email</Field.Label>
      <Input type="email" defaultValue="jane@" autoComplete="email" spellCheck={false} />
      <Field.Error match>Enter a full address, like jane@example.com.</Field.Error>
    </Field.Root>
  );
}
