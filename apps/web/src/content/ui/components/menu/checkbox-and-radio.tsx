"use client";

import { useState } from "react";
import { buttonVariants } from "@arshad/ui/components/button";
import { Icon } from "@arshad/ui/components/icon";
import { Menu } from "@arshad/ui/components/menu";

type Direction = "ascending" | "descending";

type Field = {
  label: string;
  initialDirection: Direction;
  directions: { value: Direction; label: string }[];
};

const name: Field = {
  label: "Name",
  initialDirection: "ascending",
  directions: [
    { value: "ascending", label: "A to Z" },
    { value: "descending", label: "Z to A" },
  ],
};

const lastModified: Field = {
  label: "Last modified",
  initialDirection: "descending",
  directions: [
    { value: "descending", label: "Newest first" },
    { value: "ascending", label: "Oldest first" },
  ],
};

const size: Field = {
  label: "Size",
  initialDirection: "descending",
  directions: [
    { value: "descending", label: "Largest first" },
    { value: "ascending", label: "Smallest first" },
  ],
};

const fields = [name, lastModified, size];

export function CheckboxAndRadio() {
  const [field, setField] = useState(lastModified);
  const [direction, setDirection] = useState(field.initialDirection);

  function handleFieldChange(nextField: Field) {
    setField(nextField);
    setDirection(nextField.initialDirection);
  }

  return (
    <Menu.Root>
      <Menu.Trigger className={buttonVariants({ variant: "outline" })}>
        Sort
        <Icon name="ChevronDown" />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner>
          <Menu.Popup>
            <Menu.RadioGroup value={field} onValueChange={handleFieldChange}>
              <Menu.GroupLabel>Sort by</Menu.GroupLabel>
              {fields.map((option) => (
                <Menu.RadioItem key={option.label} value={option}>
                  {option.label}
                  <Menu.RadioItemIndicator />
                </Menu.RadioItem>
              ))}
            </Menu.RadioGroup>
            <Menu.Separator />
            <Menu.RadioGroup value={direction} onValueChange={setDirection}>
              <Menu.GroupLabel>Order</Menu.GroupLabel>
              {field.directions.map((option) => (
                <Menu.RadioItem key={option.value} value={option.value}>
                  {option.label}
                  <Menu.RadioItemIndicator />
                </Menu.RadioItem>
              ))}
            </Menu.RadioGroup>
            <Menu.Separator />
            <Menu.CheckboxItem defaultChecked>
              Folders first
              <Menu.CheckboxItemIndicator />
            </Menu.CheckboxItem>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
