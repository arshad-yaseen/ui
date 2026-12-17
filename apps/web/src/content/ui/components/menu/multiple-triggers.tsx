"use client";

import { useState } from "react";
import { Avatar } from "@arshad/ui/components/avatar";
import { buttonVariants } from "@arshad/ui/components/button";
import { Icon } from "@arshad/ui/components/icon";
import { Menu } from "@arshad/ui/components/menu";

type Person = {
  name: string;
  initials: string;
  email: string;
  src: string;
};

const people: Person[] = [
  { name: "Lara Tucci", initials: "LT", email: "lara@example.com", src: "/avatars/lara.webp" },
  { name: "Devon Lane", initials: "DL", email: "devon@example.com", src: "/avatars/devon.webp" },
  { name: "Noah Pierre", initials: "NP", email: "noah@example.com", src: "/avatars/noah.webp" },
];

const permissions = ["Can edit", "Can comment", "Can view"];

const permissionMenu = Menu.createHandle<Person>();

export function MultipleTriggers() {
  const [permissionByEmail, setPermissionByEmail] = useState<Record<string, string>>({
    "devon@example.com": "Can edit",
    "noah@example.com": "Can view",
  });

  return (
    <>
      <ul className="w-full max-w-xs space-y-3 text-sm/5">
        {people.map((person) => {
          const permission = permissionByEmail[person.email];

          return (
            <li key={person.email} className="flex items-center gap-3">
              <Avatar.Root aria-hidden>
                <Avatar.Image src={person.src} alt="" />
                <Avatar.Fallback>{person.initials}</Avatar.Fallback>
              </Avatar.Root>
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{person.name}</p>
                <p className="truncate text-xs text-neutral-600 dark:text-neutral-400">
                  {person.email}
                </p>
              </div>
              {permission ? (
                <Menu.Trigger
                  handle={permissionMenu}
                  payload={person}
                  aria-label={`${person.name}, ${permission}`}
                  className={buttonVariants({ variant: "plain", size: "sm" })}
                >
                  {permission}
                  <Icon name="ChevronDown" />
                </Menu.Trigger>
              ) : (
                <span className="px-2 text-neutral-600 dark:text-neutral-400">Owner</span>
              )}
            </li>
          );
        })}
      </ul>

      <Menu.Root handle={permissionMenu}>
        {({ payload: person }) =>
          person && (
            <Menu.Portal>
              <Menu.Positioner align="end">
                <Menu.Popup>
                  <Menu.RadioGroup
                    value={permissionByEmail[person.email]}
                    onValueChange={(permission) =>
                      setPermissionByEmail({ ...permissionByEmail, [person.email]: permission })
                    }
                  >
                    {permissions.map((permission) => (
                      <Menu.RadioItem key={permission} value={permission} closeOnClick>
                        {permission}
                        <Menu.RadioItemIndicator />
                      </Menu.RadioItem>
                    ))}
                  </Menu.RadioGroup>
                  <Menu.Separator />
                  <Menu.Item color="danger">Remove…</Menu.Item>
                </Menu.Popup>
              </Menu.Positioner>
            </Menu.Portal>
          )
        }
      </Menu.Root>
    </>
  );
}
