import type { RefObject } from "react";
import { FieldMenu } from "@/components/home/dashboard/field-menu";
import { done, FIELDS, type Issue } from "@/components/home/dashboard/issues";
import { OptionVisual } from "@/components/home/dashboard/option-visual";
import { SelectBox } from "@/components/home/dashboard/select-box";
import { buttonVariants } from "@arshad/ui/components/button";
import { Icon } from "@arshad/ui/components/icon";
import { Menu } from "@arshad/ui/components/menu";
import { cn } from "@arshad/ui/lib/cn";

type RowProps = {
  issue: Issue;
  isSelected: boolean;
  onSelectedChange: (isSelected: boolean) => void;
  onIssueChange: (issue: Issue) => void;
  onEdit: (issue: Issue) => void;
  onDuplicate: (issue: Issue) => void;
  popupContainer: RefObject<HTMLElement | null>;
};

export function Row({
  issue,
  isSelected,
  onSelectedChange,
  onIssueChange,
  onEdit,
  onDuplicate,
  popupContainer,
}: RowProps) {
  const { id, title, status, priority, assignee, project, due } = issue;

  return (
    <li
      className={cn(
        "group/row relative flex h-11 items-center gap-2 px-(--card-gutter) pointer-coarse:h-13 pointer-coarse:gap-7",
        "border-black/8 not-first:border-t-hairline dark:border-white/8",
        "hover:bg-neutral-500/5 has-data-popup-open:bg-neutral-500/5 has-[[data-slot=checkbox][data-checked]]:bg-accent-500/6",
      )}
    >
      <SelectBox
        aria-label={`Select ${title}`}
        checked={isSelected}
        onCheckedChange={onSelectedChange}
      />
      <FieldMenu
        field="status"
        value={status}
        onValueChange={(next) => onIssueChange({ ...issue, status: next })}
        popupContainer={popupContainer}
        className="-ms-1"
      />
      <button
        id={id}
        type="button"
        title={title}
        onClick={() => onEdit(issue)}
        className={cn(
          "-ms-1 min-w-0 flex-1 cursor-pointer truncate text-start outline-none pointer-coarse:-ms-6 pointer-coarse:-me-4",
          "after:absolute after:inset-0 focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-ring",
        )}
      >
        {title}
      </button>
      <span className="w-28 shrink-0 truncate text-neutral-600 max-lg:hidden dark:text-neutral-400">
        {project.name}
      </span>
      <FieldMenu
        field="priority"
        value={priority}
        onValueChange={(next) => onIssueChange({ ...issue, priority: next })}
        popupContainer={popupContainer}
        className="max-md:hidden"
      />
      <FieldMenu
        field="assignee"
        value={assignee}
        onValueChange={(next) => onIssueChange({ ...issue, assignee: next })}
        popupContainer={popupContainer}
      />
      <div className="relative flex h-6 w-13 shrink-0 items-center justify-end pointer-coarse:w-6">
        <span
          className={cn(
            "whitespace-nowrap text-neutral-600 tabular-nums dark:text-neutral-400 pointer-coarse:hidden",
            "group-hover/row:opacity-0 group-has-focus-visible/row:opacity-0 group-has-data-popup-open/row:opacity-0",
          )}
        >
          {due}
        </span>
        <Menu.Root>
          <Menu.Trigger
            aria-label={`Actions for ${title}`}
            className={cn(
              buttonVariants({ variant: "plain", size: "sm" }),
              "absolute! end-0 z-1 size-6 min-h-0 p-0",
              "pointer-fine:not-group-hover/row:not-group-has-focus-visible/row:not-group-has-data-popup-open/row:opacity-0",
            )}
          >
            <Icon name="Ellipsis" />
          </Menu.Trigger>
          <Menu.Portal container={popupContainer}>
            <Menu.Positioner align="end">
              <Menu.Popup>
                <Menu.Item onClick={() => onEdit(issue)}>
                  <Icon name="Pencil" />
                  Edit…
                </Menu.Item>
                <Menu.Item onClick={() => onDuplicate(issue)}>
                  <Icon name="Copy" />
                  Duplicate
                </Menu.Item>
                <Menu.SubmenuRoot>
                  <Menu.SubmenuTrigger>
                    <Icon name="Folder" />
                    Move to
                    <Icon name="ChevronRight" />
                  </Menu.SubmenuTrigger>
                  <Menu.Portal>
                    <Menu.Positioner>
                      <Menu.Popup>
                        <Menu.RadioGroup
                          value={project}
                          onValueChange={(next) => onIssueChange({ ...issue, project: next })}
                        >
                          {FIELDS.project.options.map((option) => (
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
                </Menu.SubmenuRoot>
                <Menu.Separator />
                <Menu.Item
                  disabled={status === done}
                  onClick={() => onIssueChange({ ...issue, status: done })}
                >
                  <Icon name="CircleCheck" />
                  Mark as done
                </Menu.Item>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </div>
    </li>
  );
}
