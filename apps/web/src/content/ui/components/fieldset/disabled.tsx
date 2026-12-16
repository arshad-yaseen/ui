import { Field } from "@arshad/ui/components/field";
import { Fieldset } from "@arshad/ui/components/fieldset";
import { Input } from "@arshad/ui/components/input";

export function Disabled() {
  return (
    <Fieldset.Root disabled className="max-w-sm">
      <Fieldset.Legend>Billing</Fieldset.Legend>
      <Field.Root name="company">
        <Field.Label>Company</Field.Label>
        <Input defaultValue="Acme" />
      </Field.Root>
      <Field.Root name="country">
        <Field.Label>Country</Field.Label>
        <Input defaultValue="Norway" />
      </Field.Root>
    </Fieldset.Root>
  );
}
