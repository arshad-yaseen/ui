import type { RefObject } from "react";
import { lara } from "@/components/home/dashboard/issues";
import { OptionVisual } from "@/components/home/dashboard/option-visual";
import { buttonVariants } from "@arshad/ui/components/button";
import { Icon, type IconName } from "@arshad/ui/components/icon";
import { Menu } from "@arshad/ui/components/menu";
import { useTheme } from "@arshad/ui/hooks/use-theme";
import { cn } from "@arshad/ui/lib/cn";

type ThemeOption = {
  value: string;
  label: string;
  icon: IconName;
};

const themes: ThemeOption[] = [
  { value: "light", label: "Light", icon: "Sun" },
  { value: "dark", label: "Dark", icon: "Moon" },
  { value: "system", label: "System", icon: "Monitor" },
];

type AccountMenuProps = {
  onReset: () => void;
  popupContainer: RefObject<HTMLElement | null>;
};

export function AccountMenu({ onReset, popupContainer }: AccountMenuProps) {
  const { theme, setTheme } = useTheme();

  return (
    <Menu.Root>
      <Menu.Trigger
        className={cn(
          buttonVariants({ variant: "plain" }),
          "w-full justify-start px-2 active:scale-100",
        )}
      >
        <OptionVisual option={lara} />
        <span className="min-w-0 flex-1 truncate text-start">{lara.name}</span>
        <Icon name="ChevronUpDown" />
      </Menu.Trigger>
      <Menu.Portal container={popupContainer}>
        <Menu.Positioner side="top">
          <Menu.Popup className="min-w-(--anchor-width)">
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
            <Menu.Item onClick={onReset}>Reset demo</Menu.Item>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
