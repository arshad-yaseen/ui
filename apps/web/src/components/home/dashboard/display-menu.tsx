import type { RefObject } from "react";
import { FIELD_NAMES, FIELDS, type FieldName } from "@/components/home/dashboard/issues";
import { buttonVariants } from "@arshad/ui/components/button";
import { Icon } from "@arshad/ui/components/icon";
import { Menu } from "@arshad/ui/components/menu";

type DisplayMenuProps = {
  grouping: FieldName;
  onGroupingChange: (grouping: FieldName) => void;
  isDoneShown: boolean;
  onDoneShownChange: (isDoneShown: boolean) => void;
  popupContainer: RefObject<HTMLElement | null>;
};

export function DisplayMenu({
  grouping,
  onGroupingChange,
  isDoneShown,
  onDoneShownChange,
  popupContainer,
}: DisplayMenuProps) {
  return (
    <Menu.Root>
      <Menu.Trigger className={buttonVariants({ variant: "plain", size: "sm" })}>
        <Icon name="Sliders" />
        <span className="max-sm:sr-only">Display</span>
      </Menu.Trigger>
      <Menu.Portal container={popupContainer}>
        <Menu.Positioner align="end">
          <Menu.Popup className="min-w-48">
            <Menu.RadioGroup value={grouping} onValueChange={onGroupingChange}>
              <Menu.GroupLabel>Group by</Menu.GroupLabel>
              {FIELD_NAMES.map((name) => (
                <Menu.RadioItem key={name} value={name}>
                  <Icon name={FIELDS[name].icon} />
                  {FIELDS[name].label}
                  <Menu.RadioItemIndicator />
                </Menu.RadioItem>
              ))}
            </Menu.RadioGroup>
            <Menu.Separator />
            <Menu.CheckboxItem checked={isDoneShown} onCheckedChange={onDoneShownChange}>
              Show done
              <Menu.CheckboxItemIndicator />
            </Menu.CheckboxItem>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
