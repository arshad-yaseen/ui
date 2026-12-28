import type { ReactNode } from "react";
import { projectViews, views, type View } from "@/components/home/dashboard/issues";
import { Icon } from "@arshad/ui/components/icon";
import { cn } from "@arshad/ui/lib/cn";

type SidebarProps = {
  view: View;
  onViewChange: (view: View) => void;
  account: ReactNode;
};

export function Sidebar({ view, onViewChange, account }: SidebarProps) {
  function renderViews(shown: View[]) {
    return (
      <ul className="flex flex-col gap-0.5">
        {shown.map((option) => (
          <li key={option.name}>
            <button
              type="button"
              aria-current={option === view ? "page" : undefined}
              onClick={() => onViewChange(option)}
              className={cn(
                "touch-target relative flex h-8 w-full cursor-pointer items-center gap-2 rounded-md px-2 font-medium",
                "text-neutral-600 hover:bg-neutral-200/60 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-white/6 dark:hover:text-white",
                "aria-[current]:bg-neutral-200/80 aria-[current]:text-neutral-900 dark:aria-[current]:bg-white/8 dark:aria-[current]:text-white forced-colors:aria-[current]:outline",
                "focus:not-focus-visible:outline-hidden focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-ring",
              )}
            >
              <Icon name={option.icon} className="size-4 shrink-0" />
              <span className="truncate">{option.name}</span>
            </button>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div className="flex w-52 shrink-0 flex-col pe-2 max-md:hidden lg:w-58">
      <p className="flex h-13 items-center px-2 font-medium tracking-tight">Northwind</p>
      <nav aria-label="Views" className="flex flex-1 flex-col gap-6">
        {renderViews(views)}
        <div className="flex flex-col gap-1.5">
          <p className="px-2 text-xs font-medium text-neutral-600 dark:text-neutral-400">
            Projects
          </p>
          {renderViews(projectViews)}
        </div>
      </nav>
      {account}
    </div>
  );
}
