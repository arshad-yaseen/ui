"use client";

import { useState } from "react";
import { Checkbox } from "@arshad/ui/components/checkbox";
import { Field } from "@arshad/ui/components/field";
import { Fieldset } from "@arshad/ui/components/fieldset";
import { Input } from "@arshad/ui/components/input";

export function Disabled() {
  const [isSameAddress, setIsSameAddress] = useState(true);

  return (
    <div className="flex w-full max-w-sm flex-col gap-7">
      <Field.Root name="sameAddress">
        <Field.Item>
          <Checkbox.Root checked={isSameAddress} onCheckedChange={setIsSameAddress}>
            <Checkbox.Indicator />
          </Checkbox.Root>
          <Field.Label>Bill to my shipping address</Field.Label>
        </Field.Item>
      </Field.Root>
      <Fieldset.Root disabled={isSameAddress}>
        <Fieldset.Legend className="text-base">Billing address</Fieldset.Legend>
        <Field.Root name="street">
          <Field.Label>Street address</Field.Label>
          <Input autoComplete="billing street-address" />
        </Field.Root>
        <div className="grid grid-cols-[2fr_1fr] gap-4">
          <Field.Root name="city">
            <Field.Label>City</Field.Label>
            <Input autoComplete="billing address-level2" />
          </Field.Root>
          <Field.Root name="postcode">
            <Field.Label>Postcode</Field.Label>
            <Input autoComplete="billing postal-code" />
          </Field.Root>
        </div>
      </Fieldset.Root>
    </div>
  );
}
