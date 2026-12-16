"use client";

import { useState } from "react";
import { Avatar } from "@arshad/ui/components/avatar";
import { Button } from "@arshad/ui/components/button";
import { Checkbox } from "@arshad/ui/components/checkbox";
import { Sync } from "@arshad/ui/components/dot-matrix/sync";
import { Field } from "@arshad/ui/components/field";
import { Form } from "@arshad/ui/components/form";
import { Icon } from "@arshad/ui/components/icon";
import { Input } from "@arshad/ui/components/input";
import { Radio } from "@arshad/ui/components/radio";
import { Select } from "@arshad/ui/components/select";
import { Slider } from "@arshad/ui/components/slider";
import { Switch } from "@arshad/ui/components/switch";
import { Textarea } from "@arshad/ui/components/textarea";

const people = [
  { value: "lara", name: "Lara Tucci", initials: "LT", src: "/avatars/lara.webp" },
  { value: "devon", name: "Devon Lane", initials: "DL", src: "/avatars/devon.webp" },
  { value: "noah", name: "Noah Pierre", initials: "NP", src: "/avatars/noah.webp" },
];

const managers = people.map((person) => ({
  value: person.value,
  label: (
    <>
      <Avatar.Root aria-hidden>
        <Avatar.Image src={person.src} alt="" />
        <Avatar.Fallback>{person.initials}</Avatar.Fallback>
      </Avatar.Root>
      {person.name}
    </>
  ),
}));

const workplaces = [
  { label: "On site", value: "on-site" },
  { label: "Hybrid", value: "hybrid" },
  { label: "Remote", value: "remote" },
];

const benefits = [
  { label: "Health insurance", value: "health" },
  { label: "Parental leave", value: "parental" },
  { label: "Learning budget", value: "learning" },
  { label: "Company shares", value: "shares" },
];

const submitLabels = {
  idle: "Post job",
  posting: (
    <>
      <Sync aria-hidden />
      Posting…
    </>
  ),
  posted: (
    <>
      <Icon name="Check" />
      Posted
    </>
  ),
};

const postJob = () => new Promise((resolve) => setTimeout(resolve, 1500));

export function Basic() {
  const [status, setStatus] = useState<keyof typeof submitLabels>("idle");

  async function handleSubmit() {
    setStatus("posting");
    await postJob();
    setStatus("posted");
  }

  return (
    <Form className="max-w-md" onFormSubmit={handleSubmit}>
      <Field.Root name="title">
        <Field.Label>Job title</Field.Label>
        <Input required defaultValue="Product designer" />
        <Field.Error>Enter a job title.</Field.Error>
      </Field.Root>

      <div className="grid gap-x-4 gap-y-7 sm:grid-cols-2">
        <Field.Root name="location">
          <Field.Label>Location</Field.Label>
          <Input required defaultValue="Lisbon, Portugal" />
          <Field.Error>Enter a city and country.</Field.Error>
        </Field.Root>
        <Field.Root name="manager">
          <Select.Root items={managers} defaultValue="lara">
            <Select.Label>Hiring manager</Select.Label>
            <Select.Trigger>
              <Select.Value />
              <Select.Icon />
            </Select.Trigger>
            <Select.Portal>
              <Select.Positioner>
                <Select.Popup>
                  <Select.List>
                    {managers.map((manager) => (
                      <Select.Item key={manager.value} value={manager.value}>
                        <Select.ItemIndicator />
                        <Select.ItemText>{manager.label}</Select.ItemText>
                      </Select.Item>
                    ))}
                  </Select.List>
                </Select.Popup>
              </Select.Positioner>
            </Select.Portal>
          </Select.Root>
        </Field.Root>
      </div>

      <Field.Root name="workplace">
        <Field.Label>Workplace</Field.Label>
        <Radio.Group defaultValue="hybrid" className="flex-row flex-wrap gap-x-6">
          {workplaces.map((workplace) => (
            <Field.Item key={workplace.value}>
              <Radio.Root value={workplace.value}>
                <Radio.Indicator />
              </Radio.Root>
              <Field.Label className="font-normal">{workplace.label}</Field.Label>
            </Field.Item>
          ))}
        </Radio.Group>
      </Field.Root>

      <Field.Root name="salary">
        <Slider.Root
          defaultValue={[70_000, 95_000]}
          min={40_000}
          max={140_000}
          step={5000}
          locale="en-US"
          format={{ style: "currency", currency: "EUR", maximumFractionDigits: 0 }}
        >
          <Slider.Label>Yearly salary</Slider.Label>
          <Slider.Value />
          <Slider.Control>
            <Slider.Track>
              <Slider.Indicator />
              <Slider.Thumb index={0} aria-label="Lowest salary" />
              <Slider.Thumb index={1} aria-label="Highest salary" />
            </Slider.Track>
          </Slider.Control>
        </Slider.Root>
      </Field.Root>

      <Field.Root name="description">
        <Field.Label>Description</Field.Label>
        <Textarea required rows={3} placeholder="What will they work on, and with whom?" />
        <Field.Error>Describe the role before you post it.</Field.Error>
      </Field.Root>

      <Field.Root name="benefits">
        <Field.Label>Benefits</Field.Label>
        <Checkbox.Group defaultValue={["health", "learning"]} className="grid grid-cols-2 gap-x-4">
          {benefits.map((benefit) => (
            <Field.Item key={benefit.value}>
              <Checkbox.Root value={benefit.value}>
                <Checkbox.Indicator />
              </Checkbox.Root>
              <Field.Label className="font-normal">{benefit.label}</Field.Label>
            </Field.Item>
          ))}
        </Checkbox.Group>
      </Field.Root>

      <Field.Root name="public" orientation="horizontal">
        <Field.Content>
          <Field.Label>Show on the careers page</Field.Label>
          <Field.Description>Anyone can find the job and apply.</Field.Description>
        </Field.Content>
        <Switch.Root defaultChecked>
          <Switch.Thumb />
        </Switch.Root>
      </Field.Root>

      <div className="flex justify-end gap-2">
        <Button variant="outline">Save draft</Button>
        <Button type="submit" disabled={status === "posting"} focusableWhenDisabled>
          {submitLabels[status]}
        </Button>
      </div>
    </Form>
  );
}
