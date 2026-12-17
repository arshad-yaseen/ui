"use client";

import { useState, type ReactNode } from "react";
import { Avatar } from "@arshad/ui/components/avatar";
import { buttonVariants } from "@arshad/ui/components/button";
import { Icon, type IconName } from "@arshad/ui/components/icon";
import { Menu } from "@arshad/ui/components/menu";

type Option = {
  name: string;
  visual: ReactNode;
};

type Filter = {
  name: string;
  icon: IconName;
  options: Option[];
};

const filters: Filter[] = [
  {
    name: "Status",
    icon: "CircleHalf",
    options: [
      { name: "To do", visual: <Icon name="Circle" /> },
      {
        name: "In progress",
        visual: <Icon name="CircleHalf" className="text-warning-600 dark:text-warning-400" />,
      },
      {
        name: "Done",
        visual: <Icon name="CircleCheck" className="text-success-600 dark:text-success-400" />,
      },
    ],
  },
  {
    name: "Priority",
    icon: "SignalHigh",
    options: [
      { name: "High", visual: <Icon name="SignalHigh" /> },
      { name: "Medium", visual: <Icon name="SignalMedium" /> },
      { name: "Low", visual: <Icon name="SignalLow" /> },
    ],
  },
  {
    name: "Assignee",
    icon: "User",
    options: [
      { name: "Devon Lane", visual: <Person src="/avatars/devon.webp" /> },
      { name: "Lara Tucci", visual: <Person src="/avatars/lara.webp" /> },
      { name: "Noah Pierre", visual: <Person src="/avatars/noah.webp" /> },
    ],
  },
  {
    name: "Label",
    icon: "Tag",
    options: [
      { name: "Bug", visual: <Icon name="Dot" className="text-danger-500" /> },
      { name: "Feature", visual: <Icon name="Dot" className="text-accent-500" /> },
      { name: "Improvement", visual: <Icon name="Dot" className="text-success-500" /> },
    ],
  },
];

export function Search() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(["In progress"]);

  function handleToggle(name: string) {
    setSelected(
      selected.includes(name) ? selected.filter((other) => other !== name) : [...selected, name],
    );
  }

  function renderOptions(options: Option[]) {
    return options.map(({ name, visual }) => (
      <Menu.CheckboxItem
        key={name}
        checked={selected.includes(name)}
        onCheckedChange={() => handleToggle(name)}
      >
        {visual}
        {name}
        <Menu.CheckboxItemIndicator />
      </Menu.CheckboxItem>
    ));
  }

  return (
    <Menu.FilterProvider autoHighlight value={query} onValueChange={setQuery}>
      <Menu.Root>
        <Menu.Trigger className={buttonVariants({ variant: "outline" })}>
          <Icon name="Filter" />
          Filter
        </Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.Input aria-label="Filter by" placeholder="Filter by…" className="w-52" />
              <Menu.Clear />
              <Menu.Empty>No filters match.</Menu.Empty>
              <Menu.List>
                {filters.map(({ name, icon, options }) => (
                  <Menu.SubmenuRoot key={name}>
                    <Menu.SubmenuTrigger>
                      <Icon name={icon} />
                      {name}
                      <Icon name="ChevronRight" />
                    </Menu.SubmenuTrigger>
                    <Menu.Portal>
                      <Menu.Positioner>
                        <Menu.Popup>{renderOptions(options)}</Menu.Popup>
                      </Menu.Positioner>
                    </Menu.Portal>
                  </Menu.SubmenuRoot>
                ))}
                <Menu.Separator />
                {query !== "" &&
                  filters.map(({ name, options }) => (
                    <Menu.Group key={name}>
                      <Menu.GroupLabel>{name}</Menu.GroupLabel>
                      {renderOptions(options)}
                    </Menu.Group>
                  ))}
              </Menu.List>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    </Menu.FilterProvider>
  );
}

type PersonProps = {
  src: string;
};

function Person({ src }: PersonProps) {
  return (
    <Avatar.Root aria-hidden>
      <Avatar.Image src={src} alt="" />
    </Avatar.Root>
  );
}
