"use client";

import { useState } from "react";
import { Button } from "@arshad/ui/components/button";
import { Field } from "@arshad/ui/components/field";
import { Form } from "@arshad/ui/components/form";
import { Input } from "@arshad/ui/components/input";
import { Textarea } from "@arshad/ui/components/textarea";

export function Basic() {
  const [isSaved, setIsSaved] = useState(false);

  return (
    <Form className="max-w-sm" onFormSubmit={() => setIsSaved(true)}>
      <div className="grid grid-cols-2 gap-4">
        <Field.Root name="firstName">
          <Field.Label>First name</Field.Label>
          <Input required autoComplete="given-name" />
          <Field.Error>Enter your first name.</Field.Error>
        </Field.Root>
        <Field.Root name="lastName">
          <Field.Label>Last name</Field.Label>
          <Input required autoComplete="family-name" />
          <Field.Error>Enter your last name.</Field.Error>
        </Field.Root>
      </div>
      <Field.Root name="email">
        <Field.Label>Email</Field.Label>
        <Input type="email" required autoComplete="email" />
        <Field.Error>Enter a full address, like jane@example.com.</Field.Error>
      </Field.Root>
      <Field.Root name="bio">
        <Field.Label>Bio</Field.Label>
        <Textarea />
        <Field.Description>Optional. Shown beside your name.</Field.Description>
      </Field.Root>
      <div className="flex justify-end gap-2">
        <Button type="reset" variant="plain">
          Reset
        </Button>
        <Button type="submit">{isSaved ? "Saved" : "Save profile"}</Button>
      </div>
    </Form>
  );
}
