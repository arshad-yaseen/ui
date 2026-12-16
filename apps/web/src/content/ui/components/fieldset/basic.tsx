import { Field } from "@arshad/ui/components/field";
import { Fieldset } from "@arshad/ui/components/fieldset";
import { Input } from "@arshad/ui/components/input";

export function Basic() {
  return (
    <Fieldset.Root className="max-w-sm">
      <Fieldset.Legend className="text-base">Shipping address</Fieldset.Legend>
      <Field.Root name="name">
        <Field.Label>Full name</Field.Label>
        <Input autoComplete="shipping name" />
      </Field.Root>
      <Field.Root name="street">
        <Field.Label>Street address</Field.Label>
        <Input autoComplete="shipping street-address" />
      </Field.Root>
      <div className="grid grid-cols-[2fr_1fr] gap-4">
        <Field.Root name="city">
          <Field.Label>City</Field.Label>
          <Input autoComplete="shipping address-level2" />
        </Field.Root>
        <Field.Root name="postcode">
          <Field.Label>Postcode</Field.Label>
          <Input autoComplete="shipping postal-code" />
        </Field.Root>
      </div>
    </Fieldset.Root>
  );
}
