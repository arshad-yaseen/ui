"use client";

import Link from "next/link";
import { Avatar } from "@arshad/ui/components/avatar";
import { buttonVariants } from "@arshad/ui/components/button";
import { Icon } from "@arshad/ui/components/icon";
import { Menu } from "@arshad/ui/components/menu";
import { useTheme } from "@arshad/ui/hooks/use-theme";
import { cn } from "@arshad/ui/lib/cn";

const themes = [
  { value: "system", label: "System", icon: "Monitor" },
  { value: "light", label: "Light", icon: "Sun" },
  { value: "dark", label: "Dark", icon: "Moon" },
] as const;

export function Submenu() {
  const { theme, setTheme } = useTheme();

  return (
    <Menu.Root>
      <Menu.Trigger
        aria-label="Account"
        className={cn(buttonVariants({ variant: "plain" }), "rounded-full p-0")}
      >
        <Avatar.Root aria-hidden>
          <Avatar.Image src="/avatars/lara.webp" alt="" />
          <Avatar.Fallback>LT</Avatar.Fallback>
        </Avatar.Root>
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner>
          <Menu.Popup className="min-w-48">
            <Menu.Group>
              <Menu.GroupLabel>lara@example.com</Menu.GroupLabel>
              <Menu.Item>
                <Icon name="Sliders" />
                Settings
              </Menu.Item>
              <Menu.SubmenuRoot>
                <Menu.SubmenuTrigger>
                  <Icon name="Contrast" />
                  Theme
                  <Icon name="ChevronRight" />
                </Menu.SubmenuTrigger>
                <Menu.Portal>
                  <Menu.Positioner>
                    <Menu.Popup>
                      <Menu.RadioGroup value={theme} onValueChange={setTheme}>
                        {themes.map(({ value, label, icon }) => (
                          <Menu.RadioItem key={value} value={value}>
                            <Icon name={icon} />
                            {label}
                            <Menu.RadioItemIndicator />
                          </Menu.RadioItem>
                        ))}
                      </Menu.RadioGroup>
                    </Menu.Popup>
                  </Menu.Positioner>
                </Menu.Portal>
              </Menu.SubmenuRoot>
              <Menu.LinkItem closeOnClick render={<Link href="/ui/" />}>
                <Icon name="Book" />
                Documentation
              </Menu.LinkItem>
            </Menu.Group>
            <Menu.Separator />
            <Menu.Item>
              <Icon name="LogOut" />
              Sign out
            </Menu.Item>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
