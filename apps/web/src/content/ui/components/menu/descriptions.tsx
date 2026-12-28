"use client";

import { useState } from "react";
import { Button, buttonVariants } from "@arshad/ui/components/button";
import { Icon } from "@arshad/ui/components/icon";
import { Menu } from "@arshad/ui/components/menu";
import { cn } from "@arshad/ui/lib/cn";

const methods = [
  { label: "Create a merge commit", description: "Keeps every commit and adds one for the merge." },
  { label: "Squash and merge", description: "Combines every commit into one." },
  { label: "Rebase and merge", description: "Replays each commit on top of main." },
];

export function Descriptions() {
  const [method, setMethod] = useState("Squash and merge");

  return (
    <div className="flex gap-px">
      <Button className="rounded-e-none focus-visible:z-10">{method}</Button>
      <Menu.Root>
        <Menu.Trigger
          aria-label="Choose a merge method"
          className={cn(buttonVariants(), "rounded-s-none px-2 pointer-coarse:px-5")}
        >
          <Icon name="ChevronDown" />
        </Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner align="end">
            <Menu.Popup>
              <Menu.RadioGroup value={method} onValueChange={setMethod}>
                {methods.map(({ label, description }) => (
                  <Menu.RadioItem key={label} value={label} label={label} closeOnClick>
                    <span>
                      <span className="block">{label}</span>
                      <span className="block text-xs text-neutral-600 dark:text-neutral-400">
                        {description}
                      </span>
                    </span>
                    <Menu.RadioItemIndicator />
                  </Menu.RadioItem>
                ))}
              </Menu.RadioGroup>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    </div>
  );
}
