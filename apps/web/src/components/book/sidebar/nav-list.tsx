"use client";

import type { Route } from "next";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavItem } from "@/lib/content";
import { Tabs } from "@arshad/ui/components/tabs";

type NavListProps = {
  label: string;
  items: NavItem[];
};

function isActive(pathname: string, { href, isExact }: NavItem) {
  return pathname === href || (!isExact && pathname.startsWith(`${href}/`));
}

export function NavList({ label, items }: NavListProps) {
  const pathname = usePathname();
  const activeItem = items.find((item) => isActive(pathname, item));

  return (
    <Tabs.Root value={activeItem?.href ?? null} orientation="vertical">
      <Tabs.List variant="line" aria-label={label} className="w-full">
        {items.map(({ title, href }) => (
          <Tabs.Tab
            key={href}
            value={href}
            nativeButton={false}
            render={<Link href={href as Route} />}
            aria-current={pathname === href ? "page" : undefined}
          >
            {title}
          </Tabs.Tab>
        ))}
        <Tabs.Indicator />
      </Tabs.List>
    </Tabs.Root>
  );
}
