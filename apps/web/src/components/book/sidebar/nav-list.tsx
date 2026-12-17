"use client";

import type { Route } from "next";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { CSSProperties } from "react";
import type { NavItem } from "@/lib/content";
import { cn } from "@arshad/ui/lib/cn";

type NavListProps = {
  items: NavItem[];
};

function isActive(pathname: string, { href, isExact }: NavItem) {
  return pathname === href || (!isExact && pathname.startsWith(`${href}/`));
}

export function NavList({ items }: NavListProps) {
  const pathname = usePathname();
  const activeIndex = items.findIndex((item) => isActive(pathname, item));

  return (
    <div className="relative [--row-height:--spacing(8)] pointer-coarse:[--row-height:--spacing(13)]">
      <ul className="border-s-hairline border-black/12 ps-1.5 dark:border-white/12">
        {items.map((item, index) => (
          <li key={item.href}>
            <Link
              href={item.href as Route}
              aria-current={pathname === item.href ? "page" : undefined}
              className={cn(
                "flex h-(--row-height) items-center rounded-md px-3 text-sm/6",
                "focus:not-focus-visible:outline-hidden focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-ring",
                "transition-[color,background-color] duration-200 motion-reduce:transition-none",
                index === activeIndex
                  ? "text-neutral-900 dark:text-white"
                  : "text-neutral-600 hover:bg-neutral-200/60 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800/60 dark:hover:text-white",
              )}
            >
              <span className="truncate">{item.title}</span>
            </Link>
          </li>
        ))}
      </ul>
      {activeIndex !== -1 && (
        <span
          aria-hidden
          style={{ "--active-index": activeIndex } as CSSProperties}
          className={cn(
            "pointer-events-none absolute start-0 top-0 flex h-(--row-height) translate-y-[calc(var(--active-index)*var(--row-height))] items-center",
            "before:h-[calc(100%-2*--spacing(2))] before:w-[1.5px] before:bg-foreground forced-colors:before:bg-[Highlight]",
            "transition-[translate] duration-200 ease-in-out motion-reduce:transition-none",
          )}
        />
      )}
    </div>
  );
}
