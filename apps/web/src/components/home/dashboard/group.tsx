import type { PropsWithChildren } from "react";
import type { Issue, Option } from "@/components/home/dashboard/issues";
import { OptionVisual } from "@/components/home/dashboard/option-visual";
import { SelectBox } from "@/components/home/dashboard/select-box";
import { cn } from "@arshad/ui/lib/cn";

type GroupProps = PropsWithChildren<{
  option: Option;
  issues: Issue[];
  selectedIds: string[];
  onSelectedChange: (ids: string[], isSelected: boolean) => void;
}>;

export function Group({ option, issues, selectedIds, onSelectedChange, children }: GroupProps) {
  const ids = issues.map((issue) => issue.id);
  const selectedCount = ids.filter((id) => selectedIds.includes(id)).length;

  return (
    <section
      aria-label={option.name}
      className={cn(
        "rounded-(--card-radius) bg-neutral-200/50 p-(--card-inset) dark:bg-white/4 forced-colors:border",
        "[--card-gutter:--spacing(3)] [--card-inset:--spacing(1)]",
      )}
    >
      <div className="group/row flex h-9 items-center gap-2 px-(--card-gutter) pb-1">
        <SelectBox
          aria-label={`Select all in ${option.name}`}
          checked={selectedCount === ids.length}
          indeterminate={selectedCount > 0 && selectedCount < ids.length}
          onCheckedChange={(isSelected) => onSelectedChange(ids, isSelected)}
        />
        <OptionVisual option={option} />
        <h3 className="font-medium">{option.name}</h3>
        <span className="text-neutral-600 tabular-nums dark:text-neutral-400">{ids.length}</span>
      </div>
      <ul
        className={cn(
          "overflow-clip rounded-[max(0px,calc(var(--card-radius)-var(--card-inset)))]",
          "bg-white shadow-control ring ring-black/8 dark:bg-neutral-900 dark:shadow-none dark:ring-white/8",
        )}
      >
        {children}
      </ul>
    </section>
  );
}
