import { Field } from "@arshad/ui/components/field";
import { Fieldset } from "@arshad/ui/components/fieldset";
import { Input } from "@arshad/ui/components/input";

export function Basic() {
  return (
    <Fieldset.Root className="max-w-sm">
      <Fieldset.Legend>Shipping address</Fieldset.Legend>
      <Field.Root name="street">
        <Field.Label>Street</Field.Label>
        <Input autoComplete="address-line1" />
      </Field.Root>
      <div className="grid grid-cols-[2fr_1fr] gap-4">
        <Field.Root name="city">
          <Field.Label>City</Field.Label>
          <Input autoComplete="address-level2" />
        </Field.Root>
        <Field.Root name="postcode">
          <Field.Label>Postcode</Field.Label>
          <Input autoComplete="postal-code" />
        </Field.Root>
      </div>
    </Fieldset.Root>
  );
}
