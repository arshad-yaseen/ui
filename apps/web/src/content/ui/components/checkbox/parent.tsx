"use client";

import { useState } from "react";
import { Checkbox } from "@arshad/ui/components/checkbox";
import { Field } from "@arshad/ui/components/field";

const permissions = [
  { label: "Read", value: "read" },
  { label: "Write", value: "write" },
  { label: "Delete", value: "delete" },
];

const allValues = permissions.map((permission) => permission.value);

export function Parent() {
  const [value, setValue] = useState(["read"]);

  return (
    <Field.Root className="w-auto">
      <Field.Label>Permissions</Field.Label>
      <Checkbox.Group value={value} onValueChange={setValue} allValues={allValues}>
        <Field.Item>
          <Checkbox.Root parent>
            <Checkbox.Indicator />
          </Checkbox.Root>
          <Field.Label className="font-normal">Full access</Field.Label>
        </Field.Item>
        {permissions.map((permission) => (
          <Field.Item key={permission.value} className="ps-6">
            <Checkbox.Root value={permission.value}>
              <Checkbox.Indicator />
            </Checkbox.Root>
            <Field.Label className="font-normal">{permission.label}</Field.Label>
          </Field.Item>
        ))}
      </Checkbox.Group>
    </Field.Root>
  );
}
