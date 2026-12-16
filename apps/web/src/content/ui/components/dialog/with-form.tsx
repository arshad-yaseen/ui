"use client";

import { useState } from "react";
import { Button, buttonVariants } from "@arshad/ui/components/button";
import { Dialog } from "@arshad/ui/components/dialog";
import { Field } from "@arshad/ui/components/field";
import { Form } from "@arshad/ui/components/form";
import { Input } from "@arshad/ui/components/input";
import { Textarea } from "@arshad/ui/components/textarea";

export function WithForm() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Dialog.Root open={isOpen} onOpenChange={setIsOpen}>
      <Dialog.Trigger className={buttonVariants({ variant: "outline" })}>
        Edit profile
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Viewport>
          <Dialog.Popup>
            <Dialog.Header>
              <Dialog.Title>Edit profile</Dialog.Title>
              <Dialog.Description>Teammates see this next to your work.</Dialog.Description>
            </Dialog.Header>
            <Form className="min-h-0 gap-6" onFormSubmit={() => setIsOpen(false)}>
              <Dialog.Body className="flex flex-col gap-5">
                <Field.Root name="name">
                  <Field.Label>Name</Field.Label>
                  <Input required defaultValue="Jane Doe" autoComplete="name" />
                  <Field.Error>Enter your name.</Field.Error>
                </Field.Root>
                <Field.Root name="bio">
                  <Field.Label>Bio</Field.Label>
                  <Textarea rows={3} defaultValue="Product designer in Lisbon." />
                </Field.Root>
              </Dialog.Body>
              <Dialog.Footer>
                <Dialog.Close className={buttonVariants({ variant: "outline" })}>
                  Cancel
                </Dialog.Close>
                <Button type="submit">Save changes</Button>
              </Dialog.Footer>
            </Form>
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
