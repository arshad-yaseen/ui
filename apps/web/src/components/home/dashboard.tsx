"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { AccountMenu } from "@/components/home/dashboard/account-menu";
import { DisplayMenu } from "@/components/home/dashboard/display-menu";
import { FilterMenu } from "@/components/home/dashboard/filter-menu";
import { Group } from "@/components/home/dashboard/group";
import { IssueDialog } from "@/components/home/dashboard/issue-dialog";
import {
  allIssues,
  createDraft,
  done,
  FIELDS,
  initialIssues,
  matchesOptions,
  type Draft,
  type FieldName,
  type Issue,
  type Option,
} from "@/components/home/dashboard/issues";
import { Row } from "@/components/home/dashboard/row";
import { SelectionBar } from "@/components/home/dashboard/selection-bar";
import { Sidebar } from "@/components/home/dashboard/sidebar";
import { ViewMenu } from "@/components/home/dashboard/view-menu";
import { Button } from "@arshad/ui/components/button";
import { Icon } from "@arshad/ui/components/icon";
import { cn } from "@arshad/ui/lib/cn";

type DashboardProps = {
  className?: string;
};

export function Dashboard({ className }: DashboardProps) {
  const [issues, setIssues] = useState(initialIssues);
  const [view, setView] = useState(allIssues);
  const [filters, setFilters] = useState<Option[]>([]);
  const [grouping, setGrouping] = useState<FieldName>("status");
  const [isDoneShown, setIsDoneShown] = useState(true);
  const [draft, setDraft] = useState<Draft>(() => createDraft(allIssues));
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const popupContainer = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);

  const shown = issues.filter(
    (issue) =>
      matchesOptions(issue, view.options) &&
      matchesOptions(issue, filters) &&
      (isDoneShown || issue.status !== done),
  );
  const groups = FIELDS[grouping].options
    .map((option) => ({ option, issues: shown.filter((issue) => issue[grouping] === option) }))
    .filter((group) => group.issues.length > 0);

  const selected = shown.filter((issue) => selectedIds.includes(issue.id));

  function handleSelectedChange(ids: string[], isSelected: boolean) {
    const others = selectedIds.filter((id) => !ids.includes(id));
    setSelectedIds(isSelected ? [...others, ...ids] : others);
  }

  function handleSelectionClear() {
    setSelectedIds([]);
    list.current?.focus({ preventScroll: true });
  }

  function handleSelectionFieldChange(field: FieldName, option: Option) {
    setIssues(
      issues.map((issue) => (selected.includes(issue) ? { ...issue, [field]: option } : issue)),
    );
  }

  function handleIssueChange(next: Issue) {
    flushSync(() => setIssues(issues.map((issue) => (issue.id === next.id ? next : issue))));

    const row = document.getElementById(next.id) ?? list.current;
    row?.focus({ preventScroll: true });
  }

  function handleDuplicate(issue: Issue) {
    const copy = { ...issue, id: crypto.randomUUID() };
    setIssues(issues.flatMap((other) => (other === issue ? [issue, copy] : [other])));
  }

  function handleEdit(next: Draft) {
    setDraft(next);
    setIsDialogOpen(true);
  }

  function handleSave({ id, ...values }: Draft) {
    if (id !== undefined) {
      handleIssueChange({ ...values, id });
      return;
    }

    setIssues([{ ...values, id: crypto.randomUUID() }, ...issues]);
    setFilters([]);
    if (!matchesOptions(values, view.options)) {
      setView(allIssues);
    }
  }

  function handleReset() {
    setIssues(initialIssues);
    setSelectedIds([]);
    setView(allIssues);
    setFilters([]);
    setGrouping("status");
    setIsDoneShown(true);
  }

  return (
    <div
      ref={popupContainer}
      className={cn(
        "[--card-radius:calc(--spacing(8)*var(--corners))] [--window-inset:--spacing(1)] [--window-radius:calc(--spacing(14)*var(--corners))] md:[--window-inset:--spacing(2)]",
        className,
      )}
    >
      <div
        className={cn(
          "flex rounded-(--window-radius) p-(--window-inset) text-sm md:h-191",
          "bg-neutral-200/50 ring ring-black/8 dark:bg-white/4 dark:ring-white/10 forced-colors:border",
          "shadow-control dark:shadow-none",
        )}
      >
        <Sidebar
          view={view}
          onViewChange={setView}
          account={<AccountMenu onReset={handleReset} popupContainer={popupContainer} />}
        />
        <div
          className={cn(
            "relative isolate flex min-w-0 flex-1 flex-col overflow-clip rounded-[max(0px,calc(var(--window-radius)-var(--window-inset)))]",
            "bg-background shadow-control ring ring-black/8 dark:shadow-none dark:ring-white/8",
          )}
        >
          <div className="flex h-13 shrink-0 items-center gap-1 ps-4 pe-3 pointer-coarse:gap-5.5">
            <h2 className="me-auto min-w-0 font-medium">
              <span className="max-md:hidden">{view.name}</span>
              <ViewMenu
                value={view}
                onValueChange={setView}
                popupContainer={popupContainer}
                className="md:hidden"
              />
            </h2>
            <FilterMenu
              value={filters}
              onValueChange={setFilters}
              popupContainer={popupContainer}
            />
            <DisplayMenu
              grouping={grouping}
              onGroupingChange={setGrouping}
              isDoneShown={isDoneShown}
              onDoneShownChange={setIsDoneShown}
              popupContainer={popupContainer}
            />
            <Button
              size="sm"
              color="accent"
              className="sm:ms-1"
              onClick={() => handleEdit(createDraft(view))}
            >
              <Icon name="Plus" className="sm:hidden" />
              <span className="max-sm:sr-only">New issue</span>
            </Button>
          </div>
          <div
            ref={list}
            tabIndex={-1}
            data-selecting={selected.length > 0 ? "" : undefined}
            className="group/list flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto p-3 pt-0 outline-none data-selecting:pb-16"
          >
            {groups.map(({ option, issues: members }) => (
              <Group
                key={option.name}
                option={option}
                issues={members}
                selectedIds={selectedIds}
                onSelectedChange={handleSelectedChange}
              >
                {members.map((issue) => (
                  <Row
                    key={issue.id}
                    issue={issue}
                    isSelected={selectedIds.includes(issue.id)}
                    onSelectedChange={(isSelected) => handleSelectedChange([issue.id], isSelected)}
                    onIssueChange={handleIssueChange}
                    onEdit={handleEdit}
                    onDuplicate={handleDuplicate}
                    popupContainer={popupContainer}
                  />
                ))}
              </Group>
            ))}
            {groups.length === 0 && (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 py-16">
                <p className="text-neutral-600 dark:text-neutral-400">No issues to show here.</p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setFilters([]);
                    setIsDoneShown(true);
                  }}
                >
                  Clear filters
                </Button>
              </div>
            )}
          </div>
          {selected.length > 0 && (
            <SelectionBar
              count={selected.length}
              onFieldChange={handleSelectionFieldChange}
              onClear={handleSelectionClear}
              popupContainer={popupContainer}
            />
          )}
        </div>
      </div>
      <IssueDialog
        draft={draft}
        isOpen={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        onSave={handleSave}
        popupContainer={popupContainer}
      />
    </div>
  );
}
