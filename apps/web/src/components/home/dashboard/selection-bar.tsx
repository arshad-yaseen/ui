import type { RefObject } from "react";
import { FIELDS, type FieldName, type Option } from "@/components/home/dashboard/issues";
import { OptionVisual } from "@/components/home/dashboard/option-visual";
import { Button, buttonVariants } from "@arshad/ui/components/button";
import { Icon } from "@arshad/ui/components/icon";
import { Menu } from "@arshad/ui/components/menu";
import { cn } from "@arshad/ui/lib/cn";

const fields: FieldName[] = ["status", "priority", "assignee"];

type SelectionBarProps = {
  count: number;
  onFieldChange: (field: FieldName, option: Option) => void;
  onClear: () => void;
  popupContainer: RefObject<HTMLElement | null>;
};

export function SelectionBar({ count, onFieldChange, onClear, popupContainer }: SelectionBarProps) {
  return (
    <div
      role="group"
      aria-label="Selected issues"
      className={cn(
        "absolute inset-x-0 bottom-4 z-2 mx-auto flex w-fit items-center gap-0.5 p-1 ps-3",
        "rounded-[calc(var(--radius-md)+(--spacing(1)))] bg-background shadow-popup ring ring-black/8 dark:ring-white/12 forced-colors:border",
        "transition-[translate,opacity] duration-200 ease-out motion-reduce:transition-none starting:translate-y-2 starting:opacity-0",
      )}
    >
      <span role="status" className="me-2 font-medium whitespace-nowrap tabular-nums">
        {count} selected
      </span>
      {fields.map((name) => (
        <Menu.Root key={name}>
          <Menu.Trigger className={buttonVariants({ variant: "plain", size: "sm" })}>
            <Icon name={FIELDS[name].icon} />
            {FIELDS[name].label}
          </Menu.Trigger>
          <Menu.Portal container={popupContainer}>
            <Menu.Positioner side="top">
              <Menu.Popup>
                {FIELDS[name].options.map((option) => (
                  <Menu.Item key={option.name} onClick={() => onFieldChange(name, option)}>
                    <OptionVisual option={option} />
                    {option.name}
                  </Menu.Item>
                ))}
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      ))}
      <Button variant="plain" size="sm" aria-label="Clear selection" onClick={onClear}>
        <Icon name="Close" />
      </Button>
    </div>
  );
}
