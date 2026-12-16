"use client";

import { useState } from "react";
import { Button } from "@arshad/ui/components/button";
import { Field } from "@arshad/ui/components/field";
import { Form } from "@arshad/ui/components/form";
import { Input } from "@arshad/ui/components/input";
import { Select } from "@arshad/ui/components/select";
import { Switch } from "@arshad/ui/components/switch";

const weekdays = [
  { label: "Monday", value: "monday" },
  { label: "Saturday", value: "saturday" },
  { label: "Sunday", value: "sunday" },
];

export function Settings() {
  const [isSaved, setIsSaved] = useState(false);

  return (
    <Form
      className="max-w-lg gap-0 *:border-current/10 *:py-5 *:not-first:border-t-hairline"
      onFormSubmit={() => setIsSaved(true)}
    >
      <Field.Root name="workspace" orientation="horizontal">
        <Field.Content>
          <Field.Label>Workspace name</Field.Label>
          <Field.Description>Shown in the sidebar and in invites.</Field.Description>
        </Field.Content>
        <Input defaultValue="Acme" className="flex-1 basis-52" />
      </Field.Root>
      <Field.Root name="weekStart" orientation="horizontal">
        <Select.Root items={weekdays} defaultValue="monday">
          <Field.Content>
            <Select.Label>First day of the week</Select.Label>
            <Field.Description>Used in calendars and reports.</Field.Description>
          </Field.Content>
          <Select.Trigger className="flex-1 basis-52">
            <Select.Value />
            <Select.Icon />
          </Select.Trigger>
          <Select.Portal>
            <Select.Positioner>
              <Select.Popup>
                <Select.List>
                  {weekdays.map((weekday) => (
                    <Select.Item key={weekday.value} value={weekday.value}>
                      <Select.ItemIndicator />
                      <Select.ItemText>{weekday.label}</Select.ItemText>
                    </Select.Item>
                  ))}
                </Select.List>
              </Select.Popup>
            </Select.Positioner>
          </Select.Portal>
        </Select.Root>
      </Field.Root>
      <Field.Root name="twoStep" orientation="horizontal">
        <Field.Content>
          <Field.Label>Require two-step sign-in</Field.Label>
          <Field.Description>Members set it up the next time they sign in.</Field.Description>
        </Field.Content>
        <Switch.Root defaultChecked>
          <Switch.Thumb />
        </Switch.Root>
      </Field.Root>
      <div className="flex justify-end">
        <Button type="submit">{isSaved ? "Saved" : "Save changes"}</Button>
      </div>
    </Form>
  );
}
