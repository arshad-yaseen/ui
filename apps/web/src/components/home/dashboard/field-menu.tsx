import type { RefObject } from "react";
import { FIELDS, type FieldName, type Option } from "@/components/home/dashboard/issues";
import { OptionVisual } from "@/components/home/dashboard/option-visual";
import { Menu } from "@arshad/ui/components/menu";
import { cn } from "@arshad/ui/lib/cn";

type FieldMenuProps = {
  field: FieldName;
  value: Option;
  onValueChange: (value: Option) => void;
  popupContainer: RefObject<HTMLElement | null>;
  className?: string;
};

export function FieldMenu({
  field,
  value,
  onValueChange,
  popupContainer,
  className,
}: FieldMenuProps) {
  const { label, options } = FIELDS[field];

  return (
    <Menu.Root>
      <Menu.Trigger
        aria-label={`${label}, ${value.name}`}
        className={cn(
          "touch-target relative z-1 flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-md",
          "hover-open:bg-neutral-200 dark:hover-open:bg-neutral-800",
          "focus:not-focus-visible:outline-hidden focus-visible:outline-2 focus-visible:outline-ring",
          className,
        )}
      >
        <OptionVisual option={value} />
      </Menu.Trigger>
      <Menu.Portal container={popupContainer}>
        <Menu.Positioner>
          <Menu.Popup>
            <Menu.RadioGroup value={value} onValueChange={onValueChange}>
              <Menu.GroupLabel>{label}</Menu.GroupLabel>
              {options.map((option) => (
                <Menu.RadioItem key={option.name} value={option} closeOnClick>
                  <OptionVisual option={option} />
                  {option.name}
                  <Menu.RadioItemIndicator />
                </Menu.RadioItem>
              ))}
            </Menu.RadioGroup>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
