import { useState, type RefObject } from "react";
import { FIELD_NAMES, FIELDS, type Option } from "@/components/home/dashboard/issues";
import { OptionVisual } from "@/components/home/dashboard/option-visual";
import { buttonVariants } from "@arshad/ui/components/button";
import { Icon } from "@arshad/ui/components/icon";
import { Menu } from "@arshad/ui/components/menu";

type FilterMenuProps = {
  value: Option[];
  onValueChange: (value: Option[]) => void;
  popupContainer: RefObject<HTMLElement | null>;
};

export function FilterMenu({ value, onValueChange, popupContainer }: FilterMenuProps) {
  const [query, setQuery] = useState("");

  function renderOptions(options: Option[]) {
    return options.map((option) => (
      <Menu.CheckboxItem
        key={option.name}
        checked={value.includes(option)}
        onCheckedChange={(isChecked) =>
          onValueChange(isChecked ? [...value, option] : value.filter((other) => other !== option))
        }
      >
        <OptionVisual option={option} />
        {option.name}
        <Menu.CheckboxItemIndicator />
      </Menu.CheckboxItem>
    ));
  }

  return (
    <Menu.FilterProvider autoHighlight value={query} onValueChange={setQuery}>
      <Menu.Root>
        <Menu.Trigger className={buttonVariants({ variant: "plain", size: "sm" })}>
          <Icon name="Filter" />
          <span className="max-sm:sr-only">Filter</span>
          {value.length > 0 && (
            <span className="absolute inset-s-4.5 top-1 size-1.5 rounded-full bg-accent-500">
              <span className="sr-only">, {value.length} on</span>
            </span>
          )}
        </Menu.Trigger>
        <Menu.Portal container={popupContainer}>
          <Menu.Positioner align="end">
            <Menu.Popup>
              <Menu.Input aria-label="Filter by" placeholder="Filter by…" className="w-52" />
              <Menu.Clear />
              <Menu.Empty>No filters match.</Menu.Empty>
              <Menu.List>
                {FIELD_NAMES.map((name) => (
                  <Menu.SubmenuRoot key={name}>
                    <Menu.SubmenuTrigger>
                      <Icon name={FIELDS[name].icon} />
                      {FIELDS[name].label}
                      <Icon name="ChevronRight" />
                    </Menu.SubmenuTrigger>
                    <Menu.Portal>
                      <Menu.Positioner>
                        <Menu.Popup>{renderOptions(FIELDS[name].options)}</Menu.Popup>
                      </Menu.Positioner>
                    </Menu.Portal>
                  </Menu.SubmenuRoot>
                ))}
                <Menu.Separator />
                {query !== "" &&
                  FIELD_NAMES.map((name) => (
                    <Menu.Group key={name}>
                      <Menu.GroupLabel>{FIELDS[name].label}</Menu.GroupLabel>
                      {renderOptions(FIELDS[name].options)}
                    </Menu.Group>
                  ))}
                {value.length > 0 && (
                  <Menu.Item onClick={() => onValueChange([])}>
                    <Icon name="Close" />
                    Clear filters
                  </Menu.Item>
                )}
              </Menu.List>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    </Menu.FilterProvider>
  );
}
