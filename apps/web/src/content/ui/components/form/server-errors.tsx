"use client";

import { useState } from "react";
import { Button } from "@arshad/ui/components/button";
import { Field } from "@arshad/ui/components/field";
import { Form, type FormProps } from "@arshad/ui/components/form";
import { Input } from "@arshad/ui/components/input";

export function ServerErrors() {
  const [errors, setErrors] = useState<FormProps["errors"]>();

  return (
    <Form
      className="max-w-xs"
      errors={errors}
      onFormSubmit={({ username }) => setErrors({ username: `${username} is taken. Try another.` })}
    >
      <Field.Root name="username">
        <Field.Label>Username</Field.Label>
        <Input required defaultValue="jane" autoComplete="username" spellCheck={false} />
        <Field.Error />
      </Field.Root>
      <Button type="submit">Create account</Button>
    </Form>
  );
}
