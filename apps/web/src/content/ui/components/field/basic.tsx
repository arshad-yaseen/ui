import { Field } from "@arshad/ui/components/field";
import { Input } from "@arshad/ui/components/input";

export function Basic() {
  return (
    <Field.Root className="max-w-xs">
      <Field.Label>Billing email</Field.Label>
      <Input type="email" placeholder="jane@example.com" autoComplete="email" spellCheck={false} />
      <Field.Description>Receipts and invoices go here.</Field.Description>
    </Field.Root>
  );
}
