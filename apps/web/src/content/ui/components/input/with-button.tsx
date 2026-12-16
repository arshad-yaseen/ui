"use client";

import { useState } from "react";
import { Button } from "@arshad/ui/components/button";
import { Field } from "@arshad/ui/components/field";
import { Form } from "@arshad/ui/components/form";
import { Input } from "@arshad/ui/components/input";

type Invite = {
  email: string;
};

export function WithButton() {
  const [sentTo, setSentTo] = useState<string>();

  return (
    <Form<Invite> className="max-w-sm" onFormSubmit={({ email }) => setSentTo(email)}>
      <Field.Root name="email">
        <Field.Label>Invite a teammate</Field.Label>
        <div className="flex gap-2">
          <Input type="email" required placeholder="noah@example.com" spellCheck={false} />
          <Button type="submit" className="shrink-0">
            Send invite
          </Button>
        </div>
        <Field.Error>Enter a full address, like noah@example.com.</Field.Error>
        <Field.Description role="status">
          {sentTo ? `Invite sent to ${sentTo}.` : "They join as a viewer."}
        </Field.Description>
      </Field.Root>
    </Form>
  );
}
